// Run on Windows after building a ZIP. The archive, not the source dev server,
// is used for every HTTP request. Leave it running for browser acceptance tests.
import { readFile, writeFile, mkdtemp, readdir } from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { importTS } from '../tests/helpers/load-ts.mjs';

const archive = path.resolve(process.argv[2] || '');
if (!archive.endsWith('.zip')) throw new Error('Usage : node scripts/verify-windows-package.mjs CHEMIN.zip');
const extracted = await mkdtemp(path.join(path.dirname(archive), 'verification-paquet-'));
execFileSync('tar.exe', ['-x', '-f', archive, '-C', extracted], { windowsHide: true, stdio: 'inherit' });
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
const routes = ['/', '/programme', '/pilote', '/bepc', '/diagnostic', '/progres', '/annales', '/dictionnaire', '/sante'];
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
const annales = await (await get('/annales')).text();
const pdfLinks = [...annales.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>Ouvrir le sujet PDF/g)].map(match => match[1].replaceAll('&amp;', '&'));
if (!pdfLinks.length) throw new Error('Aucun lien PDF trouvé dans les annales');
const localPdfs = pdfLinks.filter(href => new URL(href, origin).origin === origin);
for (const href of localPdfs) {
  const pdfResponse = await get(href);
  const pdfBytes = new Uint8Array(await pdfResponse.arrayBuffer());
  if (new TextDecoder().decode(pdfBytes.slice(0, 5)) !== '%PDF-') throw new Error('Le sujet local n’est pas un PDF');
}

console.log(invoke('stop').trim());
await new Promise(resolve => setTimeout(resolve, 1000));
let stopped = false;
try { await fetch(origin, { signal: AbortSignal.timeout(1800) }); } catch { stopped = true; }
if (!stopped) throw new Error('Le serveur reste actif après l’arrêt');
console.log(invoke('stop').trim());
console.log(invoke('start').trim());
await get('/');
const report = { archive, extracted, buildId: packageMetadata.buildId, inventoryVerified: inventory.length, pages: routes.length, subjects: effectiveCurriculum.length, units: effectiveCurriculum.reduce((sum, subject) => sum + subject.units.length, 0), staticScript: js[1], localPdfsTested: localPdfs.length, externalPdfsNotFetched: pdfLinks.length - localPdfs.length, doubleLaunch: 'passed', stop: 'passed', secondStop: 'passed', restart: 'passed', onlyLoopbackRequests: true, serverLeftRunning: origin, completedAt: new Date().toISOString() };
await writeFile(path.join(extracted, 'verification-paquet.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
