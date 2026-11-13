// Windows-only integration: copy integrity and genuine shortcuts in isolated folders.
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, cp, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { spawnSync, execFileSync } from 'node:child_process';

if (process.platform !== 'win32') { console.log('Windows installer integration not executed: Windows required.'); process.exit(0); }
const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = await mkdtemp(path.join(process.env.BEPC_TEST_TEMP || tmpdir(), 'bepc-install-'));
const source = path.join(root, 'clé USB é & exercices');
const target = path.join(root, 'PC élève & installation');
const desktop = path.join(root, 'Bureau élève');
await mkdir(path.join(source, 'outils'), { recursive: true });
await mkdir(desktop);
await cp(path.join(project, 'scripts/windows/install.cjs'), path.join(source, 'outils/install.cjs'));
const fixture = {
 'version.json': JSON.stringify({ app: 'bepc-autonome-ci', buildId: 'test-build', distributionRevision: 'usb-1' }),
 'runtime/node.exe': 'fixture: production runtime is tested by verify-windows-package.mjs',
 'app/server.js': 'fixture application',
 'app/public/cours-é.txt': 'Exercices locaux : leçon et corrigé.',
 'Lancer BEPC.cmd': '@echo off\r\n',
 'Arreter BEPC.cmd': '@echo off\r\n',
 'Installer sur ce PC.cmd': '@echo off\r\n',
 '00 - COMMENCER ICI.html': '<html lang="fr"><title>Guide</title></html>',
};
for (const [name, content] of Object.entries(fixture)) {
 await mkdir(path.dirname(path.join(source, name)), { recursive: true });
 await writeFile(path.join(source, name), content);
}
const files = [...Object.keys(fixture), 'outils/install.cjs'];
const inventory = [];
for (const file of files) {
 const bytes = await readFile(path.join(source, file));
 inventory.push({ file, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
}
const inventoryPath = path.join(source, 'integrite.json');
const originalInventory = JSON.stringify(inventory, null, 2);
await writeFile(inventoryPath, originalInventory);
await mkdir(path.join(source, 'etat'));
await writeFile(path.join(source, 'etat/serveur.json'), '{"pid":1234}');
await writeFile(path.join(source, 'verification-paquet.json'), 'should not be copied');
function run(destination, ...args) {
 return spawnSync(process.execPath, [path.join(source, 'outils/install.cjs'), '--destination', destination, ...args], { encoding: 'utf8', windowsHide: true, timeout: 60000 });
}
const first = run(target, '--bureau', desktop);
assert.equal(first.status, 0, first.stdout + first.stderr);
assert.match(first.stdout, /INSTALLATION TERMINÉE/);
for (const file of files) assert.deepEqual(await readFile(path.join(target, file)), await readFile(path.join(source, file)));
assert.equal((await readdir(target)).includes('etat'), false);
assert.equal((await readdir(target)).includes('verification-paquet.json'), false);
const shortcuts = await readdir(desktop);
assert.equal(shortcuts.length, 3);
const shortcutJson = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', "[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false); $s=New-Object -ComObject WScript.Shell; @(Get-ChildItem -LiteralPath $env:BEPC_TEST_DESKTOP -Filter '*.lnk' | ForEach-Object { $l=$s.CreateShortcut($_.FullName); @{name=$_.Name;target=$l.TargetPath;cwd=$l.WorkingDirectory} }) | ConvertTo-Json -Compress"], { encoding:'utf8', windowsHide:true, env:{...process.env, BEPC_TEST_DESKTOP:desktop} });
for (const link of JSON.parse(shortcutJson)) {
 assert.equal(link.cwd, target);
 assert.ok(link.target.startsWith(target + path.sep));
}
const marker = await readFile(path.join(target, 'installation.json'));
const second = run(target, '--bureau', desktop);
assert.equal(second.status, 0, second.stdout + second.stderr);
assert.match(second.stdout, /déjà installée/);
assert.deepEqual(await readFile(path.join(target, 'installation.json')), marker);
assert.deepEqual(await readdir(desktop), shortcuts);

const occupied = path.join(root, 'dossier existant');
await mkdir(occupied); await writeFile(path.join(occupied, 'mon-cahier.txt'), 'à garder');
assert.notEqual(run(occupied, '--sans-raccourcis').status, 0);
assert.equal(await readFile(path.join(occupied, 'mon-cahier.txt'), 'utf8'), 'à garder');
assert.notEqual(run(path.join(source, 'sous-dossier'), '--sans-raccourcis').status, 0);
assert.notEqual(run(source, '--sans-raccourcis').status, 0);

await writeFile(path.join(target, 'app/server.js'), 'changed');
assert.notEqual(run(target, '--sans-raccourcis').status, 0);
assert.equal(await readFile(path.join(target, 'app/server.js'), 'utf8'), 'changed');
await writeFile(path.join(source, 'app/server.js'), 'damaged');
const damagedTarget = path.join(root, 'ne doit pas exister');
assert.notEqual(run(damagedTarget, '--sans-raccourcis').status, 0);
assert.equal((await readdir(root)).includes('ne doit pas exister'), false);
await writeFile(path.join(source, 'app/server.js'), fixture['app/server.js']);
await writeFile(inventoryPath, JSON.stringify([...inventory, { file:'../escape.txt', bytes:0, sha256:'0'.repeat(64) }]));
assert.notEqual(run(damagedTarget, '--sans-raccourcis').status, 0);
await writeFile(inventoryPath, originalInventory);

// Preserve another person's shortcut by choosing a different name.
const freshTarget = path.join(root, 'seconde copie');
const third = run(freshTarget, '--bureau', desktop);
assert.equal(third.status, 0, third.stdout + third.stderr);
assert.equal((await readdir(desktop)).length, 6);
assert.deepEqual(await readFile(path.join(target, 'installation.json')), marker);
console.log('Windows installer OK: accented paths, verified copy, three real shortcuts, repeat install, collisions, corrupt files and traversal preserved.');
console.log('Isolated evidence retained: ' + root);
