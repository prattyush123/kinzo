import {useState,type ReactNode} from "react";
import {ArrowUpRight,ChevronRight,type LucideIcon} from "lucide-react";
import {SchoolHills} from "./KinzoBrand";

export function Welcome({name,children}:{name?:string|null,children?:ReactNode}){
  const now=new Date(),hour=now.getHours();
  const greeting=hour<12?"Good morning":hour<18?"Good afternoon":"Good evening";
  return <header className="desk-title">
    <div>
      <p>{now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</p>
      <h1>{greeting}{name?", "+name.trim().split(/\s+/)[0]:""}</h1>
    </div>
    {children}
  </header>
}

export function DeskAction({label,icon:Icon,go,detail}:{label:string,icon:LucideIcon,go:()=>void,detail?:string}){
  return <button className="desk-link" onClick={go}>
    <Icon size={20}/><span><strong>{label}</strong>{detail&&<small>{detail}</small>}</span>
    <ChevronRight size={17}/>
  </button>
}

export function Actions({title,children}:{title:string,children:ReactNode}){
  return <section className="desk-list">
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
}

export function Shortcut({label,go}:{label:string,go:()=>void}){
  return <button className="desk-shortcut" onClick={go}>{label}<ArrowUpRight size={17}/></button>
}

export function Pass({title,subtitle,children}:{title:string,subtitle:string,children?:ReactNode}){
  return <div className="desk-stack">
    <div className="desk-pass">
      <SchoolHills/>
      <div><small>{subtitle}</small><strong>{title}</strong></div>
      {children}
    </div>
  </div>
}

export type Point={label:string,detail:string,value:number};
export function Bars({points,label,limit}:{points:Point[],label:string,limit?:number}){
  const [picked,pick]=useState<number|null>(null);
  const max=limit||Math.max(1,...points.map(p=>p.value));
  const selected=picked===null?null:points[picked];
  return <div className="desk-plot" role="group" aria-label={label} onMouseLeave={e=>{if(!e.currentTarget.contains(document.activeElement))pick(null)}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))pick(null)}}>
    <div className="desk-hint" aria-live="polite">{selected?.detail}</div>
    <div className="desk-bars">{points.map((p,i)=>
      <button key={i} aria-label={p.detail} aria-pressed={picked===i} onMouseEnter={()=>pick(i)}
        onClick={()=>pick(i)} onFocus={()=>pick(i)} onKeyDown={e=>{if(e.key==="Escape")pick(null)}}>
        <span><i style={{height:Math.min(100,p.value/max*100)+"%"}}/></span>
        <small>{p.label}</small>
      </button>
    )}</div>
  </div>
}
