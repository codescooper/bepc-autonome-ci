import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {svtRichBatch}=await importTS('../../lib/svt-rich-batch.ts');
const {svtStudyGuides}=await importTS('../../lib/svt-study-guides.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
assert.equal(svtRichBatch.length,11);assert.equal(Object.keys(svtStudyGuides).length,11);
const ids=new Set();
for(const lesson of svtRichBatch){
 assert.ok(lesson.detailed.length>=1400,'developed explanation for '+lesson.id);assert.equal(lesson.tests.length,5);
 assert.equal(lesson.tests[0].id,lesson.id+'-1');assert.equal(lesson.tests[1].id,lesson.id+'-2');
 assert.equal(lesson.tests[1].type,'true_false');assert.ok(!lesson.tests[1].prompt.includes('Pour expliquer un phénomène biologique'));
 assert.ok(lesson.workedSteps.length>=5);
 for(const test of lesson.tests){assert.ok(!ids.has(test.id));ids.add(test.id);assert.ok(test.explanation.length>20);if(test.options){assert.ok(test.options.includes(test.answer));assert.equal(evaluateAnswer(test,test.answer).status,'correct');assert.equal(evaluateAnswer(test,test.options.find(option=>option!==test.answer)).status,'incorrect');}}
}
const byId=id=>svtRichBatch.find(lesson=>lesson.id===id);
assert.match(byId('la-circulation-sanguine').detailed,/artères pulmonaires/);
assert.match(byId('la-circulation-sanguine').detailed,/veines pulmonaires/);
assert.match(byId('la-digestion-des-aliments').detailed,/sang ou la lymphe/);
assert.match(byId('le-sang').detailed,/fragments cellulaires/);
assert.match(byId('la-transfusion-sanguine').detailed,/ne dispense?nt jamais|dispensent jamais/);
assert.match(byId('l-infection-au-vih').detailed,/par voie sexuelle/);
assert.match(byId('l-infection-au-vih').detailed,/ne transmettent pas le VIH/);
assert.equal(byId('les-grossesses-precoces-et-les-moyens-de-prevention').tests[1].answer,'Faux');
assert.match(byId('les-grossesses-precoces-et-les-moyens-de-prevention').detailed,/pilule contraceptive ne protège pas du VIH/);
assert.match(byId('les-grossesses-precoces-et-les-moyens-de-prevention').detailed,/ni une fatalité/);
assert.match(byId('les-relations-sols-plantes').detailed,/photosynthèse/);
assert.equal(byId('la-degradation-des-sols').tests.find(test=>test.prompt.includes('120 g et 30 g')).answer,'4');
console.log('SVT:11developed units,33topic MCQ,11specific true/false and guarded reproductive/HIV/transfusion facts OK.');
