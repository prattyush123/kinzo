import {test} from "node:test";
import assert from "node:assert/strict";
import {subjects} from "../src/app/data/courseData.ts";
import {findAnswer} from "../src/app/data/aiKnowledgeBase.ts";
import {practice} from "../src/app/data/practice.mjs";

test("each course has a check and feedback",()=>{
  for(const course of subjects.flatMap(s=>s.courses)){
    const [prompt,a,b,correct,why]=practice[course.id];
    assert.ok(prompt && a && b && a!==b && [0,1].includes(correct) && why);
  }
});
test("offline study notes distinguish topics and decline unknown questions",()=>{
  assert.match(findAnswer("What is photosynthesis?"),/sunlight|carbon dioxide/i);
  assert.match(findAnswer("Explain loops in Python"),/loop/i);
  assert.match(findAnswer("what is qzbbx?"),/reliable answer/);
  assert.doesNotMatch(findAnswer("history"),/Hi David/);
});
test("sensitive questions never claim an alert was delivered",()=>{
  for(const q of ["emergency","I feel unsafe","I want to hurt myself","SOS"]){
    assert.match(findAnswer(q),/cannot send an alert/);
    assert.doesNotMatch(findAnswer(q),/notified|on the way|being shared/i);
  }
});
