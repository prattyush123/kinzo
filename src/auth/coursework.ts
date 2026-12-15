import {api} from "./account";
import {familyRooms,keyFor} from "./family";
import {seal,open} from "./crypto.mjs";

export async function submitTask(task:string,text:string,file:File|null){
  const room=familyRooms()[0];
  if(!room)throw Error("Connect to school first.");
  const key=await keyFor(room);
  let attachment;
  if(file){
    if(!/\.(pdf|docx?|png|jpe?g|webp)$/i.test(file.name)||!file.size||file.size>1_000_000)
      throw Error("Choose a PDF, Word document or image up to 1 MB.");
    const bytes=new Uint8Array(await file.arrayBuffer());
    let binary="";
    for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    attachment=await seal(key,room.room,"file/"+task,btoa(binary));
  }
  const answer=await seal(key,room.room,"work/"+task,JSON.stringify({textSubmission:text,fileName:file?.name}));
  return api("school/submit",{room:room.room,task,answer,attachment});
}

export async function fetchWork(task:string,after:number){
  const records=await api("school/submissions",{task,after});
  const rooms=familyRooms();
  return Promise.all(records.map(async (r:any)=>{
    const student=rooms.find(s=>s.room===r.room);
    if(!student)throw Error("Unknown student");
    const data=JSON.parse(await open(await keyFor(student),r.room,"work/"+task,r.answer));
    return {studentId:r.room,studentName:student.name,submittedAt:new Date(r.submitted).toLocaleString(),
      timestamp:r.submitted,textSubmission:String(data.textSubmission||""),fileName:String(data.fileName||"")};
  }));
}

export async function downloadWork(task:string,id:string,name:string){
  const room=familyRooms().find(s=>s.room===id);
  if(!room||! /\.(pdf|docx?|png|jpe?g|webp)$/i.test(name))throw Error("Attachment unavailable");
  const {attachment}=await api("school/attachment",{room:id,task});
  const binary=atob(await open(await keyFor(room),id,"file/"+task,attachment));
  const url=URL.createObjectURL(new Blob([Uint8Array.from(binary,c=>c.charCodeAt(0))],{type:"application/octet-stream"}));
  const link=document.createElement("a");
  link.href=url;
  link.download=name.replace(/[^a-zA-Z0-9._ -]/g,"_");
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
