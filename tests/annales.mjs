import assert from 'node:assert/strict';
import fs from 'node:fs';
import {importTS} from './helpers/load-ts.mjs';
const data=JSON.parse(fs.readFileSync('data/3e/annales-verifiees.json','utf8'));
const {effectiveCurriculum}=await importTS('../../lib/curriculum-3e.ts');
assert.equal(data.country,'CI');assert.equal(data.exam,'BEPC');assert.equal(data.complete,false);
assert.ok(data.annales.length>=10);assert.equal(data.annales.filter(item=>item.correction.status==='included_scan').length,7);
assert.equal(new Set(data.annales.map(item=>item.id)).size,data.annales.length);
assert.equal(data.archives.length,1);
assert.equal(data.archives[0].verification,'directory_links_observed_only');
assert.equal(data.archives[0].complete,false);
assert.equal(data.archives[0].zones.reduce((n,zone)=>n+zone.years.length,0),42);
for(const zone of data.archives[0].zones){
 assert.equal(zone.years.length,14);
 assert.equal(new Set(zone.years.map(item=>item.year)).size,14);
 for(const entry of zone.years){assert.ok(entry.year>=2013&&entry.year<=2026);assert.equal(new URL(entry.url).hostname,'www.fomesoutra.com');}
}
for(const item of data.annales){
 assert.equal(item.kind,'historical_exam_scan');assert.ok([2023,2024,2025].includes(item.year));
 assert.match(item.verified_sha256,/^[0-9a-f]{64}$/);assert.equal(data.offline_availability,'runtime_manifest');
 const url=new URL(item.url);assert.equal(url.protocol,'https:');assert.equal(url.hostname,'www.fomesoutra.com');
 assert.ok(item.subject_pages.every(page=>page>=1&&page<=item.pages));
 if(item.correction.status==='included_scan'){
  assert.ok(item.correction.starts_page>Math.max(...item.subject_pages));
  assert.ok(item.correction.starts_page<=item.pages);
  assert.equal(new URL(item.correction.url).hash,'#page='+item.correction.starts_page);
 }else{
  assert.equal(item.correction.status,'absent_in_checked_file');assert.equal(item.correction.url,null);
 }
 const subject=effectiveCurriculum.find(subject=>subject.id===item.subject);assert.ok(subject);
 for(const link of item.course_links){assert.ok(subject.units.some(unit=>unit.id===link.unit),'Lien de cours inexistant : '+link.href);assert.equal(link.href,'/programme/'+item.subject+'/'+link.unit);assert.ok(link.evidence.trim());}
}
console.log('Index annales OK · 10 scans2023–2025 consultés,7 corrigés scannés présents, liens de cours valides. Exhaustivité non revendiquée ; copies privées vérifiées par le manifeste séparé.');
