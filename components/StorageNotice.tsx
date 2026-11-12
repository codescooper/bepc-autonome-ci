'use client';
import {useEffect,useState} from 'react';
import {validProgress} from '../lib/learning';
import {validGame} from '../lib/gamification';
export default function StorageNotice(){
 const [warning,setWarning]=useState(false);
 useEffect(()=>{
  const warn=()=>setWarning(true);
  try {
   for(const [key,validate] of [['bepc-progress-v2',validProgress],['bepc-game-v1',validGame]] as const){const raw=localStorage.getItem(key);if(raw&&!validate(JSON.parse(raw)))warn();}
  }catch{warn();}
  window.addEventListener('bepc-storage-warning',warn);
  return ()=>window.removeEventListener('bepc-storage-warning',warn);
 },[]);
 return warning?<div className="storageNotice" role="alert">Attention : les progrès ne peuvent pas être enregistrés correctement. Conserve une sauvegarde depuis l’accueil. Les données existantes n’ont pas été effacées. Vérifie le stockage du navigateur ou restaure une sauvegarde valide avant de continuer. <button type="button" onClick={()=>setWarning(false)}>Masquer cet avertissement</button></div>:null;
}
