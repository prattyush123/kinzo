import {useSyncExternalStore} from "react";
import {type Profile,currentProfile} from "../../auth/account";
import {familyRooms} from "../../auth/family";

// Keep the dashboard and conversation on the same child within a sign-in.
const selected=new WeakMap<Profile,string>();
const subscribe=(listener:()=>void)=>{
  window.addEventListener("kinzo-student",listener);
  window.addEventListener("kinzo-roster",listener);
  return ()=>{
    window.removeEventListener("kinzo-student",listener);
    window.removeEventListener("kinzo-roster",listener);
  };
};
function snapshot(){
  const profile=currentProfile();
  if(!profile)return "";
  const rooms=familyRooms();
  const room=selected.get(profile);
  return room&&rooms.some(r=>r.room===room)?room:rooms[0]?.room||"";
}
function select(room:string){
  const profile=currentProfile();
  if(!profile||!familyRooms().some(r=>r.room===room))return;
  selected.set(profile,room);
  window.dispatchEvent(new Event("kinzo-student"));
}
export function useStudent(){
  return [useSyncExternalStore(subscribe,snapshot),select] as const;
}
