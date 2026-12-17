import {accountStore} from "../../auth/account";
import { Calendar } from 'lucide-react';


interface TimetableCardProps {
  onClick?: () => void;
}

export function TimetableCard({ onClick }: TimetableCardProps) {
  const today=new Date().toLocaleDateString("en-US",{weekday:"short"});
  const schedule=(JSON.parse(accountStore.getItem("schedule")||"{}")[today]||[]).slice(0,4);
  return <button onClick={onClick}><span><Calendar/></span><strong>Timetable</strong>
    {!schedule.length?<p>Plan your day</p>:schedule.map((item:{time:string,activity:string},index:number)=>
      <p key={index}>{item.time} · {item.activity}</p>)}
  </button>;
}
