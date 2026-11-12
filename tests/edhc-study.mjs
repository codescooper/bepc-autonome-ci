import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {edhcRichBatch}=await importTS('../../lib/edhc-rich-batch.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
assert.equal(edhcRichBatch.length,13);
const project=edhcRichBatch.find(lesson=>lesson.id==='le-projet-d-entreprise');
assert.ok(project.detailed.includes('1500 F CFA'));
const budget=project.tests.find(test=>test.prompt.includes('20 ventes fictives'));
assert.equal(budget.answer,'4000 F CFA');
assert.equal(evaluateAnswer(budget,'4000 F CFA').status,'correct');
assert.equal(evaluateAnswer(budget,'1000 F CFA').status,'incorrect');
const water=edhcRichBatch.find(lesson=>lesson.id==='gestion-rationnelle-de-l-eau');
assert.ok(water.detailed.includes('5 litres par heure'));
assert.equal(water.tests.find(test=>test.prompt.includes('fuite de 5 L')).answer,'30 L');
for(const lesson of edhcRichBatch){
 for(const test of lesson.tests.filter(test=>test.id.includes('-application-'))){assert.ok(test.options.includes(test.answer));assert.equal(evaluateAnswer(test,test.options.find(value=>value!==test.answer)).status,'incorrect');}
}
console.log('EDHC study: original situations, budget and water calculations, topic-specific application choices OK');
