export function localDate(date = new Date()) {
  return [date.getFullYear(), date.getMonth()+1, date.getDate()].map(n=>String(n).padStart(2,"0")).join("-");
}

// School updates arrive newest first. Keep history in storage, show the current revision.
export function currentRecords(rows) {
  const seen = new Set();
  return rows.filter(row => {
    if (row.sample) return false;
    const key = row.category==="Enrolment" ? "class" : row.category==="Marks"&&row.taskId ? "grade/"+row.taskId : row.category === "Attendance" ? row.date :
      row.category === "Marks" && row.assessmentType ?
        JSON.stringify([row.date,row.title.trim().toLowerCase(),row.assessmentType]) : null;
    if (!key) return true;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function monthSummary(rows, month) {
  const days = new Map();
  const counts = {present:0, absent:0, late:0, holiday:0};
  for (const row of rows) {
    if (row.category !== "Attendance" || !row.date.startsWith(month+"-") || !Object.hasOwn(counts,row.status)) continue;
    const day = Number(row.date.slice(-2));
    if (days.has(day)) continue;
    days.set(day,row);
    counts[row.status]++;
  }
  const attended = counts.present + counts.late;
  const total = attended + counts.absent;
  return {...counts,days,percentage:total ? Math.round(100*attended/total) : null};
}

export function markOf(row) {
  const match = String(row.details).match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(?:[·-]\s*)?(.*)$/);
  const score = Number(row.score ?? match?.[1]), max = Number(row.maxScore ?? match?.[2]);
  if (!Number.isFinite(score) || !Number.isFinite(max) || max<=0 || score<0 || score>max) return null;
  return {id:row.id,subject:row.title,score,max,assessment:row.assessmentType||match?.[3]||"Assessment",date:row.date};
}

export function publishedMarks(rows) {
  return rows.filter(r=>r.category==="Marks").map(markOf).filter(Boolean)
    .sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
}

export function parseMarks(text,students){
  const lines=text.replace(/^\uFEFF/,"").trim().split(/\r?\n/);
  const fields=(line,n)=>{
    const result=[];
    let rest=line;
    while(true){
      const m=rest.match(/^\s*(?:"((?:[^"]|"")*)"|([^",]*))\s*(,|$)/);
      if(!m)throw Error("Invalid quoting on row "+n);
      result.push((m[1]??m[2]).replaceAll('""','"').trim());
      if(!m[3])return result;
      rest=rest.slice(m[0].length);
    }
  };
  const header=fields(lines.shift(),1).join(",").toLowerCase();
  if(!/^studentid,subject,marks,total(,grade)?$/.test(header))throw Error("Use StudentID,Subject,Marks,Total,Grade");
  if(!lines.length||lines.length>500)throw Error("Choose 1 to 500 results.");
  const seen=new Set();
  return lines.map((line,i)=>{
    const cells=fields(line,i+2);
    const [id,subject,score,total]=cells;
    const decimal=v=>/^\d+(\.\d+)?$/.test(v)&&Number.isFinite(+v);
    if(cells.length!==header.split(",").length||!students.has(id)||!subject||subject.length>120||
       !decimal(score)||!decimal(total)||+total<=0||+score>+total)throw Error("Invalid result on row "+(i+2));
    const key=JSON.stringify([id,subject.toLowerCase()]);
    if(seen.has(key))throw Error("Duplicate result on row "+(i+2));
    seen.add(key);
    return {id,subject,score:+score,maxScore:+total};
  });
}

export function minutes(value){
  const m=/^(?:(\d{1,2})h)?\s*(?:(\d{1,4})m)?$/i.exec(value.trim());
  return m?Number(m[1]||0)*60+Number(m[2]||0):0;
}
export function overlaps(task,list){
  const start=t=>Number(t.time.slice(0,2))*60+Number(t.time.slice(3,5));
  const a=start(task),b=a+minutes(task.duration);
  return b>1440||list.some(t=>a<start(t)+minutes(t.duration)&&b>start(t));
}
