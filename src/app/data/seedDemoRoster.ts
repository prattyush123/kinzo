import {api,accountStore,write} from "../../auth/account";
import {seal} from "../../auth/crypto.mjs";
export async function seedDemoRoster(){
const rooms=JSON.parse(accountStore.getItem("school-rooms")||"[]");
const assignments=JSON.parse(accountStore.getItem("kinzo_assignments")||"[]");
const names=['Aanya Rao','Bilal Khan','Clara Dsouza','Dev Nair','Esha Paul','Farah Ali','Gabriel Roy','Hana Noor','Ishaan Patel','Jia Thomas','Kabir Shah','Lina George','Maya Iyer','Neil Mathew','Omar Malik','Priya Sen','Rohan Das','Sara Joseph','Tara Bose','Vihaan Menon','Yara Sami','Zain Ahmed','Amira Jacob','Arun Kumar'];
const subjects=['Mathematics','Science','English','Social Science','Computer Science','Art'];
const titles=['Linear equations worksheet','Plant cell diagram','Short story revision','Trade routes map','Python loop exercises','Colour study','Geometry practice','Energy transfer lab','Poetry comparison','Local history notes','Sorting challenge','Perspective sketch','Statistics project','Water cycle model','Debate outline','Population graph','Webpage layout','Portrait study'];
const day=(n:number)=>new Date(Date.UTC(2026,10,8+n)).toISOString().slice(0,10);
const demo=[];
let added=0;
for(const [i,name] of names.entries()){
 let room=rooms.find((x:any)=>x.demoId==='exhibition-roster-'+i);
 if(!room){room={room:crypto.randomUUID(),key:btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))),name,demoId:'exhibition-roster-'+i};await api('school/create',{room:room.room});rooms.push(room);await write('school-rooms',JSON.stringify(rooms))}
 demo.push(room);
 const aes=await crypto.subtle.importKey('raw',Uint8Array.from(atob(room.key),c=>c.charCodeAt(0)),'AES-GCM',false,['encrypt','decrypt']);
 const rows:any[]=[];const add=(category:string,title:string,details:string,date:string,extra={})=>{rows.push({category,title,details,date,sample:true,...extra})};
 subjects.forEach((s,j)=>{for(let k=0;k<2;k++)add('Marks',s,(62+(i*7+j*3+k*11)%38)+' / 100 · '+['Unit test','Term assessment'][k],day(-10+k*6))});
 for(let d=-6;d<=0;d++){const status=['late','absent',...Array(12).fill('present')][(i-d)%14];add('Attendance',day(d),status,day(d),{status})}
 for(let j=0;j<3;j++)add('Assignment',titles[(i+j)%18],subjects[(i+j)%6]+' · Submit by '+day(j+2),day(0));
 add('Activity','School clubs',['Debate','Robotics','Drama','Athletics'][i%4],day(-3));
 add('Notice','Science fair','Bring your project outline on '+day(4),day(0));
 const entries=await Promise.all(rows.map(x=>seal(aes,room.room,'entry',JSON.stringify(x))));
 added+=(await api('school/import',{room:room.room,entries})).count;
}
for(const [i,title] of titles.entries()){const id='exhibition-task-'+i;if(assignments.some((x:any)=>x.id===id))continue;assignments.push({id,title,subject:subjects[i%6],due:day(i%9-3)+', 15:00',description:'Sample coursework: '+title+'. Include your working and a short explanation.',totalMarks:'50',color:['blue','indigo','purple'][i%3],createdAt:day(-4)+'T09:00:00Z',submissions:demo.slice(i%5,i%5+8).map((r,j)=>({studentId:r.room,studentName:r.name,submittedAt:day(-1),textSubmission:'Sample submission for '+title,mark:String(32+(i+j)%18),feedback:'Reviewed in class.'}))})}
await write('kinzo_assignments',JSON.stringify(assignments));
window.dispatchEvent(new Event("kinzo-roster"));
}

