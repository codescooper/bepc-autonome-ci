import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {mathsStudyGuideIds}=await importTS('../../lib/maths-study-guides.ts');
const {richLessons,richLesson}=await importTS('../../lib/rich-lessons.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
assert.equal(mathsStudyGuideIds.length,13);
let count=0;
for(const id of mathsStudyGuideIds){
 const lesson=richLesson('mathematiques',id);assert.ok(lesson,id);
 assert.ok(lesson.detailed.length>=1400,id+' has a developed method with concrete examples and conditions');
 assert.ok(lesson.workedSteps.length>=5);
 assert.ok(lesson.commonErrors.length>=2);
 const added=lesson.tests.filter(item=>item.id.startsWith('math-study-'));
 assert.equal(added.length,3);
 for(const item of added){
  count++;assert.equal(item.type,'mcq');assert.ok(item.options.includes(item.answer));
  assert.equal(evaluateAnswer(item,item.answer).status,'correct');
  for(const wrong of item.options.filter(option=>option!==item.answer))assert.equal(evaluateAnswer(item,wrong).status,'incorrect');
 }
 const tf=lesson.tests.find(item=>item.id===id+'-tf');
 if(tf)assert.ok(!tf.prompt.includes('Je dois toujours vérifier les conditions'),'Generic repeated claim replaced with a topic-specific check');
}
const calculus=richLesson('mathematiques','calcul-litteral');
assert.equal(calculus.tests.length,5,'Pilot calculus is preserved');
assert.equal(calculus.tests.some(item=>item.id.startsWith('math-study-')),false);
assert.ok(richLesson('mathematiques','racines-carrees').detailed.includes('√(x²)=|x|'));
assert.ok(richLesson('mathematiques','equations-droites').detailed.includes('verticale'));
assert.equal(richLesson('mathematiques','pyramides-cones').tests.find(item=>item.id==='pyramides-cones-mcq').answer,'36 cm³');
assert.equal(evaluateAnswer(richLesson('mathematiques','pyramides-cones').tests[0],'36 cm²').status,'incorrect');
assert.equal(richLesson('mathematiques','thales').tests.find(item=>item.id==='thales-tf').answer,'Faux');
assert.equal(richLessons.filter(lesson=>lesson.subject==='mathematiques').length,14);
console.log(`Maths study OK · 13 original developed guides · ${count} added constrained checks · original IDs and calculus pilot preserved`);
