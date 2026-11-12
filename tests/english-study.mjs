import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {englishStudyGuideIds}=await importTS('../../lib/english-study-guides.ts');
const {richLesson,richLessons}=await importTS('../../lib/rich-lessons.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
const {gradeHybrid}=await importTS('../../lib/hybrid-grader.ts');
assert.equal(englishStudyGuideIds.length,8);
assert.equal(richLessons.filter(lesson=>lesson.subject==='anglais').length,8);
let count=0;
for(const id of englishStudyGuideIds){
 const lesson=richLesson('anglais',id);assert.ok(lesson,id);
 assert.ok(lesson.detailed.length>=1800,id+' has a developed original method and reading');
 assert.ok(lesson.detailed.includes('original'),'Original practice passage distinguished from a historical subject');
 assert.ok(lesson.workedSteps.length>=5);assert.ok(lesson.commonErrors.length>=2);
 const writing=lesson.tests.find(item=>item.id===id+'-1');assert.equal(writing.answer,'open answer');
 assert.equal(evaluateAnswer(writing,'open answer').status,'manual');
 assert.equal(evaluateAnswer(writing,'I study English.').status,'manual');
 const optimistic=await gradeHybrid(writing,'I study English.',undefined,async()=>({verdict:'correct',confidence:1,matchedCriteria:[],feedback:'Simulated positive feedback'}));
 assert.notEqual(optimistic.status,'correct','A model does not certify a personal English production');
 const tf=lesson.tests.find(item=>item.id===id+'-2');assert.ok(tf);
 assert.ok(!tf.prompt.includes('Using new vocabulary in your own sentence'));
 assert.equal(evaluateAnswer(tf,tf.answer).status,'correct');
 const added=lesson.tests.filter(item=>item.id.startsWith('english-study-'));assert.equal(added.length,3);
 for(const item of added){count++;assert.equal(item.type,'mcq');assert.ok(item.options.includes(item.answer));assert.equal(evaluateAnswer(item,item.answer).status,'correct');for(const wrong of item.options.filter(x=>x!==item.answer))assert.equal(evaluateAnswer(item,wrong).status,'incorrect');}
}
assert.ok(richLesson('anglais','women-at-work').detailed.includes('stéréotype'));
assert.ok(richLesson('anglais','human-rights').detailed.includes("Mustn't et don't have to ne sont pas synonymes"));
assert.ok(richLesson('anglais','hygiene-and-health').detailed.includes('ni de traitement'));
assert.ok(richLesson('anglais','information-and-communication-technologies').detailed.includes('hors ligne'));
console.log(`English study OK · 8 developed local units · ${count} added MCQs · original readings, constrained grammar and manual writing safeguards`);
