import assert from 'node:assert/strict';
import {importTS} from './helpers/load-ts.mjs';

const {effectiveCurriculum,coverage,curriculumRichLesson}=await importTS('../../lib/curriculum-3e.ts');
const expected={mathematiques:14,francais:17,'physique-chimie':14,svt:11,'histoire-geographie':12,anglais:8,edhc:13,espagnol:7,allemand:8,tice:7,eps:6,'arts-plastiques':9,'education-musicale':16};
assert.equal(effectiveCurriculum.length,Object.keys(expected).length);
for(const [subject,count] of Object.entries(expected)){
 const data=effectiveCurriculum.find(item=>item.id===subject);
 assert.ok(data,'Matière absente : '+subject);
 assert.equal(data.units.length,count,'Nombre d’unités : '+subject);
 assert.equal(new Set(data.units.map(unit=>unit.id)).size,count,'Identifiants uniques : '+subject);
 for(const unit of data.units){
  const lesson=curriculumRichLesson(subject,unit.id);
  assert.ok(lesson,'Contenu inaccessible depuis le programme : '+subject+'/'+unit.id);
  assert.equal(lesson.subject,subject);
  assert.equal(unit.status,'rich','Statut dérivé du contenu : '+subject+'/'+unit.id);
  assert.ok(lesson.simple.trim()&&lesson.detailed.trim(),'Texte manquant : '+unit.id);
  assert.ok(lesson.tests.length,'Exercice manquant : '+unit.id);
  for(const test of lesson.tests)assert.ok(test.prompt.trim(),'Consigne vide : '+test.id);
 }
 console.log('✓',subject,count+'/'+count+' unités reliées à un contenu');
}
const aliases=[
 ['mathematiques','proprietes-de-thales-dans-un-triangle','thales'],
 ['mathematiques','equations-et-inequations-dans','equations-r'],
 ['mathematiques','equations-et-inequations-dans-2','equations-rxr'],
 ['francais','uvre-integrale','oeuvre-integrale'],
 ['physique-chimie','les-defauts-de-l-il-et-leurs-corrections','les-defauts-de-l-oeil-et-leurs-corrections'],
 ['allemand','begru-en','begrussen'],
];
for(const [subject,unit,lesson]of aliases)assert.equal(curriculumRichLesson(subject,unit).id,lesson);
assert.equal(curriculumRichLesson('mathematiques','unite-inconnue'),undefined);
assert.deepEqual(coverage(),{subjects:13,units:142,rich:142,percent:100});
console.log('Couverture technique OK · 142/142 unités accessibles. La présence de contenu ne certifie ni sa profondeur ni sa conformité à une épreuve BEPC complète.');
