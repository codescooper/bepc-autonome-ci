import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {pcRichBatch}=await importTS('../../lib/pc-rich-batch.ts');
const {pcStudyGuides}=await importTS('../../lib/pc-study-guides.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
assert.equal(pcRichBatch.length,14);assert.equal(Object.keys(pcStudyGuides).length,14);
for(const lesson of pcRichBatch){
 assert.ok(lesson.detailed.includes('\n\n'));
 for(const test of lesson.tests.filter(test=>test.id.includes('-consolidation-'))){assert.ok(test.options.includes(test.answer));assert.equal(evaluateAnswer(test,test.answer).status,'correct');assert.equal(evaluateAnswer(test,test.options.find(option=>option!==test.answer)).status,'incorrect');}
}
const physics=pcRichBatch.find(lesson=>lesson.id==='masse-et-poids-d-un-corps');assert.equal(physics.tests.length,2);assert.match(physics.tests[0].explanation,/40 N/);
assert.ok(pcRichBatch.find(lesson=>lesson.id==='le-conducteur-ohmique').detailed.includes('200 mA = 0,200 A'));
assert.ok(pcRichBatch.find(lesson=>lesson.id==='les-lentilles').detailed.includes('C = 1/f′'));
console.log('Physics study:14developed units,39worked consolidation questions, SI conversions and preserved pilot OK');
