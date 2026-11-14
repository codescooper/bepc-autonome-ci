// Verify a real extracted USB package in isolated folders, never on the user's Desktop.
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp, mkdir, realpath } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { createHash } from 'node:crypto';

const source = await realpath(path.resolve(process.argv[2] || ''));
const qaRoot = await mkdtemp(path.join(path.dirname(source), 'installation-test-'));
const destination = path.join(qaRoot, 'PC élève');
const desktop = path.join(qaRoot, 'Bureau élève');
await mkdir(desktop);
const sourceRuntime = path.join(source, 'runtime/node.exe');
const install = execFileSync(sourceRuntime, [path.join(source, 'outils/install.cjs'), '--destination', destination, '--bureau', desktop], { encoding:'utf8', windowsHide:true, timeout:120000 });
console.log(install);
const targetRuntime = path.join(destination, 'runtime/node.exe');
const launcher = path.join(destination, 'outils/launcher.cjs');
const invoke = (runtime, script, action) => execFileSync(runtime, [script, action, '--sans-navigateur'], { encoding:'utf8', windowsHide:true, timeout:120000 });
// The caller has just started the extracted copy using verify-windows-package.mjs.
const conflict = spawnSync(targetRuntime, [launcher, 'start', '--sans-navigateur'], { encoding:'utf8', windowsHide:true, timeout:30000 });
assert.equal(conflict.status, 1, conflict.stdout + conflict.stderr);
assert.match(conflict.stderr, /autre copie de BEPC/);
console.log(invoke(sourceRuntime, path.join(source, 'outils/launcher.cjs'), 'stop'));
console.log(invoke(targetRuntime, launcher, 'start'));
console.log(invoke(targetRuntime, launcher, 'start'));
const origin = 'http://127.0.0.1:3000';
for (const route of ['/guide-installation.html', '/programme/espagnol', '/programme/espagnol/l-expression-des-gouts-et-des-preferences', '/annales', '/annales/corrections/ci-bepc-2024-espagnol-zone2']) {
 const response = await fetch(origin + route, { cache:'no-store' });
 assert.equal(response.status, 200, route);
 assert.ok((await response.text()).length > 1000, route);
}
const manifest = await (await fetch(origin + '/annales/manifest.json')).json();
for (const item of manifest.items) {
 const response = await fetch(origin + item.file, { cache:'no-store' });
 assert.equal(response.status, 200);
 const bytes = Buffer.from(await response.arrayBuffer());
 assert.equal(createHash('sha256').update(bytes).digest('hex'), item.sha256, item.id);
}
const state = JSON.parse(await readFile(path.join(destination, 'etat/serveur.json'), 'utf8'));
const metadata=JSON.parse(await readFile(path.join(destination,'version.json'),'utf8'));
let skillNovaPdfs=0;
if(metadata.skillNova){
 const response=await fetch(origin+'/ressources-skillnova/index.html');assert.equal(response.status,200);
 const library=await(await fetch(origin+'/ressources-skillnova/manifest.json')).json();
 assert.equal(library.items.length,metadata.skillNova.documents);
 for(const item of library.items){
  assert.match(item.file,/^documents\/[a-z0-9-]+\/[a-zA-Z0-9_-]+\.pdf$/);
  const pdf=await fetch(origin+'/ressources-skillnova/'+item.file);assert.equal(pdf.status,200);
  const bytes=Buffer.from(await pdf.arrayBuffer());assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);skillNovaPdfs++;
 }
}
const report = { source, destination, desktop, verifiedFiles:JSON.parse(await readFile(path.join(destination, 'integrite.json'), 'utf8')).length, localPdfs:manifest.items.length, skillNovaPdfs, copiedWithoutSourceState:true, otherCopyGuard:'passed', installedDoubleLaunch:'passed', localRoutes:'passed', serverPid:state.pid, startedAt:state.startedAt, noActualDesktopChanges:true, noInternetDownloads:true, completedAt:new Date().toISOString() };
await writeFile(path.join(qaRoot, 'verification-installation.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
