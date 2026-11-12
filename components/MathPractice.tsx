'use client';

import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {correctPractice,mathPracticeQuestions,type PracticeMode} from '../lib/math-practice';

export default function MathPractice({mode}:{mode:PracticeMode}){
 const questions=mathPracticeQuestions[mode];
 const [index,setIndex]=useState(0);
 const [value,setValue]=useState('');
 const [answers,setAnswers]=useState<string[]>(()=>questions.map(()=>''));
 const [done,setDone]=useState(false);
 const [warning,setWarning]=useState('');
 const transition=useRef(false);
 const input=useRef<HTMLInputElement>(null);
 useEffect(()=>{transition.current=false;if(!done)input.current?.focus();},[index,done]);
 const rows=correctPractice(questions,answers);
 const score=rows.filter(row=>row.evaluation.status==='correct').length;

 const move=(target:number)=>{
  if(done||transition.current||target===index||target<0||target>=questions.length)return;
  transition.current=true;
  const saved=[...answers];saved[index]=value;
  setAnswers(saved);setValue(saved[target]);setIndex(target);
 };
 const submit=()=>{
  if(done||transition.current||!value.trim())return;
  transition.current=true;
  const saved=[...answers];saved[index]=value;
  setAnswers(saved);
  if(index<questions.length-1){setValue(saved[index+1]);setIndex(index+1);return;}
  setDone(true);
  const finalScore=correctPractice(questions,saved).filter(row=>row.evaluation.status==='correct').length;
  try{
   localStorage.setItem(mode==='mini'?'bepc-mock-maths':'bepc-diagnostic-maths',JSON.stringify({score:finalScore,total:questions.length,date:new Date().toISOString()}));
  }catch{
   setWarning('Le résultat reste visible ici, mais sa sauvegarde a échoué. Le stockage du navigateur est indisponible ou plein.');
  }
 };
 const restart=()=>{
  transition.current=true;setIndex(0);setValue('');setAnswers(questions.map(()=>''));setDone(false);setWarning('');
 };

 return <main className="appShell">
  <aside className="sideNav">
   <Link href="/" className="brand">🇨🇮<b>BEPC<br/>AUTONOME</b></Link>
   <Link href="/">⌂ Accueil</Link>
   <Link href={mode==='mini'?'/diagnostic':'/bepc'}>{mode==='mini'?'◇ Repérage maths':'◎ Mini entraînement'}</Link>
   <Link href="/progres">↗ Progrès</Link>
   {mode==='mini'&&!done&&<nav className="examDots" aria-label="Questions du mini entraînement">{questions.map((question,k)=><button type="button" key={question.id} className={k===index?'on':''} aria-current={k===index?'step':undefined} aria-label={'Aller à la question '+(k+1)} onClick={()=>move(k)}>{k+1}</button>)}</nav>}
  </aside>
  <section className="screen examScreen">
   <header className="screenHead"><div>
    <p className="eyebrow">{mode==='mini'?'ENTRAÎNEMENT COURT · MATHS':'REPÉRAGE · MATHS'}</p>
    <h1>{done?'Correction de tes cinq réponses':mode==='mini'?'Mini entraînement de maths':'Cinq questions pour te repérer'}</h1>
    <p>Cinq questions courtes : ce résultat ne mesure pas ton niveau sur tout le BEPC et ne constitue pas une épreuve complète.</p>
   </div>{!done&&<div className="guide" aria-live="polite">Question {index+1}/{questions.length}</div>}</header>
   {done?<section className="focusCard mathFocus" aria-label="Correction du mini entraînement">
    <small>RÉSULTAT DE CET ESSAI</small><h2>{score}/{questions.length} réponses correctes</h2>
    <p>Compare chaque réponse avec la méthode. Revois les cours signalés, puis recommence pour vérifier ce que tu retiens. Cet essai ne déverrouille aucune leçon.</p>
    {warning&&<p role="alert">{warning}</p>}
    <ol aria-label="Correction question par question">{rows.map(({question,response,evaluation},k)=><li key={question.id}>
     <h3>Question {k+1} · {evaluation.status==='correct'?'Correct':'À revoir'}</h3>
     <p>{question.prompt}</p><p><b>Ta réponse :</b> {response||'Non renseignée'}</p>
     <p><b>Réponse attendue :</b> {evaluation.expected}</p>
     <p>{evaluation.explanation}</p>
     <p><Link href={'/programme/mathematiques/'+question.course}>Revoir le cours correspondant →</Link></p>
    </li>)}</ol>
    <div className="completionActions"><button type="button" className="primary" onClick={restart}>Recommencer les cinq questions</button><Link href="/programme/mathematiques">Tous les cours de maths →</Link></div>
   </section>:<form className="focusCard mathFocus" onSubmit={event=>{event.preventDefault();submit();}}>
    <small>QUESTION {index+1}/{questions.length}</small><h2 id="practice-question">{questions[index].prompt}</h2>
    <label htmlFor="practice-answer">Ta réponse à la question {index+1}</label>
    <input key={index} ref={input} id="practice-answer" className="bigInput" aria-describedby="practice-question" value={value} onChange={event=>setValue(event.target.value)} autoComplete="off" placeholder="Ta réponse…"/>
    <div className="lessonActions">
     {mode==='mini'?<button type="button" disabled={index===0} onClick={()=>move(index-1)}>← Précédent</button>:<span/>}
     <button type="submit" className="primary" disabled={!value.trim()}>{index===questions.length-1?'Terminer et corriger':'Valider et continuer →'}</button>
    </div>
   </form>}
  </section>
 </main>;
}
