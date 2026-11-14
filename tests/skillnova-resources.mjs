import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir, mkdtemp, cp } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { verifySkillNova } from '../scripts/prepare-skillnova.mjs';
import { importTS } from './helpers/load-ts.mjs';

const { effectiveCurriculum } = await importTS('../../lib/curriculum-3e.ts');
const mapping = JSON.parse(await readFile('data/3e/skillnova-links.json','utf8'));
assert.equal(Object.keys(mapping).length,33);
for (const item of Object.values(mapping)) {
 assert.ok(['directe','partielle','complement'].includes(item.relation));
 for (const link of item.lessons) assert.ok(effectiveCurriculum.find(s=>s.id===link.subject)?.units.some(u=>u.id===link.unit),'Course link exists: '+link.unit);
}
const testRoot = await mkdtemp(path.join(tmpdir(),'skillnova-verify-'));
await mkdir(path.join(testRoot,'documents/3e'),{recursive:true});
const pdf = Buffer.from('%PDF-1.4\nfixture');
const item = {id:'test-1',file:'documents/3e/test-1.pdf',downloadUrl:'https://firebasestorage.googleapis.com/v0/b/skillnova-68f3e.firebasestorage.app/o/exercices%2Ftest.pdf',bytes:pdf.length,sha256:createHash('sha256').update(pdf).digest('hex'),subject:'mathematiques',level:'3ème',kind:'exercice'};
const manifest = {schemaVersion:1,complete:true,privateUseOnly:true,expectedDocuments:1,items:[item]};
async function write(m) {
 await writeFile(path.join(testRoot,'manifest.json'),JSON.stringify(m));
 await writeFile(path.join(testRoot,'manifest.js'),'window.BEPC_SKILLNOVA = '+JSON.stringify({...m,items:m.items.map(({downloadUrl,...i})=>i)}).replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029')+';\n');
}
await writeFile(path.join(testRoot,item.file),pdf);await writeFile(path.join(testRoot,'index.html'),'<title>fixture</title>');await write(manifest);
assert.equal((await verifySkillNova(testRoot)).documents,1);
await write({...manifest,items:[{...item,file:'../escape.pdf'}]});await assert.rejects(verifySkillNova(testRoot),/invalide/);
await write({...manifest,complete:false});await assert.rejects(verifySkillNova(testRoot),/incomplète/);
await write({...manifest,items:[{...item,downloadUrl:'https://example.com/other.pdf'}]});await assert.rejects(verifySkillNova(testRoot),/non autorisé/);
await write(manifest);await writeFile(path.join(testRoot,item.file),'damaged');await assert.rejects(verifySkillNova(testRoot),/altéré/);
assert.equal(await readFile(path.join(testRoot,item.file),'utf8'),'damaged','No repair or replacement during verification');
console.log('Skill Nova safeguards OK: original thematic links, traversal, incomplete catalogue, foreign host and corrupted file preservation.');
try {
 const result=await verifySkillNova();
 assert.equal(result.documents,235);assert.equal(result.manifest.items.filter(x=>x.level==='3ème').length,33);
 assert.equal(result.manifest.items.filter(x=>x.kind==='exercice').length,227);
 console.log('Actual Skill Nova PDFs verified locally without network: '+result.documents+' files, '+result.bytes+' bytes.');
} catch(error) {
 if(error.code==='ENOENT'&&process.env.BEPC_REQUIRE_OFFLINE!=='1')console.log('Actual Skill Nova PDF integration not executed: run npm run prepare:skillnova.');
 else throw error;
}
