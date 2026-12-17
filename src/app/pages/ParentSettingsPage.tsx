import {useStudent} from "../components/useStudent";
import {familyRooms,joinFamily} from "../../auth/family";
import {api,currentProfile,write} from "../../auth/account";
import { accountStore } from "../../auth/account";
import { ArrowLeft, Edit2, Link as LinkIcon, LogOut, Save, User } from "lucide-react";
import {useState} from "react";
import {toast} from "sonner";
import {Toaster} from "../components/ui/sonner";

type Fields = Record<string,string>;
const parentFields={name:"Name",email:"Contact email",phone:"Phone",relationship:"Relationship",occupation:"Occupation"};
const childFields={age:"Age",grade:"Grade",school:"School",bloodGroup:"Blood group",allergies:"Allergies",medicalConditions:"Medical conditions"};

function Details({storageKey,fields,defaults,title}:{storageKey:string,fields:Fields,defaults:Fields,title:string}){
  const [data,setData]=useState<Fields>(()=>JSON.parse(accountStore.getItem(storageKey)||"null")||defaults);
  const [draft,edit]=useState<Fields|null>(null);
  const [busy,saving]=useState(false);
  async function save(){
    if(!draft||busy)return;
    saving(true);
    try{
      await write(storageKey,JSON.stringify(draft));
      setData(draft);
      edit(null);
      toast.success("Saved in this parent account");
    }catch{toast.error("Save failed. Tap Save to retry.")}
    finally{saving(false)}
  }
  return <form onSubmit={e=>{e.preventDefault();save()}}>
    <header><h2><User/>{title}</h2>
      {!draft&&<button type="button" onClick={()=>edit(data)}><Edit2/>Edit</button>}
    </header>
    <dl>{Object.entries(fields).map(([key,label])=>
      <div key={key}>
        <dt>{label}</dt>
        <dd>{draft?<input aria-label={label} disabled={busy} value={draft[key]||""}
          type={key==="phone"?"tel":"text"} maxLength={240}
          onChange={e=>edit({...draft,[key]:e.target.value})}/>:data[key]||<span>Not set</span>}</dd>
      </div>)}</dl>
    {draft&&<footer><button disabled={busy} type="button" onClick={()=>edit(null)}>Cancel</button>
      <button className="primary" disabled={busy}><Save/>{busy?"Saving...":"Save"}</button></footer>}
  </form>
}

interface ParentSettingsPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
  onLogout: () => void;
}

export function ParentSettingsPage({ onBack, onLogout }: ParentSettingsPageProps) {
  const me=currentProfile()!;
  const [selected,select]=useStudent();
  const child=familyRooms().find(r=>r.room===selected);
  const [isLinking, setIsLinking] = useState(false);
  const [inviteCode, setInviteCode] = useState("");

  const handleLinkChild=async()=>{
    setIsLinking(true);
    try{await joinFamily(inviteCode.trim());select(familyRooms().at(-1)!.room);setInviteCode("");toast.success("Child linked")}
    catch(e){toast.error(e instanceof Error?e.message:"Unable to link child")}
    finally{setIsLinking(false)}
  };
  return <main className="k-settings">
    <Toaster position="top-center" richColors/>
    <header>
      <button onClick={onBack} aria-label="Back to home"><ArrowLeft/></button>
      <h1>Settings</h1>
    </header>
    <div>
      <section>
        <Details storageKey="parent-settings" title="Parent Profile" fields={parentFields}
          defaults={{name:me.name,email:me.handle||""}}/>
        <p>These details are private to this account. Changing the contact email leaves your sign-in details unchanged.</p>
      </section>
      <div>
        <section>
          <h2><LinkIcon/>Link a Child Account</h2>
          <p>Enter the student code from your child's Home or Profile page.</p>
          <form className="k-link" onSubmit={e=>{e.preventDefault();handleLinkChild()}}>
            <input aria-label="Student code" placeholder="Student code" value={inviteCode}
              disabled={isLinking} autoCapitalize="characters" onChange={e=>setInviteCode(e.target.value)}/>
            <button className="primary" disabled={isLinking||!inviteCode.trim()}>{isLinking?"Linking...":"Link"}</button>
          </form>
        </section>
        {child&&<section>
          {familyRooms().length>1&&<select className="mb-4" aria-label="Choose child" value={selected}
            onChange={e=>select(e.target.value)}>{familyRooms().map(r=>
            <option key={r.room} value={r.room}>{r.name}</option>)}</select>}
          <Details key={selected} title={"Private notes for "+child.name} storageKey={"child-settings/"+selected}
            fields={childFields} defaults={{}}/>
        </section>}
      </div>
    </div>
    <button className="logout" onClick={onLogout}><LogOut/>Logout from Parent Dashboard</button>
  </main>;
}
