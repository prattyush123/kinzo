import {useEffect, useId, useRef, useState} from "react";
import {Bell, BellOff, Check, Coffee, Moon, Pause, Play, RotateCcw, SkipForward, SlidersHorizontal, Timer, X} from "lucide-react";
import {advance, atTime, defaults, ready} from "../data/pomodoro.mjs";
import "./pomodoro.css";

const labels = {focus: "Focus", short: "Short break", long: "Long break"};
type Phase = keyof typeof labels;
const modes = Object.keys(labels) as Phase[];
const ticks = Array.from({length:60},(_,i)=>
  <path key={i} d={i%5 ? "M150 43v3" : "M150 41v8"} transform={`rotate(${i*6} 150 150)`}
    strokeWidth={i%5 ? 1.4 : 2.6} opacity={i%5 ? .22 : .5}/>);
const timeText = (seconds:number) => [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,"0")).join(":");

function Landscape({phase}:{phase:Phase}){
  if(phase==="short")return <Coffee className="pomo-art" strokeWidth={1.65}/>;
  if(phase==="long")return <Moon className="pomo-art" strokeWidth={1.65}/>;
  return <svg className="pomo-art" viewBox="0 0 94 48" aria-hidden="true">
    <circle cx="50" cy="21" r="13" fill="#ffca5e"/>
    <path d="M50 2v2m14 4-2 2m7 10h-3M36 8l2 2" fill="none" stroke="#f8ae36" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M10 19h20c-1-4-3-5-6-5a6 6 0 0 0-11 1c-3 0-4 2-3 4" fill="#bae2fa"/>
    <path d="M8 37Q28 9 52 33Q76 15 86 37Z" fill="#75bdf3"/>
    <path d="M6 38Q22 21 44 35Q75 12 90 37Q80 42 51 42T6 38" fill="#78d9b9"/>
    <path d="M9 39Q31 28 54 37Q70 30 87 38Q73 45 42 44T9 39" fill="#37b3a3"/>
    <path d="M64 39l5-11 5 11zm9 0 4-8 4 8z" fill="#197c76"/>
  </svg>;
}

function Wheel({phase,remaining,total,running,paused}:{phase:Phase,remaining:number,total:number,running:boolean,paused:boolean}){
  const id=useId();
  const fraction=Math.max(0,Math.min(1,remaining/total));
  const seconds=Math.ceil(remaining/1000);
  return <div className="pomo-wheel" data-final={running&&seconds<=60}>
    <svg className="pomo-dial" viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="88%" y2="90%">
          <stop stopColor="var(--from)"/><stop offset="1" stopColor="var(--to)"/>
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r="126" stroke="var(--track)" strokeWidth="14" fill="white"/>
      <g transform="rotate(-90 150 150)">
        <circle className="pomo-arc" cx="150" cy="150" r="126" fill="none" pathLength="100"
          stroke={`url(#${id})`} strokeWidth="14" strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100*(1-fraction)}/>
      </g>
      <g stroke="var(--ink)" strokeLinecap="round">{ticks}</g>
      <g className="pomo-tip" style={{transform:`rotate(${fraction*360}deg)`}}>
        <circle cx="150" cy="24" r="11" fill="white"/>
        <circle cx="150" cy="24" r="6" fill="var(--from)"/>
      </g>
    </svg>
    <div className="pomo-center">
      <Landscape phase={phase}/>
      <span className="pomo-digits" role="timer" aria-label={labels[phase]+" time remaining"} style={{fontSize:seconds>=6000?"16cqw":undefined}}>{timeText(seconds)}</span>
      <span className="pomo-state" role="status">{paused?"Paused":running?(phase==="focus"?"Focusing":"Resting"):"Ready"}</span>
    </div>
  </div>;
}

function chime(audio:AudioContext){
  [523.25,659.25,783.99].forEach((hz,i)=>{
    const tone=audio.createOscillator(), gain=audio.createGain(), start=audio.currentTime+i*.13;
    tone.frequency.value=hz;
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(.075,start+.025);
    gain.gain.exponentialRampToValueAtTime(.0001,start+.8);
    tone.connect(gain).connect(audio.destination);
    tone.start(start);tone.stop(start+.85);
  });
}

type Props={value:ReturnType<typeof ready>|null,now:number,child:boolean,busy:boolean,save:(value:ReturnType<typeof ready>)=>Promise<boolean>};
export function Pomodoro({value,now,child,busy,save}:Props){
  const [editing,edit]=useState(false);
  const [sound,enable]=useState(false);
  const audio=useRef<AudioContext|null>(null);
  const state=atTime(value,now);
  const phase=state.phase as Phase;
  const {minutes,completed,end}=state;
  const total=minutes[phase]*60000;
  const remaining=end?Math.max(0,end-now):state.remaining;
  const paused=!end&&remaining<total;
  const isFocus=phase==="focus";
  const next=isFocus?(completed===3?"long":"short"):"focus";
  const NextIcon=isFocus?(next==="long"?Moon:Coffee):Timer;
  const previous=useRef(end);
  useEffect(()=>{
    const deadline=previous.current;
    if(sound&&audio.current&&deadline&&deadline<=now&&deadline!==end&&now-deadline<3000)chime(audio.current);
    previous.current=end;
  },[end,now,sound]);
  useEffect(()=>()=>{void audio.current?.close()},[]);
  function toggleBell(){
    if(!sound){
      audio.current??=new AudioContext();
      void audio.current.resume();
      chime(audio.current);
    }
    enable(!sound);
  }
  function act(action:string){void save(advance(value,action,Date.now()))}
  return <div className="pomo" data-phase={phase}>
    <header className="pomo-head">
      <h2><Timer size={23}/>Pomodoro</h2>
      {child&&<div>
        {typeof AudioContext!=="undefined"&&<button type="button" aria-label="Timer chime" aria-pressed={sound}
          title={sound?"Mute chime":"Enable chime while this timer is open"} onClick={toggleBell}>{sound?<Bell/>:<BellOff/>}</button>}
        <button type="button" aria-label="Timer settings" aria-expanded={editing} onClick={()=>edit(!editing)}>{editing?<X/>:<SlidersHorizontal/>}</button>
      </div>}
    </header>
    {editing?<form className="pomo-settings" onSubmit={async e=>{
      e.preventDefault();
      const fields=new FormData(e.currentTarget);
      const durations={...defaults};
      for(const mode of modes)durations[mode]=Number(fields.get(mode));
      if(await save(ready(phase,completed,durations)))edit(false);
    }}>
      <h3>Session lengths</h3>
      <p>Set each timer in minutes. Saving restarts the countdown from its full duration and keeps completed rounds.</p>
      {modes.map(mode=><label key={mode}>{labels[mode]}
        <input type="number" inputMode="numeric" required min="1" max="180" step="1" name={mode} defaultValue={minutes[mode]}/>
      </label>)}
      <p>Breaks start automatically. After four focus rounds you get a long break. The optional chime plays while this timer is open.</p>
      <div className="pomo-controls">
        <button type="button" disabled={busy} onClick={()=>edit(false)}>Cancel</button>
        <button className="pomo-main" disabled={busy}>Save times</button>
      </div>
    </form>:<>
      {child?<div className="pomo-modes" role="group" aria-label="Timer mode">
        {modes.map(mode=><button key={mode} type="button" aria-pressed={phase===mode} title={end||paused?"Reset the timer to change modes":labels[mode]} disabled={busy||!!end||paused}
          onClick={()=>{if(mode!==phase)act(mode)}}>{labels[mode]}</button>)}
      </div>:<p className="pomo-view">{labels[phase]} · {end?"In progress":paused?"Paused":"No active session"}</p>}
      <Wheel phase={phase} running={!!end} remaining={remaining} total={total} paused={paused}/>
      <div className="pomo-rounds">
        <span>{isFocus?`Round ${completed+1} of 4`:`${completed} of 4 complete`}</span>
        <div aria-hidden="true">{[0,1,2,3].map(i=><i key={i} data-state={i<completed?"done":i===completed&&isFocus?"active":"next"}>
          {i<completed&&<Check size={12} strokeWidth={3.5}/>}</i>)}</div>
      </div>
      {child&&<div className="pomo-controls">
        <button aria-label="Reset timer" title="Reset timer" disabled={busy} onClick={()=>act("reset")}><RotateCcw/></button>
        <button className="pomo-main" disabled={busy} onClick={()=>act("toggle")}>
          {end?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}
          {end?"Pause":paused?"Resume":isFocus?"Start focus":"Start break"}
        </button>
        <button aria-label={isFocus?"Skip to break":"Skip break"} title={isFocus?"Skip to break":"Skip break"} disabled={busy} onClick={()=>act("skip")}><SkipForward/></button>
      </div>}
      <div className="pomo-next"><NextIcon size={18}/><span>{isFocus?"Then":"Next"} · {labels[next]}</span><b>{minutes[next]} min</b></div>
    </>}
  </div>;
}
