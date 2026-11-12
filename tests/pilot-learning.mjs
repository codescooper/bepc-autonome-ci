import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const learning=await importTS('../../lib/pilot-learning.ts');
const {pilotLessons,pilotPassages}=await importTS('../../lib/pilot-corpus.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
const history=await importTS('../../lib/pilot-history.ts');
assert.equal(pilotLessons.length,3);assert.equal(pilotPassages.length,18);
assert.equal(new Set(pilotPassages.map(p=>p.id)).size,18);
for(const source of pilotPassages){const course=pilotLessons.find(l=>l.subject===source.subject&&l.id===source.lesson);assert.ok(course);assert.equal(source.fingerprint,learning.courseFingerprint(source.text));assert.ok(source.text.length>0);}
const queries=[
 ['physique-chimie','masse'],['physique-chimie','poids'],['physique-chimie','kg'],['physique-chimie','newton'],['physique-chimie','P=m×g'],['physique-chimie','grandeurs'],['physique-chimie','interpréter'],['physique-chimie','Convertir la masse'],
 ['mathematiques','factoriser'],['mathematiques','distribuer'],['mathematiques','signes'],['mathematiques','facteur commun'],['mathematiques','termes de même nature'],['mathematiques','réduire'],['mathematiques','parenthèses'],['mathematiques','3x+12'],
 ['francais','thèse'],['francais','argumentation'],['francais','arguments'],['francais','exemples'],['francais','opinion'],['francais','justifier'],['francais','connecteurs'],['francais','conclure'],
];
for(const [subject,query] of queries){const results=learning.searchPilotPassages(pilotPassages,query);assert.ok(results.length,query);assert.equal(results[0].subject,subject,query);const grounded=learning.groundPilotQuery(pilotPassages,query);assert.ok(grounded.context.length<=2600);for(const source of grounded.sources){assert.ok(grounded.context.includes(source.text));assert.ok(pilotPassages.some(p=>p.id===source.id&&p.text===source.text));}}
assert.deepEqual(learning.searchPilotPassages(pilotPassages,'volcan extraterrestre'),[]);
assert.deepEqual(learning.searchPilotPassages(pilotPassages,''),[]);
assert.deepEqual(learning.searchPilotPassages(pilotPassages,'factoriser',{lesson:'masse-et-poids-d-un-corps'}),[]);
const cases=[
 ['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1','40 N','correct'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1','40 kg','incorrect'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1','40','incorrect'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1','400 N','incorrect'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1','0 N','incorrect'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1','','incorrect'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1','40 n','correct'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-1',' 40 N ','correct'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-2','Vrai','correct'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-2','Faux','incorrect'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-2','','incorrect'],['masse-et-poids-d-un-corps','masse-et-poids-d-un-corps-2','oui','incorrect'],
 ['calcul-litteral','cl-mcq-1','2x+10','correct'],['calcul-litteral','cl-mcq-1','2x+5','incorrect'],['calcul-litteral','cl-fill-1','-12','correct'],['calcul-litteral','cl-fill-1','12','incorrect'],['calcul-litteral','cl-tf-1','Vrai','correct'],['calcul-litteral','cl-tf-1','Faux','incorrect'],['calcul-litteral','cl-short-1','x+14','correct'],['calcul-litteral','cl-short-1','x+10','incorrect'],['calcul-litteral','cl-short-1','2x+14','incorrect'],['calcul-litteral','cl-short-2','3x(2x+3)','correct'],['calcul-litteral','cl-short-2','3(2x+3)','incorrect'],['calcul-litteral','cl-short-2','','incorrect'],
 ['le-texte-argumentatif','le-texte-argumentatif-1','à justifier la thèse','correct'],['le-texte-argumentatif','le-texte-argumentatif-1','a justifier la these','correct'],['le-texte-argumentatif','le-texte-argumentatif-1','À JUSTIFIER LA THÈSE','correct'],['le-texte-argumentatif','le-texte-argumentatif-1','donner son avis','incorrect'],['le-texte-argumentatif','le-texte-argumentatif-1','répéter la thèse','incorrect'],['le-texte-argumentatif','le-texte-argumentatif-1','','incorrect'],['le-texte-argumentatif','le-texte-argumentatif-2','Vrai','correct'],['le-texte-argumentatif','le-texte-argumentatif-2','vrai','correct'],['le-texte-argumentatif','le-texte-argumentatif-2','Faux','incorrect'],['le-texte-argumentatif','le-texte-argumentatif-2','faux','incorrect'],['le-texte-argumentatif','le-texte-argumentatif-2','oui','incorrect'],['le-texte-argumentatif','le-texte-argumentatif-2','','incorrect'],
];
for(const [lessonId,testId,response,status] of cases){const lesson=pilotLessons.find(l=>l.id===lessonId);const test=lesson.tests.find(t=>t.id===testId);assert.equal(evaluateAnswer(test,response).status,status,testId+' '+response);const hints=learning.pilotHints(lesson,test);assert.equal(hints.length,3);for(const hint of hints)assert.ok(pilotPassages.some(p=>p.id===hint.sourceId));}
assert.equal(queries.length+cases.length,60);
const values=new Map([['bepc-progress-v2','KEEP']]);const store={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
const attempt={id:'one',date:'2026-11-01T10:00:00Z',subject:'physique-chimie',lesson:'masse-et-poids-d-un-corps',lessonTitle:'Masse et poids',testId:'pc-1',prompt:'Poids ?',response:'40 kg',expected:'40 N',status:'review',reviewPoint:'Unité',hintLevel:2,sourceIds:[pilotPassages[0].id]};
assert.equal(history.savePilotAttempt(store,attempt).attempts.length,1);
assert.equal(history.savePilotAttempt(store,attempt).attempts.length,1,'same attempt cannot be saved twice');
assert.equal(history.readPilotHistory(store).attempts[0].hintLevel,2);
for(let i=0;i<210;i++)history.savePilotAttempt(store,{...attempt,id:'id-'+i});
assert.equal(history.readPilotHistory(store).attempts.length,200);
values.set(history.PILOT_HISTORY_KEY,'{broken');assert.ok(history.savePilotAttempt(store,attempt).warning);assert.equal(values.get(history.PILOT_HISTORY_KEY),'{broken','corrupt history not silently overwritten');
history.clearPilotHistory(store);assert.equal(values.get('bepc-progress-v2'),'KEEP');
const full={...store,setItem(){throw Error('quota')}};assert.ok(history.savePilotAttempt(full,attempt).warning);
assert.equal(history.savePilotAttempt(store,{...attempt,status:'correct-by-llm'}).attempts.length,0);
console.log('Pilot OK · 3 units · 18 exact sources · 60 retrieval/rules cases + hints/history safeguards (project fixtures, not teacher certification)');

assert.equal(learning.pilotConversationQuery('Comment factoriser ?', 'Quel est le poids ?'), 'Comment factoriser ?');
assert.equal(learning.pilotConversationQuery('Pourquoi ?', 'Quel est le poids ?'), 'Quel est le poids ? Pourquoi ?');
assert.deepEqual(learning.groundPilotQuery(pilotPassages, 'Comment programmer un volcan extraterrestre ?').sources, []);
const failedClear={...store,removeItem(){throw Error('blocked')}};
history.savePilotAttempt(store,attempt);
assert.equal(history.clearPilotHistory(failedClear).attempts.length,1);
assert.ok(history.clearPilotHistory(failedClear).warning);

const unitSources=learning.groundPilotQuery(pilotPassages,'unité du poids').sources;
assert.ok(learning.pilotRuleReply('Quelle unité mesure le poids ?',unitSources).includes('newtons (N)'));
assert.ok(learning.pilotRuleReply('Quelle unité mesure la masse ?',unitSources).includes('kilogrammes (kg)'));
assert.ok(learning.pilotRuleReply('Quelles unités mesurent la masse et le poids ?',unitSources).includes('newtons (N)'));
assert.equal(learning.pilotRuleReply('Quelle est l’unité du poids ?',[]),null);
assert.equal(learning.pilotRuleReply('Explique la distributivité',unitSources),null);

assert.equal(learning.pilotRuleReply('Quel appareil mesure la masse ?',unitSources),null);
assert.equal(learning.pilotRuleReply('Quelle unité de masse volumique ?',unitSources),null);

for (const [question,subject] of [
 ['Comment développer k(a+b) ? Donne la propriété du cours.','mathematiques'],
 ['Explique-moi la distributivité avec un exemple.','mathematiques'],
 ['Donne-moi la définition de la thèse.','francais'],
 ['Quelle est l’unité du poids ?','physique-chimie'],
]) {
 const grounded=learning.groundPilotQuery(pilotPassages,question,'masse-et-poids-d-un-corps');
 assert.ok(grounded.sources.length,question);
 assert.equal(grounded.sources[0].subject,subject,question);
}
assert.deepEqual(learning.groundPilotQuery(pilotPassages,'Donne-moi un cours sur les volcans extraterrestres.').sources,[]);

const physicsSources=pilotPassages.filter(source=>source.subject==='physique-chimie');
assert.match(learning.pilotRuleReply('m=4 kg, g=10 N/kg. P=?',physicsSources),/40 N/);
assert.ok(!learning.pilotRuleReply('m=4 kg, g=10 N/kg. Explique P=m×g sans donner le résultat.',physicsSources).includes('40 N'));
assert.equal(learning.pilotRuleReply('m=4 kg, g=10 N/kg. P=?',pilotPassages.filter(source=>source.subject==='francais')),null);
