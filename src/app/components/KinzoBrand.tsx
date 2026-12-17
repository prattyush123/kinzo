import {useId} from "react";
import logo from "figma:asset/4eb2c8a311bc05effbb5234b6acdc4b98c648cea.png";

export function KinzoBrand({role}:{role?:string}){
  return <div className="k-brand">
    <span className="k-emblem"><img src={logo} alt=""/></span>
    <span>Kinzo</span>{role&&<small>{role}</small>}
  </div>;
}

// One illustrated landscape across desktop and mobile. The sky extends into the card.
export function SchoolHills(){
 const id=useId();
 return <svg aria-hidden="true" className="k-hills" viewBox="0 0 420 220" preserveAspectRatio="xMaxYMax meet">
   <defs>
     <linearGradient id={id} x2=".85" y2="1"><stop stopColor="#85d7e8"/><stop offset="1" stopColor="#4e99cb"/></linearGradient>
     <linearGradient id={id+"g"} x2=".9" y2="1"><stop stopColor="#9ae6bc"/><stop offset="1" stopColor="#35b09e"/></linearGradient>
   </defs>
   <circle cx="300" cy="88" r="56" fill="#fff0bc" opacity=".55"/>
   <circle cx="300" cy="88" r="41" fill="#ffcf69"/>
   <g fill="#fff" opacity=".92">
     <path d="M105 100q-2-10 14-10a15 15 0 0 1 29 0q18 0 18 10Z"/>
     <path d="M338 68q0-11 13-11a21 21 0 0 1 40 0q17-2 18 11Z"/>
     <path d="M239 116q1-8 13-8a13 13 0 0 1 25 0q15 0 15 8Z"/>
   </g>
   <path d="M0 220Q154 81 272 152Q352 86 420 94V220Z" fill={"url(#"+id+")"}/>
   <path d="M0 220Q100 138 245 172Q340 120 420 124V220Z" fill="#9ce2c6"/>
   <path d="M88 220Q290 100 420 181V220Z" fill={"url(#"+id+"g)"}/>
   <path d="M257 220Q330 161 420 169V220Z" fill="#24948b"/>
   <path d="M116 220Q159 199 245 189T268 159Q338 177 260 193T198 221" fill="#f6f5d8" opacity=".95"/>
   <g fill="#167d7e"><path d="M335 182l16-53 16 53zM139 185l12-40 11 40zM373 165l14-51 16 51z"/><path d="M358 178l11-36 11 36zM165 181l8-29 9 29z" fill="#128e83"/></g>
   <path d="M77 153C114 142 170 104 191 74" stroke="#1e7ba2" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round" fill="none"/>
   <path d="M141 48L244 21L199 84L184 58Z" fill="white" stroke="#c2e7f2" strokeLinejoin="round" strokeWidth="1.2"/>
   <path d="M184 58L244 21L178 70Z" fill="#3293be"/><path d="M178 70L173 56L244 21Z" fill="#96d8f1"/>
 </svg>;
}
