import * as family from "./davidData";
import {subjects} from "./courseData";
import {sampleERP} from "../contexts/ERPContext";
import fixtures from "./screen-examples.json";
const label=(s:string)=>s.replace(/([a-z])([A-Z])/g,"$1 $2");
const describe=(x:any):string=>Array.isArray(x)?x.map(describe).join("\n"):x&&typeof x==="object"?Object.entries(x).filter(([k])=>!["id","studentId","color","gradient","avatar","icon","photo"].includes(k)).map(([k,v])=>label(k)+": "+describe(v)).join(" · "):String(x??"");
export function sampleEntries(){
 const rows:any[]=[];
 const add=(category:string,title:string,details:string,date="Demo",extra={})=>rows.push({category,title,details,date,...extra,sample:true});
 const erp=sampleERP();
 for(const a of erp.academics)add("Marks",a.subject,a.score+" / "+a.maxScore+" · "+a.assessmentType,a.date);
 for(const a of erp.attendance)add("Attendance",a.date,a.status,a.date,{status:a.status});
 for(const a of erp.activities)add("Activity",a.activity,a.award,a.date);
 for(const a of erp.announcements)add("Notice",a.title,a.type,a.date);
 for(const a of erp.behavior)add("Discipline",a.rating,a.remarks,a.date);
 for(const a of erp.messages)add("Teacher messages","Sample conversation",describe(a));
 add("Profile","School profile",describe(erp.student));
 for(const subject of subjects)for(const c of subject.courses)add("Subject details",subject.name+" / "+c.title,describe(c));
 for(const [k,v] of Object.entries(family))add("Family dashboard",label(k),describe(v));
 for(const f of fixtures)add(f.field==="defaultAssignments"?"Assignment":"Dashboard examples",label(f.screen)+" / "+label(f.field),describe(f.data));
 return rows;
}
