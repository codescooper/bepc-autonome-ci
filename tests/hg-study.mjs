import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {hgRichBatch}=await importTS('../../lib/hg-rich-batch.ts');
const {hgStudyGuides}=await importTS('../../lib/hg-study-guides.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
assert.equal(hgRichBatch.length,12);assert.equal(Object.keys(hgStudyGuides).length,12);
let extra=0;
for(const lesson of hgRichBatch){
 assert.ok(lesson.detailed.length>1200,lesson.id);assert.ok(lesson.detailed.includes('\n\n'));assert.ok(lesson.workedSteps.length>=4);assert.equal(lesson.tests.length,5);
 assert.equal(lesson.tests[0].id,lesson.id+'-1');assert.equal(lesson.tests[1].id,lesson.id+'-2');
 for(const test of lesson.tests.filter(test=>test.id.includes('-consolidation-'))){extra++;assert.ok(test.options.includes(test.answer));assert.equal(evaluateAnswer(test,test.answer).status,'correct');assert.equal(evaluateAnswer(test,test.options.find(option=>option!==test.answer)).status,'incorrect');assert.ok(test.explanation.length>35);}
}
assert.equal(extra,36);
const lesson=id=>hgRichBatch.find(l=>l.id===id);
assert.match(lesson('l-accession-de-la-cote-d-ivoire-a-l-independance').detailed,/7 août 1960/);
assert.match(lesson('l-organisation-des-nations-unies-onu').detailed,/24 octobre 1945/);
assert.match(lesson('l-union-africaine-ua').detailed,/2002 à Durban/);
assert.ok(lesson('la-crise-rwandaise-de-la-guerre-au-genocide-des-tutsi-1990-1994').detailed.includes('génocide'));assert.ok(lesson('la-crise-rwandaise-de-la-guerre-au-genocide-des-tutsi-1990-1994').detailed.includes('responsabilité collective'));
assert.ok(lesson('les-secteurs-d-activites-economiques-de-la-cote-d-ivoire').detailed.includes('Exemple fictif'));
assert.ok(lesson('les-causes-les-caracteres-et-les-consequences-de-la-deuxieme-guerre-mondiale').detailed.includes('septembre 1945'));
console.log('History/geography study OK:12developed units,36topicquestions, historicalrepères, sourceanalysis and fictionaleconomiccases');
