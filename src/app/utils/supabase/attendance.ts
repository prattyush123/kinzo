import {linkedStudents,schoolAttendance} from "../../components/SchoolRecords";
import {api} from "../../../auth/account";
import {open} from "../../../auth/crypto.mjs";
export interface AttendanceRecord {
  id: string;
  student_id: string;
  student_name?: string;
  school_id: string;
  admin_id: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  notes?: string;
  marked_at: string;
  updated_at: string;
}

export interface ConnectedStudent {
  id: string;
  school_id: string;
  admin_id: string;
  student_id: string;
  student_name: string;
  student_email: string;
  class_section?: string;
  roll_number?: string;
  status: string;
  connected_at: string;
}


export async function getConnectedStudents(_admin:string){
 return linkedStudents().map(r=>({id:r.room,student_id:r.room,student_name:r.name,school_id:"",admin_id:_admin,student_email:r.email||"",status:"active",connected_at:""}));
}
export async function getAttendanceByDate(_school:string,date:string){return schoolAttendance(date)}
export async function getStudentAttendance(id:string,start?:string,end?:string){
 const r=linkedStudents().find(r=>r.room===id);if(!r)return [];
 const key=await crypto.subtle.importKey("raw",Uint8Array.from(atob(r.key),c=>c.charCodeAt(0)),"AES-GCM",false,["decrypt"]);
 const rows=await api("school/read",{room:r.room});
 const values=await Promise.all(rows.map(async(row:any)=>({...JSON.parse(await open(key,r.room,"entry",row.data)),id:row.id})));
 const days=new Set<string>();
 return values.filter(x=>{if(x.category!=="Attendance"||(start&&x.date<start)||(end&&x.date>end)||days.has(x.date))return false;days.add(x.date);return true});
}
export async function getAttendanceStats(id:string,start:string,end:string){
 const rows=await getStudentAttendance(id,start,end),count=(status:string)=>rows.filter(x=>x.status===status).length;
 return {total:rows.length,present:count("present"),absent:count("absent"),late:count("late"),percentage:rows.length?Math.round(100*(count("present")+count("late"))/rows.length):0};
}
export function subscribeToAttendance(_id:string,callback:(payload:any)=>void){const timer=setInterval(()=>callback({eventType:"refresh"}),3000);return()=>clearInterval(timer)}
