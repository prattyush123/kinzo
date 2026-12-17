import {useState} from "react";
import {User,Users,GraduationCap,ArrowRight,Eye,EyeOff,ShieldCheck} from "lucide-react";
import {KinzoBrand,SchoolHills} from "../components/KinzoBrand";
import {signIn, type Profile} from "../../auth/account";
type Role = "child" | "parent" | "admin";
export function LoginPage({onLogin}: {onLogin:(profile:Profile)=>void}) {
  const [isLogin,setIsLogin]=useState(true);
  const [fullName,setFullName]=useState("");
  const [invite,setInvite]=useState("");
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [role,setRole]=useState<Role>("child");
  const [isLoading,setIsLoading]=useState(false);
  const [visible,reveal]=useState(false);
  const [error,setError]=useState("");
  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    setError("");
    try { onLogin(await signIn(username,password,!isLogin,role,fullName,invite)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to sign in"); }
    finally { setIsLoading(false); }
  }
  function switchMode(login:boolean){
    setIsLogin(login);setError("");reveal(false);setPassword("");setInvite("");
  }
  return <main className="k-auth">
    <section>
      <div className="k-intro">
        <KinzoBrand/>
        <h1>Designed to<br/>Empower</h1>
        <p>One place for students, families and teachers to follow learning, school life and wellbeing.</p>
        <SchoolHills/>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="k-switch">
          <button type="button" aria-pressed={isLogin} onClick={()=>switchMode(true)}>Login</button>
          <button type="button" aria-pressed={!isLogin} onClick={()=>switchMode(false)}>Sign Up</button>
        </div>
        <h2>{isLogin?"Welcome back":"Create account"}</h2>
        <fieldset disabled={isLoading}>
          <legend>Choose your role</legend>
          <div className="k-roles">
          {(["child","parent","admin"] as Role[]).map(r=>{
            const Icon={child:User,parent:Users,admin:GraduationCap}[r];
            return <button key={r} type="button" aria-pressed={r===role} onClick={()=>{setRole(r);setError("");setInvite("")}}>
              <Icon size={23}/><span>{r}</span></button>
          })}
          </div>
          {!isLogin&&<label>Full Name<input name="fullName" autoComplete="name" required maxLength={100} value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Enter your name"/></label>}
          {!isLogin&&role==="admin"&&<label>Admin invitation<input name="invite" type="password" autoComplete="off" required value={invite} onChange={e=>setInvite(e.target.value)} placeholder="Invitation from your school"/></label>}
          <label>{isLogin?"Email or username":"Email"}
            <input type={isLogin?"text":"email"} name="handle" autoComplete="username" required minLength={3} maxLength={218} value={username} onChange={e=>setUsername(e.target.value)} placeholder={isLogin?"Email or username":"Email address"}/>
          </label>
          <label htmlFor="password">Password</label>
          <div className="k-password">
            <input id="password" name="password" type={visible?"text":"password"} autoComplete={isLogin?"current-password":"new-password"} required minLength={isLogin?1:15} value={password} onChange={e=>setPassword(e.target.value)} placeholder={isLogin?"Enter password":"At least 15 characters"}/>
            <button type="button" aria-label={visible?"Hide password":"Show password"} onClick={()=>reveal(!visible)}>{visible?<EyeOff/>:<Eye/>}</button>
          </div>
          {!isLogin&&<p>Use at least 15 characters. Keep your password safe to unlock your records.</p>}
          {error&&<p role="alert">{error}</p>}
          <button className="k-action" type="submit">{isLoading?"Please wait…":isLogin?"Sign In":"Create Account"}<ArrowRight size={19}/></button>
        </fieldset>
        <small><ShieldCheck size={16}/>Encrypted account records</small>
      </form>
    </section>
  </main>;
}
