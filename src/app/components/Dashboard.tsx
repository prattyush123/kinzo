import {useState,type ReactNode} from "react";
import {ArrowUpRight,ChevronRight,type LucideIcon} from "lucide-react";
import {SchoolHills} from "./KinzoBrand";

export function Welcome({name,children,profile}:{name?:string|null,children?:ReactNode,profile?:()=>void}){
  const now=new Date(),hour=now.getHours();
  const greeting=hour<12?"Good morning":hour<18?"Good afternoon":"Good evening";
  return <header className="desk-title">
    {profile&&<button className="desk-avatar" aria-label="Open my profile" onClick={profile}>{name?.trim()[0]?.toUpperCase()||"K"}</button>}
    <div>
      <p>{now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</p>
      <h1>{greeting}{name?", "+(profile?name:name.trim().split(/\s+/)[0]):""}</h1>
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

export function SchoolPanel({title,subtitle,children,student=false}:{title:string,subtitle:string,children?:ReactNode,student?:boolean}){
  return <div className="desk-school">
    <div className="desk-scene">
      <SchoolHills/>
      <div>
        {student&&<span className="desk-avatar" aria-hidden="true">{title.trim()[0]?.toUpperCase()}</span>}
        <small>{subtitle}</small><strong>{title}</strong>
      </div>
    </div>
    {children}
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
