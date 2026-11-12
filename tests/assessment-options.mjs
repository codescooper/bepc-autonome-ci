import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';
const {assessmentOptions}=await importTS('../../lib/assessment-options.ts');
const tests=Array.from({length:30},(_,index)=>({id:'consolidation-'+index,type:'mcq',options:['réponse exacte','autre choix','troisième choix']}));
const first=tests.map(test=>assessmentOptions(test)[0]);
assert.ok(first.some(option=>option!=='réponse exacte'));
assert.ok(new Set(first).size>=2);
for(const test of tests){assert.deepEqual(assessmentOptions(test),assessmentOptions(test));assert.deepEqual(assessmentOptions(test).toSorted(),test.options.toSorted());assert.equal(test.options[0],'réponse exacte');}
assert.deepEqual(assessmentOptions({id:'tf',type:'true_false',options:['Vrai','Faux']}),['Vrai','Faux']);
console.log('MCQ options: stable varied positions, preserved choices/labels and unchanged references OK');
