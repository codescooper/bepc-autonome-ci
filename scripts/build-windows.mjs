import { cp, mkdir, readFile, writeFile, access, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { verifyOfflineAnnales } from './prepare-offline-annales.mjs';
import { verifySkillNova, skillNovaDirectory } from './prepare-skillnova.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const usb = args.includes('--usb');
const outputIndex = args.indexOf('--output');
const outputRoot = path.resolve(outputIndex >= 0 ? args[outputIndex + 1] : path.join(project, 'dist'));
const standalone = path.join(project, '.next', 'standalone');
const skip = new Set(['.git', '.env', 'test-results', 'playwright-report']);
const annalesDirectory = path.join(project, 'public', 'annales');

if (process.platform !== 'win32') throw new Error('Construire le paquet sur Windows pour inclure le runtime et les modules Windows.');
// All indexed papers and corrections must already be present and verified locally.
// Downloading is an explicit preparation step, never a side effect of packaging.
const offlineAnnales = await verifyOfflineAnnales();
const allowedAnnales = new Set(['manifest.json', ...offlineAnnales.manifest.items.map(item => path.basename(item.file))]);
const hasSkillNova = await access(path.join(skillNovaDirectory, 'manifest.json')).then(()=>true,()=>false);
const offlineSkillNova = (args.includes('--with-skillnova') || hasSkillNova) ? await verifySkillNova() : null;
const allowedSkillNova = new Set(['index.html', ...(offlineSkillNova ? ['manifest.json','manifest.js',...offlineSkillNova.manifest.items.map(item=>item.file)] : [])]);
const skillNovaDirectories = new Set();
for (const name of allowedSkillNova) { const parts=name.split('/'); for(let i=1;i<parts.length;i++)skillNovaDirectories.add(parts.slice(0,i).join('/')); }
await access(path.join(standalone, 'server.js')).catch(() => { throw new Error('Lance npm run check avec output: standalone avant de creer le paquet.'); });
const manifest = JSON.parse(await readFile(path.join(project, 'package.json'), 'utf8'));
const buildId = (await readFile(path.join(project, '.next', 'BUILD_ID'), 'utf8')).trim();
const date = new Date().toISOString().replace(/[:.]/g, '-');
const folderName = `BEPC-Autonome-Windows-${process.arch}-${date}`;
const delivery = path.join(outputRoot, folderName);
const destination = usb ? path.join(delivery, 'BEPC Autonome') : delivery;
await mkdir(outputRoot, { recursive: true });
// Never reuse, erase or overwrite a user's existing package.
if (usb) await mkdir(delivery);
await mkdir(destination);
const filter = source => {
  const annaleRelative = path.relative(annalesDirectory, source);
  if (annaleRelative && !annaleRelative.startsWith('..') && !path.isAbsolute(annaleRelative) && !allowedAnnales.has(annaleRelative)) return false;
  const resourceRelative = path.relative(skillNovaDirectory, source).split(path.sep).join('/');
  if (resourceRelative && !resourceRelative.startsWith('..') && !path.isAbsolute(resourceRelative) && !allowedSkillNova.has(resourceRelative) && !skillNovaDirectories.has(resourceRelative)) return false;
  const name = path.basename(source);
  const relative = path.relative(standalone, source).split(path.sep).join('/');
  return !skip.has(name) && relative !== '.next/cache' && !name.startsWith('.env.') && !name.endsWith('.log');
};
await cp(standalone, path.join(destination, 'app'), { recursive: true, dereference: true, filter });
await cp(path.join(project, 'public'), path.join(destination, 'app', 'public'), { recursive: true, filter });
await cp(path.join(project, '.next', 'static'), path.join(destination, 'app', '.next', 'static'), { recursive: true });
await mkdir(path.join(destination, 'runtime'));
await cp(process.execPath, path.join(destination, 'runtime', 'node.exe'));
await mkdir(path.join(destination, 'outils'));
for (const name of ['launcher.cjs', 'run-server.cjs', 'install.cjs']) await cp(path.join(project, 'scripts', 'windows', name), path.join(destination, 'outils', name));
for (const name of ['Lancer BEPC.cmd', 'Arreter BEPC.cmd', 'Installer sur ce PC.cmd', '00 - COMMENCER ICI.html', 'AIDE RAPIDE.txt']) await cp(path.join(project, 'scripts', 'windows', name), path.join(destination, name));
const metadata = { app: 'bepc-autonome-ci', version: manifest.version, buildId, distributionRevision: offlineSkillNova ? 'usb-2-skillnova' : 'usb-1', node: process.version, arch: process.arch, packagedAt: new Date().toISOString(), offlineAnnales: { documents: offlineAnnales.documents, bytes: offlineAnnales.bytes, preparedAt: offlineAnnales.manifest.preparedAt }, ...(offlineSkillNova ? { skillNova:{documents:offlineSkillNova.documents,bytes:offlineSkillNova.bytes,preparedAt:offlineSkillNova.manifest.preparedAt} } : {}) };
await writeFile(path.join(destination, 'version.json'), JSON.stringify(metadata, null, 2));
await writeFile(path.join(destination, 'app', 'public', 'bepc-package.json'), JSON.stringify(metadata));
await cp(path.join(project, 'docs', 'installation-windows.md'), path.join(destination, 'LISEZ-MOI.md'));
await cp(path.join(project, 'scripts', 'windows', '00 - COMMENCER ICI.html'), path.join(destination, 'app', 'public', 'guide-installation.html'));
await mkdir(path.join(destination, 'documentation'));
for(const name of ['annales-hors-ligne.md','annales.md','entrainement-espagnol.md','spanish-sources.md','maths-study-sources.md','physics-sources.md','french-sources.md','english-study-sources.md','svt-sources.md','hg-sources.md','edhc-sources.md','skillnova-hors-ligne.md']) await cp(path.join(project,'docs',name),path.join(destination,'documentation',name));
await mkdir(path.join(destination, 'licences'));
const licenseIndex = args.indexOf('--node-license');
const nodeLicense = licenseIndex >= 0
  ? await readFile(path.resolve(args[licenseIndex + 1]), 'utf8')
  : await fetch(`https://raw.githubusercontent.com/nodejs/node/${process.version}/LICENSE`, { signal: AbortSignal.timeout(30000) }).then(async response => {
      if (!response.ok) throw new Error('Licence Node indisponible. Utilise --node-license CHEMIN pour une copie officielle locale.');
      return response.text();
    });
if (!nodeLicense.includes('Node.js') || nodeLicense.length < 1000) throw new Error('Le fichier de licence Node est incomplet.');
await writeFile(path.join(destination, 'licences', 'Node-LICENSE.txt'), nodeLicense);
await cp(path.join(project, 'node_modules', 'next', 'license.md'), path.join(destination, 'licences', 'Next-LICENSE.txt')).catch(async () => {
  await cp(path.join(project, 'node_modules', 'next', 'LICENSE.md'), path.join(destination, 'licences', 'Next-LICENSE.txt'));
});
for (const [name, relative] of [['React', 'react'], ['ReactDOM', 'react-dom'], ['Transformers-js', '@huggingface/transformers']]) {
  await cp(path.join(project, 'node_modules', relative, 'LICENSE'), path.join(destination, 'licences', name + '-LICENSE.txt'));
  for (const notice of ['NOTICE', 'NOTICE.txt', 'NOTICE.md']) {
    const noticePath = path.join(project, 'node_modules', relative, notice);
    try { await access(noticePath); } catch { continue; }
    await cp(noticePath, path.join(destination, 'licences', name + '-' + notice));
  }
}
// Inventory gives the recipient a version and reproducible integrity check.
const inventory = [];
async function inventoryFolder(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await inventoryFolder(full);
    else {
      const bytes = await readFile(full);
      inventory.push({ file: path.relative(destination, full).split(path.sep).join('/'), bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
    }
  }
}
await inventoryFolder(destination);
await writeFile(path.join(destination, 'integrite.json'), JSON.stringify(inventory, null, 2));
const archive = usb ? path.join(delivery, 'BEPC-USB.zip') : destination + '.zip';
// Windows' built-in bsdtar keeps hidden .next files and supports long paths.
// Older Compress-Archive omits hidden files; .NET4 ZipFile fails beyond 260 chars.
execFileSync('tar.exe', ['-a', '-c', '-f', archive, '-C', usb ? delivery : destination, usb ? 'BEPC Autonome' : '.'], { windowsHide: true, stdio: 'inherit' });
const archiveBytes = await readFile(archive);
const sha256 = createHash('sha256').update(archiveBytes).digest('hex');
await writeFile(archive + '.sha256', sha256 + '  ' + path.basename(archive) + '\n');
if (usb) await cp(path.join(destination, '00 - COMMENCER ICI.html'), path.join(delivery, 'COMMENCER-ICI.html'));
console.log(JSON.stringify({ directory: destination, archive, bytes: (await stat(archive)).size, sha256, files: inventory.length, ...metadata }, null, 2));
