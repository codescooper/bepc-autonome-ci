import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {spanishRichBatch}=await importTS('../../lib/spanish-rich-batch.ts');
const {richLessons,richLesson}=await importTS('../../lib/rich-lessons.ts');
const {effectiveCurriculum}=await importTS('../../lib/curriculum-3e.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
const {gradeHybrid}=await importTS('../../lib/hybrid-grader.ts');
const spanish=effectiveCurriculum.find(subject=>subject.id==='espagnol');
assert.equal(spanishRichBatch.length,7);
assert.equal(richLessons.filter(lesson=>lesson.subject==='espagnol').length,7,'No placeholder duplicates remain');
assert.equal(spanish.units.length,7);
const tests=new Map();let closedCount=0,openCount=0;
for(const lesson of spanishRichBatch){
 assert.equal(richLesson('espagnol',lesson.id),lesson);
 assert.ok(spanish.units.some(unit=>unit.id===lesson.id));
 assert.ok(lesson.detailed.length>=2000,'Developed content, not the generic complementary placeholder');
 assert.ok(lesson.workedSteps.length>=5);
 assert.ok(lesson.commonErrors.length>=3);
 assert.ok(lesson.tests.length>=8);
 for(const item of lesson.tests){
  assert.ok(!tests.has(item.id),'Unique question IDs');tests.set(item.id,item);
  assert.equal(item.locale,'es');assert.ok(item.explanation.length>=25);
  if(item.type==='short'){
   openCount++;
   assert.equal(evaluateAnswer(item,'réponse ouverte').status,'manual','A copied sentinel never validates writing');
   assert.equal(evaluateAnswer(item,'Me gusta leer.').status,'manual','Open writing needs comparison with criteria');
   const ai=await gradeHybrid(item,'Me gusta leer.',undefined,async()=>({verdict:'correct',confidence:1,matchedCriteria:[],feedback:'Avis simulé favorable'}));
   assert.notEqual(ai.status,'correct','A model cannot certify a personal Spanish production');
  }else{
   closedCount++;
   assert.equal(evaluateAnswer(item,String(item.answer)).status,'correct','The authored correction matches its own constrained question');
   if(item.options)assert.ok(item.options.includes(item.answer));
  }
 }
}
const rejects=[
 ['es-gouts-pluriel','gusta'],['es-gouts-infinitif','gustan'],['es-gouts-preferir','prefierimos'],
 ['es-gouts-imparfait','gustaban'],['es-gouts-passe-pluriel','gustaba'],
 ['es-ordre-interdiction','habla'],['es-ordre-hacer','hace'],['es-ordre-venir','viene'],
 ['es-ordre-ser','se'],['es-civilites-annees','anos'],['es-sentiments-lieu','esta'],
 ['es-info-quand','cuando'],['es-info-aucune','ninguno'],['es-sentiments-accord','contentos'],
 ['es-gouts-preferia','preferia'],['es-sentiments-peur-passe','tenia'],
];
for(const [id,response] of rejects)assert.equal(evaluateAnswer(tests.get(id),response).status,'incorrect',id+' rejects '+response);
assert.equal(evaluateAnswer(tests.get('es-ordre-ser'),'  SÉ  ').status,'correct','Case/outer space tolerant, accents preserved');
assert.equal(evaluateAnswer(tests.get('es-gouts-preferir'),'preferimos').status,'correct');
assert.equal(evaluateAnswer(tests.get('es-info-inference'),'No se indica.').status,'correct','Missing evidence is not invented');
assert.equal(openCount,7);
console.log(`Espagnol OK · 7 developed local lessons · ${closedCount} constrained questions · ${openCount} manual productions · accents/ñ, grammar and LLM safeguards`);
