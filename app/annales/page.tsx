'use client';
import Link from 'next/link';
import {useState} from 'react';
import {useOfflineAnnales} from '../../lib/use-offline-annales';
import library from '../../data/3e/annales-verifiees.json';
export default function Annales(){
 const {files,loading}=useOfflineAnnales(library.annales);
 const [subject,setSubject]=useState('all'),[year,setYear]=useState('all');
 const subjects=Array.from(new Map(library.annales.map(item=>[item.subject,item.subject_name])));
 const years=Array.from(new Set(library.annales.map(item=>item.year))).sort((a,b)=>b-a);
 const rows=library.annales.filter(item=>(subject==='all'||subject===item.subject)&&(year==='all'||Number(year)===item.year));
 return <main className="appShell">
  <aside className="sideNav"><Link className="brand" href="/">🇨🇮<b>BEPC<br/>AUTONOME</b></Link><Link href="/">Accueil</Link><Link href="/programme">Cours par matière</Link><Link href="/programme/espagnol">Espagnol LV2</Link><Link href="/espagnol/entrainement">Sujet espagnol original</Link><Link href="/bepc">Mini-entraînement maths</Link></aside>
  <section className="screen annalesScreen">
   <header className="screenHead"><div><p className="eyebrow">CÔTE D’IVOIRE · SUJETS ET CORRIGÉS</p><h1>Travailler une annale</h1><p>Lis la consigne, traite le sujet sur papier, puis ouvre le corrigé et reprends les cours associés.</p></div></header>
   <div className="spanishStudyLink"><Link className="primaryLink" href="/espagnol/entrainement">Travailler le sujet original d’espagnol avec correction et rédaction guidée →</Link></div>
   <div className="keyBox"><b>Bibliothèque en constitution</b><p>Les documents marqués « PDF installé » et leurs corrigés se lisent sans Internet avec le programme lancé. Les dossiers historiques externes nécessitent une connexion et ne font pas partie du contenu installé.</p><p>{library.annales.length} documents consultés : {years.join(', ')}. Une année ou une matière absente n’est pas disponible dans cette sélection. Les corrigés scannés sont conservés avec leur provenance ; Qwen ne les produit pas.</p></div>
   <details className="archiveDirectory"><summary>Explorer les autres années du site d’archives (liens externes)</summary>{library.archives.map(archive=><div key={archive.id}><p>{archive.note}</p>{archive.zones.map(zone=><section key={zone.zone}><h3>Zone {zone.zone} — dossiers affichés par le site</h3><p>{zone.years.map(entry=><a key={entry.year} href={entry.url} target="_blank" rel="noopener noreferrer">{entry.year} ↗ </a>)}</p></section>)}</div>)}<p>Ces dossiers n’ont pas été contrôlés document par document. Une année affichée ne garantit ni un sujet de chaque matière ni un corrigé disponible.</p></details>
   <div className="annalesFilters"><label htmlFor="annales-subject">Matière</label><select id="annales-subject" value={subject} onChange={event=>setSubject(event.target.value)}><option value="all">Toutes les matières disponibles</option>{subjects.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select><label htmlFor="annales-year">Année</label><select id="annales-year" value={year} onChange={event=>setYear(event.target.value)}><option value="all">Toutes les années disponibles</option>{years.map(value=><option key={value} value={value}>{value}</option>)}</select></div>
   <p role="status">{rows.length} document(s) correspondant(s).</p>
   <div className="annalesList">{rows.map(item=>{
    const local=files[item.id];
    return <article key={item.id}>
     <p className="eyebrow">{item.subject_name} · {item.year} · Zone {item.zone}</p><h2>{item.title}</h2>
     <p>{item.pages} pages · sujet pages {item.subject_pages.join('–')} · {item.correction.starts_page?'corrigé scanné à partir de la page '+item.correction.starts_page:'corrigé scanné absent du document consulté'}.</p>
     <p className={'offlineBadge'+(!local?' offlineMissing':'')}>{loading?'Vérification des fichiers locaux…':local?'PDF installé · disponible hors ligne':'PDF non installé · connexion nécessaire pour la source'}</p>
     <div className="annalesActions">{loading?<span>Préparation de la lecture locale…</span>:local?<>
      <a className="primaryLink" href={local.file+'#page='+item.subject_pages[0]} target="_blank" rel="noopener noreferrer">Ouvrir le sujet PDF ↗</a>
      {item.correction.starts_page?<a href={local.file+'#page='+item.correction.starts_page} target="_blank" rel="noopener noreferrer">Ouvrir le corrigé ↗</a>:<span>Corrigé scanné non disponible dans ce document</span>}
     </>:<><a href={item.url} target="_blank" rel="noopener noreferrer">Source du sujet (Internet) ↗</a>{!item.correction.starts_page&&<span>Corrigé scanné non disponible dans ce document</span>}</>}</div>
     {('editorial_correction' in item)&&<p><Link className="primaryLink" href={'/annales/corrections/'+item.id}>Lire la proposition de corrigé commenté hors ligne →</Link></p>}
     <details><summary>Sources et vérification du document</summary><p>Hébergement : {item.host}. En-tête : {item.original_publisher}.</p><p>{item.correction.authority}</p><p>Consulté le {item.verified_on}. <a href={item.source_page} target="_blank" rel="noopener noreferrer">Page de provenance (Internet) ↗</a></p></details>
     <h3>Revoir les cours de ce sujet</h3><ul>{item.course_links.map(course=><li key={course.href}><Link href={course.href}>{course.title}</Link><small>{course.evidence}</small></li>)}</ul>
    </article>;
   })}</div>
   <div className="keyBox"><b>Vérifier ton installation hors ligne</b><p>Avant de remettre le PC à l’élève, coupe Internet, relance BEPC et ouvre un sujet puis son corrigé. Tous les documents installés et les liens de cours doivent fonctionner. Les boutons Source et les autres années restent des références externes.</p><p>Les PDF locaux sont fournis dans le dossier du programme. Garde ce dossier entier lors d’une copie sur clé USB ; conserve une sauvegarde séparée de tes résultats.</p></div>
  </section>
 </main>;
}
