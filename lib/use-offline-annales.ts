'use client';
import {useEffect,useState} from 'react';
export type OfflineExam = {id:string;file:string;sha256:string;bytes:number;subjectPages:number[];correctionPage:number|null;sourceUrl:string;verifiedOn:string};
export function useOfflineAnnales(expected:{id:string;verified_sha256:string}[]){
 const [files,setFiles]=useState<Record<string,OfflineExam>>({});
 const [loading,setLoading]=useState(true);
 useEffect(()=>{
  let alive=true;
  const abort=new AbortController();
  const timeout=setTimeout(()=>abort.abort(),10000);
  (async()=>{
   try{
    const response=await fetch('/annales/manifest.json',{cache:'no-store',signal:abort.signal});
    if(!response.ok)throw Error();
    const manifest=await response.json();
    if(manifest.schemaVersion!==1||!Array.isArray(manifest.items))throw Error();
    const entries=await Promise.all(manifest.items.map(async(item:OfflineExam)=>{
     if(!item||typeof item.file!=='string'||!/^\/annales\/[a-z0-9-]+\.pdf$/.test(item.file)||!expected.some(exam=>exam.id===item.id&&exam.verified_sha256===item.sha256))return null;
     try{const head=await fetch(item.file,{method:'HEAD',cache:'no-store',signal:abort.signal});return head.ok&&head.headers.get('content-type')?.includes('application/pdf')?[item.id,item] as const:null;}catch{return null;}
    }));
    if(!abort.signal.aborted)setFiles(Object.fromEntries(entries.filter((entry):entry is readonly [string,OfflineExam]=>entry!==null)));
   }catch{ /* An incomplete installation is reported per document in the page. */ }
   finally{clearTimeout(timeout);if(alive)setLoading(false);}
  })();
  return()=>{alive=false;clearTimeout(timeout);abort.abort();};
 },[expected]);
 return {files,loading};
}
