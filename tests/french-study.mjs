import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {frenchRichBatch}=await importTS('../../lib/french-rich-batch.ts');
const {frenchStudyGuides}=await importTS('../../lib/french-study-guides.ts');
const {evaluateAnswer}=await importTS('../../lib/evaluation.ts');
assert.equal(frenchRichBatch.length,17);assert.equal(Object.keys(frenchStudyGuides).length,17);
let extra=0;
for(const lesson of frenchRichBatch){
 assert.ok(lesson.detailed.length>1100,lesson.id);assert.ok(lesson.detailed.includes('\n\n'));assert.ok(lesson.workedSteps.length>=4);
 assert.equal(lesson.tests[0].id,lesson.id+'-1');assert.equal(lesson.tests[1].id,lesson.id+'-2');
 assert.equal(lesson.tests.length,lesson.id==='le-texte-argumentatif'?2:5);
 for(const test of lesson.tests.filter(test=>test.id.includes('-consolidation-'))){extra++;assert.ok(test.options.includes(test.answer));assert.equal(evaluateAnswer(test,test.answer).status,'correct');assert.equal(evaluateAnswer(test,test.options.find(option=>option!==test.answer)).status,'incorrect');assert.ok(test.explanation.length>35);}
}
assert.equal(extra,48);
const lesson=id=>frenchRichBatch.find(l=>l.id===id);
assert.match(lesson('orthographe-grammaticale').detailed,/fait réparer/);assert.match(lesson('orthographe-grammaticale').detailed,/complément direct placé avant/);
assert.ok(lesson('l-adverbe-et-le-groupe-adverbial').detailed.includes('toutes contentes'));assert.ok(lesson('l-adverbe-et-le-groupe-adverbial').detailed.includes('tout étonnées'));
assert.ok(lesson('le-resume-du-texte-argumentatif').detailed.includes('Résumé possible'));assert.ok(lesson('le-resume-du-texte-argumentatif').detailed.includes('réserve'));
assert.equal(lesson('le-texte-argumentatif').tests.length,2);assert.ok(lesson('le-texte-argumentatif').workedSteps.some(s=>s.includes('Thèse')));
const trueFalse=frenchRichBatch.filter(l=>l.tests[1].answer==='Faux');assert.ok(trueFalse.length>=8,'topic-specific checkpoints replace uniform generic true statement');
console.log('French study OK:17developed units,48topicquestions, originalsummary/argument models, grammar exceptions and pilotpreserved');
