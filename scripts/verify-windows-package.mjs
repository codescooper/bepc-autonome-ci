// Run on Windows after building a ZIP. The archive, not the source dev server,
// is used for every HTTP request. Leave it running for browser acceptance tests.
import { readFile, writeFile, mkdtemp, readdir, realpath } from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { importTS } from '../tests/helpers/load-ts.mjs';

const archive = path.resolve(process.argv[2] || '');
if (!archive.endsWith('.zip')) throw new Error('Usage : node scripts/verify-windows-package.mjs CHEMIN.zip');
const extractionRoot = await mkdtemp(path.join(path.dirname(archive), 'verification-paquet-'));
execFileSync('tar.exe', ['-x', '-f', archive, '-C', extractionRoot], { windowsHide: true, stdio: 'inherit' });
const archiveRoot = await readdir(extractionRoot);
// Resolve workspace junctions before launching Windows executables (MAX_PATH).
const extracted = await realpath(archiveRoot.length === 1 && archiveRoot[0] === 'BEPC Autonome' ? path.join(extractionRoot, archiveRoot[0]) : extractionRoot);
const inventory = JSON.parse(await readFile(path.join(extracted, 'integrite.json'), 'utf8'));
for (const entry of inventory) {
  if (entry.file.split('/').some(piece => piece === '..' || piece.startsWith('.env') || ['.git', 'test-results', 'playwright-report'].includes(piece))) throw new Error('Fichier interdit : ' + entry.file);
  if (entry.file.startsWith('/') || path.isAbsolute(entry.file)) throw new Error('Chemin non relatif dans l’inventaire');
  const bytes = await readFile(path.join(extracted, entry.file));
  if (bytes.length !== entry.bytes || createHash('sha256').update(bytes).digest('hex') !== entry.sha256) throw new Error('Fichier corrompu : ' + entry.file);
}
const rootFiles = await readdir(extracted);
if (rootFiles.some(file => ['AGENTS.md', 'CLAUDE.md', 'tatus --short', '.git'].includes(file))) throw new Error('Le paquet contient des fichiers du poste de développement');
const runtime = path.join(extracted, 'runtime', 'node.exe');
const launcher = path.join(extracted, 'outils', 'launcher.cjs');
const invoke = action => execFileSync(runtime, [launcher, action, '--sans-navigateur'], { windowsHide: true, encoding: 'utf8', timeout: 120000 });
const origin = 'http://127.0.0.1:3000';
async function get(route) {
  const url = new URL(route, origin);
  if (url.origin !== origin) throw new Error('Requête externe refusée dans la vérification hors ligne : ' + url.origin);
  const response = await fetch(url, { signal: AbortSignal.timeout(30000), cache: 'no-store' });
  if (response.status !== 200) throw new Error(route + ' : HTTP ' + response.status);
  return response;
}
console.log(invoke('start').trim());
const packageMetadata = JSON.parse(await readFile(path.join(extracted, 'version.json'), 'utf8'));
const servedMetadata = await (await get('/bepc-package.json')).json();
if (servedMetadata.buildId !== packageMetadata.buildId) throw new Error('Un autre serveur répond');
const stateBefore = JSON.parse(await readFile(path.join(extracted, 'etat', 'serveur.json'), 'utf8'));
console.log(invoke('start').trim());
const stateAfter = JSON.parse(await readFile(path.join(extracted, 'etat', 'serveur.json'), 'utf8'));
if (stateBefore.pid !== stateAfter.pid || stateBefore.token !== stateAfter.token) throw new Error('Un double lancement a changé le serveur');

const { effectiveCurriculum } = await importTS('../../lib/curriculum-3e.ts');
const routes = ['/', '/programme', '/pilote', '/bepc', '/diagnostic', '/progres', '/annales', '/dictionnaire', '/sante', '/bien-demarrer', '/espagnol/entrainement', '/annales/corrections/ci-bepc-2023-espagnol-zone1', '/annales/corrections/ci-bepc-2024-espagnol-zone2', '/annales/corrections/ci-bepc-2025-edhc-zone1'];
if(packageMetadata.skillNova)routes.push('/ressources-skillnova/index.html');
for (const subject of effectiveCurriculum) {
  routes.push('/programme/' + subject.id);
  for (const unit of subject.units) routes.push('/programme/' + subject.id + '/' + unit.id);
}
for (const route of routes) {
  const html = await (await get(route)).text();
  if (!html.includes('BEPC') || html.includes('NEXT_HTTP_ERROR_FALLBACK;404')) throw new Error('Page inattendue : ' + route);
}
const home = await (await get('/')).text();
const js = home.match(/src="([^" ]*\/_next\/static\/[^" ]+\.js)"/);
if (!js) throw new Error('Aucun script navigateur trouvé dans l’accueil');
await get(js[1].replaceAll('&amp;', '&'));
const offlineManifest=await (await get('/annales/manifest.json')).json();
if(offlineManifest.schemaVersion!==1||!Array.isArray(offlineManifest.items)||offlineManifest.items.length<10)throw Error('Documents hors ligne manquants.');
const localPdfs=offlineManifest.items.map(item=>item.file);
for(const item of offlineManifest.items){
 const pdfResponse=await get(item.file);
 if(!pdfResponse.headers.get('content-type')?.includes('application/pdf'))throw Error('Type PDF incorrect');
 const bytes=Buffer.from(await pdfResponse.arrayBuffer());
 if(bytes.subarray(0,5).toString()!=='%PDF-'||createHash('sha256').update(bytes).digest('hex')!==item.sha256)throw Error('PDF local différent du document vérifié : '+item.id);
}

let skillNovaPdfsTested=0;
if(packageMetadata.skillNova){
 const resources=await(await get('/ressources-skillnova/manifest.json')).json();
 if(resources.schemaVersion!==1||resources.complete!==true||resources.items?.length!==packageMetadata.skillNova.documents)throw Error('Bibliothèque Skill Nova absente ou incomplète dans le ZIP.');
 await get('/ressources-skillnova/manifest.js');
 for(const item of resources.items){
  if(!/^documents\/[a-z0-9-]+\/[a-zA-Z0-9_-]+\.pdf$/.test(item.file))throw Error('Chemin de ressource invalide.');
  const bytes=Buffer.from(await(await get('/ressources-skillnova/'+item.file)).arrayBuffer());
  if(bytes.subarray(0,5).toString()!=='%PDF-'||bytes.length!==item.bytes||createHash('sha256').update(bytes).digest('hex')!==item.sha256)throw Error('PDF Skill Nova incorrect : '+item.id);
  skillNovaPdfsTested++;
 }
}

console.log(invoke('stop').trim());
await new Promise(resolve => setTimeout(resolve, 1000));
let stopped = false;
try { await fetch(origin, { signal: AbortSignal.timeout(1800) }); } catch { stopped = true; }
if (!stopped) throw new Error('Le serveur reste actif après l’arrêt');
console.log(invoke('stop').trim());
console.log(invoke('start').trim());
await get('/');
const report = { archive, extracted, buildId: packageMetadata.buildId, inventoryVerified: inventory.length, pages: routes.length, subjects: effectiveCurriculum.length, units: effectiveCurriculum.reduce((sum, subject) => sum + subject.units.length, 0), staticScript: js[1], localPdfsTested: localPdfs.length, skillNovaPdfsTested, externalPdfsNotFetched: 0, doubleLaunch: 'passed', stop: 'passed', secondStop: 'passed', restart: 'passed', onlyLoopbackRequests: true, serverLeftRunning: origin, completedAt: new Date().toISOString() };
await writeFile(path.join(extracted, 'verification-paquet.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
