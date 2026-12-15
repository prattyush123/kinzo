import {useLayoutEffect,useMemo,useState} from "react";
import {familyRooms,readSchoolUpdates} from "../../auth/family";
import {currentRecords,publishedMarks} from "../data/academic.mjs";

export function usePublishedMarks(roomId?:string){
  const [rows,setRows]=useState<any[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useLayoutEffect(()=>{
    setRows([]);setLoading(true);setError("");
    let live=true, after=0, timer:number;
    const room=roomId?familyRooms().find(r=>r.room===roomId):familyRooms()[0];
    async function refresh(){
      try {
        const incoming=room ? await readSchoolUpdates(room,after) : [];
        if(!live)return;
        if(incoming.length){
          after=incoming[0].id;
          setRows(prev=>currentRecords([...incoming,...prev]));
        }
        setError("");
      } catch {
        if(live)setError("School updates unavailable. Retrying…");
      } finally {
        if(live){setLoading(false);timer=window.setTimeout(refresh,1500)}
      }
    }
    refresh();
    return ()=>{live=false;clearTimeout(timer)};
  },[roomId]);
  const marks=useMemo(()=>publishedMarks(rows),[rows]);
  return {rows,marks,loading,error};
}
