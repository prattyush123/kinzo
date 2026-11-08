import {keys,seal,open} from "./crypto.mjs";
const network=window.fetch.bind(window);
export type Profile={id:string;name:string;role:"parent"|"child"|"admin"};
let active: {profile:Profile;key:CryptoKey}|null=null;
const cache=new Map<string,string>();
let pending=Promise.resolve();
let saveError=false;
export async function api(route:string,body:unknown,slot=active?.profile.role as string|undefined){
  const response=await network("/api/"+route,{method:"POST",headers:{"Content-Type":"application/json",...(slot?{"X-Kinzo-Role":slot}:{})},body:JSON.stringify(body)});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"Request failed");
  return data;
}
export async function signIn(handle:string,password:string,register:boolean,role:string,fullName="",invite=""){
  handle=handle.trim().toLowerCase();
  const {proof,key}=await keys(handle,password);
  const profile:Profile=await api(register?"register":"login",{handle,proof,role,fullName,invite},role);
  const rows=await api("read",{owner:profile.id},profile.role);
  const values=await Promise.all(rows.map(async(row:any)=>[row.label,await open(key,profile.id,row.label,row.ciphertext)] as const));
  cache.clear();
  for(const [label,value] of values)cache.set(label,value);
  active={key,profile};
  cache.set("kinzo_current_user",JSON.stringify({...profile,email:""}));
  return profile;
}
export function write(label:string,value:string|null){
  const account=active;
  if(!account)throw new Error("Account locked");
  if(value===null)cache.delete(label);else cache.set(label,value);
  const operation=pending.then(async()=>{
    const owner=account.profile.id;
    const ciphertext=value===null?null:await seal(account.key,owner,label,value);
    await api("write",{owner,label,ciphertext});
  });
  pending=operation.catch(()=>{saveError=true;window.dispatchEvent(new Event("kinzo-save-failed"))});
  return operation;
}
export const accountStore={
  getItem:(key:string)=>cache.get(key)??null,
  setItem:(key:string,value:string)=>{void write(key,value)},
  removeItem:(key:string)=>{void write(key,null)}
};
export async function logout(){
  await pending;
  await api("logout",{});
  active=null;cache.clear();location.replace("/");
}
window.fetch=async(input,init)=>{
  const url=new URL(input instanceof Request?input.url:String(input),location.href);
  if(!url.hostname.endsWith(".supabase.co"))return network(input,init);
  if(!active||!url.pathname.endsWith("/kv"))return Response.json({error:"Connected service unavailable"},{status:503});
  try{
    const {action,key,value}=JSON.parse(String(init?.body||"{}"));
    if(typeof key!=="string")return Response.json({error:"Invalid record"},{status:400});
    const label="kv/"+key;
    if(action==="get")return Response.json({value:JSON.parse(cache.get(label)??"null")});
    if(action==="set")await write(label,JSON.stringify(value));
    else if(action==="del")await write(label,null);
    else return Response.json({error:"Unknown action"},{status:400});
    return Response.json({success:true});
  }catch{return Response.json({error:"Could not save record"},{status:500})}
};
window.addEventListener("beforeunload",event=>{if(saveError)event.preventDefault()});

export const currentProfile = () => active?.profile;
