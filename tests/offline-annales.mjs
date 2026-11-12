import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {existsSync} from 'node:fs';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {validatePDF,prepareOfflineAnnales,verifyOfflineAnnales} from '../scripts/prepare-offline-annales.mjs';
const bytes=Buffer.from('%PDF-1.7\n'+('fixture PDF bytes for preparation validation only\n'.repeat(4)));
const hash=createHash('sha256').update(bytes).digest('hex');
assert.throws(()=>validatePDF(Buffer.from('<html>not a PDF</html>'),hash),/non PDF/);
assert.throws(()=>validatePDF(bytes,'a'.repeat(64)),/Empreinte/);
const root=await mkdtemp(path.join(os.tmpdir(),'bepc-offline-test-'));
const entry={id:'test-local-paper',url:'https://www.fomesoutra.com/fixture/file#page=1',verified_sha256:hash,verified_on:'2026-11-12',subject_pages:[1,2],correction:{status:'included_scan',starts_page:3}};
const catalogue={annales:[entry]};let calls=0;
const fetcher=async()=>{calls++;return new Response(bytes,{headers:{'content-type':'application/pdf'}});};
const prepared=await prepareOfflineAnnales({directory:root,catalogue,fetcher});
assert.equal(prepared.documents,1);assert.equal(calls,1);assert.equal(prepared.manifest.items[0].correctionPage,3);
const noNetwork=()=>{throw Error('Network is disabled');};
await prepareOfflineAnnales({directory:root,catalogue,fetcher:noNetwork});
assert.equal((await verifyOfflineAnnales({directory:root,catalogue})).documents,1);
await writeFile(path.join(root,'test-local-paper.pdf'),Buffer.from('damaged'));
await assert.rejects(prepareOfflineAnnales({directory:root,catalogue,fetcher:noNetwork}),/non PDF/);
assert.equal((await readFile(path.join(root,'test-local-paper.pdf'),'utf8')),'damaged','invalid existing file preserved rather than overwritten');
await assert.rejects(prepareOfflineAnnales({directory:root,catalogue:{annales:[{...entry,id:'../escape'}]},fetcher:noNetwork}),/Identifiant/);
await assert.rejects(prepareOfflineAnnales({directory:root,catalogue:{annales:[{...entry,id:'new-paper',url:'http://bad.example/file'}]},fetcher:noNetwork}),/Source/);
console.log('Offline annales safeguards OK: hash, PDF signature, no-network reuse, missing assets, traversal and corrupted file preservation.');
// Real installed catalogue: this verifier performs only filesystem reads.
if(process.env.BEPC_REQUIRE_OFFLINE==='1'||existsSync(new URL('../public/annales/manifest.json',import.meta.url))){
 const actual=await verifyOfflineAnnales();assert.ok(actual.documents>=10);assert.ok(actual.bytes>1000);
 console.log('Actual local PDFs verified without network: '+actual.documents+' documents, '+actual.bytes+' bytes.');
}else console.log('Actual PDF integration checks not executed: run prepare:offline, then verify:offline. Distribution builder always requires them.');
const library=JSON.parse(await readFile(new URL('../data/3e/annales-verifiees.json',import.meta.url),'utf8'));
const proposals=JSON.parse(await readFile(new URL('../data/3e/spanish-annales-corrections.json',import.meta.url),'utf8'));
assert.equal(proposals.schemaVersion,1);assert.equal(proposals.corrections.length,2);assert.match(proposals.notice,/pas des corrigés officiels/);
for(const correction of proposals.corrections){
 const source=library.annales.find(entry=>entry.id===correction.sourceAnnaleId);assert.ok(source);
 assert.equal(correction.status,'editorial_proposal');assert.equal(source.correction.status,'absent_in_checked_file');
 assert.equal(correction.writingModel.length,6);assert.ok(correction.writingCriteria.length>=3);
 for(const section of correction.sections){
  assert.ok(section.method.length>40);
  for(const item of section.items){assert.ok(item.sourcePages.every(page=>page>=1&&page<=source.pages));assert.ok(source.course_links.some(course=>course.href===item.courseHref));assert.ok(['proposal','discussion','manual'].includes(item.status));assert.ok(item.explanation.trim());}
 }
 assert.ok(correction.sections.some(section=>section.items.some(item=>item.status==='manual')),'open writing is never an automatically certified answer');
}
const imperative=proposals.corrections[0].sections[1].items[1];assert.match(imperative.answer,/regresad/);assert.match(imperative.answer,/dormid/);assert.match(imperative.answer,/vayamos/);
assert.ok(proposals.corrections[0].sections[0].items.some(item=>item.status==='discussion'),'ambiguous statement remains a discussion');
assert.match(proposals.corrections[1].sections[1].items[1].answer,/gustaba/);
console.log('Spanish 2023/2024 editorial proposals: source pages, real course links, manual writing and ambiguous statement guards OK.');
const edhc=JSON.parse(await readFile(new URL('../data/3e/edhc-annale-correction.json',import.meta.url),'utf8'));
assert.equal(edhc.schemaVersion,1);assert.equal(edhc.corrections.length,1);assert.match(edhc.notice,/Aucun corrigé-barème officiel/);
const civics=edhc.corrections[0],civicsSource=library.annales.find(entry=>entry.id===civics.sourceAnnaleId);
assert.ok(civicsSource);assert.equal(civicsSource.subject,'edhc');assert.equal(civics.status,'editorial_proposal');assert.equal(civicsSource.editorial_correction,civics.sourceAnnaleId);
assert.equal(civics.sections.length,3);assert.equal(civics.writingModel.length,5);
assert.equal(civics.sections[0].items[0].answer,'1 d ; 2 b ; 3 c ; 4 a.');
for(const section of civics.sections){for(const item of section.items){assert.deepEqual(item.sourcePages,[1]);assert.ok(civicsSource.course_links.some(course=>course.href===item.courseHref));assert.ok(['proposal','manual','discussion'].includes(item.status));}}
assert.ok(civics.sections.slice(1).flatMap(section=>section.items).every(item=>item.status==='manual'));
console.log('EDHC 2025 editorial proposal: all three exercises, existing course links, five-line model and manual writing guards OK.');
