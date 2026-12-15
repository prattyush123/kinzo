import {test} from "node:test";
import assert from "node:assert/strict";
import {monthSummary,currentRecords,publishedMarks,markOf,parseMarks,localDate} from "../src/app/data/academic.mjs";
const day=(date,status)=>({date,category:"Attendance",status});
test("attendance corrections, late, holiday and month boundary",()=>{
 const days=currentRecords([day("2026-01-31","late"),day("2026-01-31","absent"),day("2026-01-12","absent"),day("2026-01-04","holiday"),day("2025-12-30","present")]);
 const jan=monthSummary(days,"2026-01");
 assert.equal(jan.percentage,50);assert.equal(jan.days.size,3);assert.equal(jan.days.get(31).status,"late");
 assert.equal(monthSummary(days,"2026-02").percentage,null);
 assert.equal(localDate(new Date(2026,0,1,0,1)),"2026-01-01");
});
test("only latest same-day correction, separate tests preserved",()=>{
 const r={title:"Math",category:"Marks",assessmentType:"Test",date:"2026-01-01"};
 assert.deepEqual(currentRecords([{...r,score:0},r,{...r,date:"2025-12-31"},{...r,assessmentType:"Quiz"},{sample:true}]).map(x=>x.score),[0,undefined,undefined]);
 assert.equal(markOf({details:"69 / 100 · test"}).score,69);
 assert.equal(markOf({details:"101 / 100"}),null);
});
test("CSV quoting, decimal, zero, duplicate and invalid rows",()=>{
 const parse=body=>parseMarks("StudentID,Subject,Marks,Total\n"+body,new Set(["a"]));
 assert.equal(parse('a,"Art, Design",9.5,10')[0].score,9.5);
 assert.equal(parse("a,Math,0,10")[0].score,0);
 for(const row of ["a,math,3,10\na,Math,4,10","a,X,11,10","a,X,-1,10","a,X,0,0","b,X,1,10","a,X,,10",'a,"X,1,10',"a,X,1,10,x"])assert.throws(()=>parse(row));
});

import {minutes,overlaps} from "../src/app/data/academic.mjs";
test("timetable overlaps, invalid durations and adjacent slots",()=>{
 const day=[{time:"12:00",duration:"1h"}];
 assert.equal(minutes("1h 30m"),90);
 assert.equal(minutes("0m"),0);
 assert.equal(minutes("9min"),0);
 assert.equal(overlaps({time:"11:45",duration:"30m"},day),true);
 assert.equal(overlaps({time:"13:00",duration:"1h"},day),false);
 assert.equal(overlaps({time:"23:45",duration:"1h"},day),true);
});

test("latest result follows assessment date then publication order",()=>{
 const mark=(id,date)=>({id,category:"Marks",title:"Science",date,score:id,maxScore:10});
 const grades=publishedMarks([mark(3,"2026-03-01"),mark(2,"2026-04-01"),mark(1,"2026-04-01")]);
 assert.deepEqual(grades.map(g=>g.score),[2,1,3]);
});
