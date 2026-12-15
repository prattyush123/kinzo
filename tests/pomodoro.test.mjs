import test from "node:test";
import assert from "node:assert/strict";
import {advance, atTime, ready} from "../src/app/data/pomodoro.mjs";

const minute = 60000;
test("pause preserves exact milliseconds across a reload", () => {
  const start = advance(null, "toggle", 500);
  const paused = advance(start, "toggle", 1543);
  assert.equal(paused.remaining, 25 * minute - 1043);
  const resume = advance(JSON.parse(JSON.stringify(paused)), "toggle", 100000);
  assert.equal(resume.end, 100000 + paused.remaining);
  assert.deepEqual(advance(resume, "reset", 101000), ready());
});
test("three short breaks and a long break after four full focus sessions", () => {
  let t = 100, state = ready();
  for (let i=1; i<=4; i++) {
    state = advance(state, "toggle", t);
    t += 25 * minute;
    const rest = atTime(state,t);
    assert.equal(rest.phase,i===4?"long":"short");
    assert.equal(rest.completed,i);
    t += (i===4 ? 15 : 5)*minute;
    assert.equal(rest.end,t);
    state = atTime(state,t);
    assert.deepEqual(state,ready("focus",i%4));
  }
});
test("inactive tabs catch up once without counting additional focus rounds",()=>{
  const saved = advance(null,"toggle",1);
  assert.equal(atTime(saved,26*minute).end,30*minute+1);
  assert.deepEqual(atTime(saved,90*minute),ready("focus",1));
  assert.equal(advance(saved,"skip",1000).completed,0);
});
test("custom times, manual breaks, paused breaks and legacy sessions",()=>{
  const minutes={focus:1,short:2,long:3};
  const start=advance(ready("focus",3,minutes),"toggle",1);
  const pause=advance(start,"toggle",minute+10);
  assert.equal(pause.remaining,3*minute-9);
  assert.deepEqual(advance(pause,"skip",minute+20),ready("focus",0,minutes));
  assert.deepEqual(advance(start,"short",2),ready("short",3,minutes));
  assert.equal(atTime({end:3000},100).end,3000);
  assert.deepEqual(atTime({end:3000},4000),ready());
});
