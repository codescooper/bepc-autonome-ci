import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import ts from 'typescript';
const moduleURL = (source) => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');
const compile = async (file) => ts.transpile(await fs.readFile(new URL(file, import.meta.url), 'utf8'), {module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022});
const evaluation = moduleURL((await compile('../lib/evaluation.ts')).replace("'./order-answer.mjs'", JSON.stringify(new URL('../lib/order-answer.mjs', import.meta.url).href)));
const grader = (await compile('../lib/hybrid-grader.ts')).replace("'./evaluation'", JSON.stringify(evaluation)).replace("'./rubric-match.mjs'", JSON.stringify(new URL('../lib/rubric-match.mjs', import.meta.url).href));
const {gradeHybrid} = await import(moduleURL(grader));
const test = {id:'safety',type:'short',prompt:'Explique.',answer:'Réponse ouverte',explanation:'Critères attendus',difficulty:1};
const rubric = {questionId:test.id,minConfidence:0.85,criteria:[{id:'a',label:'Vocabulaire',weight:1,acceptedPhrases:['vocabulaire']},{id:'b',label:'Compréhension',weight:1,acceptedPhrases:['compréhension']}]};
const judge = async () => ({verdict:'correct',confidence:1,matchedCriteria:['a','b'],feedback:'Avis positif',provider:'test'});
assert.equal((await gradeHybrid(test,'aucun élément',rubric,judge)).status,'review','LLM alone cannot validate');
assert.equal((await gradeHybrid(test,'vocabulaire et compréhension',rubric,judge)).status,'correct','complete deterministic criteria validate');
assert.equal((await gradeHybrid(test,'vocabulaire',rubric,async()=>{throw Error('offline')})).status,'partial','offline fallback preserves partial credit');
assert.equal((await gradeHybrid(test,'aucun élément',rubric,async()=>{throw Error('offline')})).status,'review');
assert.equal((await gradeHybrid(test,'',rubric,judge)).status,'incorrect');
assert.equal((await gradeHybrid(test,'aucun élément',undefined,judge)).status,'review','no rubric cannot validate');
console.log('Hybrid safety gate OK · 6 assertions');

let calls = 0;
const current = {id:'masse-et-poids-d-un-corps-1',type:'short',prompt:'m=4 kg, g=10 N/kg. P=?',answer:'40 N',explanation:'Associe la grandeur à son unité.',difficulty:2};
const advisoryJudge = async (input) => {
 calls++;
 assert.equal(input.rubric.criteria.length, 0);
 assert.ok(input.reference.includes('40 N'));
 assert.ok(input.context.includes('P=m×g'));
 return {verdict:'correct',confidence:1,matchedCriteria:[],feedback:'Conseil local de test',provider:'transformersjs-webgpu'};
};
let graded = await gradeHybrid(current,'40 N',undefined,advisoryJudge,'P=m×g');
assert.equal(calls,1,'current exact answer still receives the requested model advice');
assert.equal(graded.status,'correct');
assert.equal(graded.source,'rules');
assert.equal(graded.ai.status,'used');
graded = await gradeHybrid(current,'999',undefined,advisoryJudge,'P=m×g');
assert.equal(graded.status,'incorrect','positive LLM cannot validate a wrong structured quantity');
assert.equal(graded.ai.status,'used');
assert.equal((await gradeHybrid(current,'40 N')).ai.status,'disabled');
graded = await gradeHybrid(current,'40 N',undefined,async()=>{throw Error('device lost')});
assert.equal(graded.status,'correct','failure preserves deterministic result');
assert.equal(graded.ai.status,'failed');
assert.equal((await gradeHybrid(current,'999',undefined,async()=>({...await judge(),feedback:''}))).ai.status,'failed');
const before = calls;
assert.equal((await gradeHybrid({...current,type:'numeric'},'40',undefined,advisoryJudge)).ai.status,'not-applicable');
assert.equal(calls,before,'numeric exercises do not call a model');
assert.equal((await gradeHybrid(current,'',undefined,advisoryJudge)).ai.status,'not-applicable');
console.log('Current exercise advisory wiring OK');

// Use the actual course questions: amount and unit must agree together.
const {importTS}=await import('./helpers/load-ts.mjs');
const {richLesson}=await importTS('../../lib/rich-lessons.ts');
const quantityCases=[
 ['masse-et-poids-d-un-corps','40N','correct'],
 ['masse-et-poids-d-un-corps','40,0 newtons','correct'],
 ['masse-et-poids-d-un-corps','4e1 N','correct'],
 ['masse-et-poids-d-un-corps','400 N','incorrect'],
 ['masse-et-poids-d-un-corps','40 kg','incorrect'],
 ['masse-et-poids-d-un-corps','40','incorrect'],
 ['travail-et-puissance-mecaniques','200W','correct'],
 ['travail-et-puissance-mecaniques','200 J','incorrect'],
 ['puissance-et-energie-electriques','6 kWh','correct'],
 ['puissance-et-energie-electriques','6 kW','incorrect'],
 ['le-conducteur-ohmique','20 volts','correct'],
 ['le-conducteur-ohmique','20 A','incorrect'],
];
for(const [lesson,response,status] of quantityCases){
 const item=richLesson('physique-chimie',lesson).tests[0];
 const result=await gradeHybrid(item,response);
 assert.equal(result.status,status,lesson+' '+response);
 assert.equal(result.source,'rules');
}
const numeric=richLesson('physique-chimie','masse-poids').tests.find(t=>t.type==='numeric');
for(const response of ['50N','50,0 N','50 newtons'])assert.equal((await gradeHybrid(numeric,response)).status,'correct',response);
for(const response of ['50 kg','50 cm','50 m','50 J','50 W','50','0x32 N','Infinity N','50 N ou 500 N'])assert.equal((await gradeHybrid(numeric,response)).status,'incorrect',response);
const unitless={...numeric,answer:'50'};
assert.equal((await gradeHybrid(unitless,'50')).status,'correct');
assert.equal((await gradeHybrid(unitless,'50 kg')).status,'incorrect','undeclared unit must never be silently discarded');
for(const answer of ['open answer','OPEN ANSWER','réponse ouverte','Reponse ouverte']){
 const placeholder={...test,answer};
 assert.equal((await gradeHybrid(placeholder,answer)).status,'review','typing a placeholder is not a correct answer');
 assert.equal((await gradeHybrid(placeholder,'I go to school every day.',undefined,judge)).status,'review','LLM cannot validate an ungraded open response');
}
for(const lesson of (await importTS('../../lib/rich-lessons.ts')).richLessons.filter(l=>l.subject==='anglais')){
 const item=lesson.tests.find(t=>t.answer==='open answer');
 if(item)assert.equal((await gradeHybrid(item,'open answer')).status,'review',lesson.id);
}
console.log('Quantity units and open-answer safeguards OK · actual course regressions');

const {rubricFor}=await importTS('../../lib/grading-rubrics.ts');
const argument=richLesson('francais','texte-argumentatif').tests.find(t=>t.id==='ta-short');
for(const response of ['vocabulaire','La lecture ne développe pas mon vocabulaire.','Je préfère lire.']){
 assert.equal((await gradeHybrid(argument,response,rubricFor(argument.id))).status,'review','a keyword or opinion is not an argument: '+response);
}
assert.equal((await gradeHybrid(argument,'La lecture enrichit le vocabulaire.',rubricFor(argument.id))).status,'correct');
assert.equal((await gradeHybrid(argument,'Lire améliore la compréhension.',rubricFor(argument.id))).status,'correct');
console.log('Argument grading requires an explicit reason');

const {mathPracticeQuestions,gradePracticeQuestion}=await importTS('../../lib/math-practice.ts');
const volume=mathPracticeQuestions.mini.at(-1);
for(const response of ['30 cm³','30 cm3','30 cm^3','30,0 cm³'])assert.equal(gradePracticeQuestion(volume,response).status,'correct',response);
for(const response of ['30','30 cm²','30 cm','30 kg','300 cm³','30 cm³ ou 300 cm³'])assert.equal(gradePracticeQuestion(volume,response).status,'incorrect',response);
assert.equal(gradePracticeQuestion(mathPracticeQuestions.mini[0],'7 x − 8').status,'correct');
assert.equal(gradePracticeQuestion(mathPracticeQuestions.mini[1],'x = 7').status,'correct');
assert.equal(gradePracticeQuestion(mathPracticeQuestions.diagnostic[1],'x = 9').status,'incorrect');
const {curriculumSubject,curriculumRichLesson}=await importTS('../../lib/curriculum-3e.ts');
for(const question of [...mathPracticeQuestions.mini,...mathPracticeQuestions.diagnostic]){
 assert.ok(curriculumSubject('mathematiques').units.some(unit=>unit.id===question.course),'review course must be a real programme route: '+question.id);
 assert.ok(curriculumRichLesson('mathematiques',question.course),'review course must have content: '+question.id);
}
console.log('Mini maths / diagnostic quantities and review links OK');
