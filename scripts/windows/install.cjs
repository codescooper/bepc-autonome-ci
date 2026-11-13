/* Installs a verified private package for the current Windows user. No download. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const source = path.resolve(__dirname, '..');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const fail = message => { throw new Error(message); };
const inside = (parent, child) => {
  const relative = path.relative(parent.toLowerCase(), child.toLowerCase());
  return relative === '' || (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative));
};

function argumentsForInstall() {
  const result = {};
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const name = args[i];
    if (name === '--sans-raccourcis') result.noShortcuts = true;
    else if (name === '--destination' || name === '--bureau') {
      if (!args[i + 1] || args[i + 1].startsWith('--')) fail('Chemin manquant après ' + name + '.');
      result[name === '--destination' ? 'destination' : 'desktop'] = path.resolve(args[++i]);
    } else fail('Option inconnue : ' + name + '.');
  }
  if (result.noShortcuts && result.desktop) fail('Choisis --sans-raccourcis ou --bureau, pas les deux.');
  return result;
}

// Resolve aliases through the closest existing ancestor, including Windows junctions.
function resolvedLocation(location) {
  let ancestor = path.resolve(location);
  const missing = [];
  while (!fs.existsSync(ancestor)) {
    const parent = path.dirname(ancestor);
    if (parent === ancestor) fail('Le disque de destination est inaccessible.');
    missing.unshift(path.basename(ancestor));
    ancestor = parent;
  }
  return path.join(fs.realpathSync(ancestor), ...missing);
}

function readInventory(root) {
  const bytes = fs.readFileSync(path.join(root, 'integrite.json'));
  let entries;
  try { entries = JSON.parse(bytes.toString('utf8')); } catch { fail('Le fichier integrite.json est illisible. Recopie le paquet complet.'); }
  if (!Array.isArray(entries) || entries.length === 0 || entries.length > 30000) fail('Inventaire du paquet invalide.');
  const files = new Set();
  for (const entry of entries) {
    if (!entry || typeof entry.file !== 'string' || /[\\\x00-\x1f:*?"<>|]/.test(entry.file)
      || entry.file.startsWith('/') || entry.file.split('/').some(part => !part || part === '.' || part === '..' || /[ .]$/.test(part)
        || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(part))
      || !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 || !/^[a-f0-9]{64}$/.test(entry.sha256 || '')) fail('Chemin ou empreinte invalide dans integrite.json.');
    const key = entry.file.toLowerCase();
    if (files.has(key)) fail('Fichier en double dans integrite.json : ' + entry.file);
    if (['integrite.json', 'installation.json'].includes(key) || key.startsWith('etat/') || key.startsWith('verification-paquet')) fail('Fichier temporaire interdit dans le paquet : ' + entry.file);
    files.add(key);
  }
  for (const file of ['version.json', 'runtime/node.exe', 'app/server.js', 'outils/install.cjs', 'Lancer BEPC.cmd', 'Arreter BEPC.cmd', 'Installer sur ce PC.cmd', '00 - COMMENCER ICI.html']) {
    if (!files.has(file.toLowerCase())) fail('Le paquet est incomplet : ' + file + ' manque. Recopie le dossier entier.');
  }
  return { bytes, entries, hash: sha256(bytes) };
}

function verifyFiles(root, inventory) {
  const actualRoot = fs.realpathSync(root);
  for (const entry of inventory.entries) {
    const file = path.join(root, entry.file);
    if (!fs.existsSync(file)) fail('Fichier manquant : ' + entry.file + '. Recopie le paquet complet.');
    if (!inside(actualRoot, fs.realpathSync(file)) || !fs.lstatSync(file).isFile()) fail('Lien ou fichier inattendu : ' + entry.file + '.');
    const bytes = fs.readFileSync(file);
    if (bytes.length !== entry.bytes || sha256(bytes) !== entry.sha256) fail('Fichier abîmé : ' + entry.file + '. Recopie le paquet complet depuis la clé.');
  }
}

function verifyExisting(destination, metadata, inventory) {
  let marker;
  try { marker = JSON.parse(fs.readFileSync(path.join(destination, 'installation.json'), 'utf8')); }
  catch { fail('Ce dossier existe déjà et ne contient pas une installation vérifiée. Rien n’a été remplacé. Choisis un autre dossier ou demande de l’aide : ' + destination); }
  if (marker.schemaVersion !== 1 || marker.app !== metadata.app || marker.buildId !== metadata.buildId
    || marker.distributionRevision !== metadata.distributionRevision || marker.inventorySha256 !== inventory.hash
    || typeof marker.installedAt !== 'string' || !Number.isFinite(Date.parse(marker.installedAt))
    || typeof marker.destination !== 'string' || resolvedLocation(marker.destination).toLowerCase() !== resolvedLocation(destination).toLowerCase()) {
    fail('Une autre installation occupe déjà ce dossier. Rien n’a été remplacé : ' + destination);
  }
  if (sha256(fs.readFileSync(path.join(destination, 'integrite.json'))) !== inventory.hash) fail('L’inventaire de la copie installée a changé. Aucun fichier n’a été remplacé.');
  verifyFiles(destination, inventory);
}

function checkFreeSpace(destination, inventory) {
  let ancestor = path.dirname(destination);
  while (!fs.existsSync(ancestor)) ancestor = path.dirname(ancestor);
  if (typeof fs.statfsSync !== 'function') return;
  const required = inventory.entries.reduce((total, entry) => total + BigInt(entry.bytes), BigInt(inventory.bytes.length) + 8n * 1024n * 1024n);
  let available;
  try { const info = fs.statfsSync(ancestor, { bigint: true }); available = info.bavail * info.bsize; }
  catch { return; } // The copy still reports disk-full errors on file systems without statfs.
  if (available < required) fail('Il manque de la place sur ce disque. Prévois au moins ' + Math.ceil(Number(required) / 1048576) + ' Mo libres, puis recommence.');
}

function desktopShortcuts(destination, explicitDesktop) {
  const script = `
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
$root = [System.IO.Path]::GetFullPath($env:BEPC_INSTALL_ROOT)
$desktop = $env:BEPC_INSTALL_DESKTOP
if ([string]::IsNullOrEmpty($desktop)) { $desktop = [Environment]::GetFolderPath('Desktop') }
if ([string]::IsNullOrEmpty($desktop)) { throw 'Bureau introuvable.' }
[void][System.IO.Directory]::CreateDirectory($desktop)
$shell = New-Object -ComObject WScript.Shell
$specifications = @(
  @{ Name = 'BEPC Autonome'; File = 'Lancer BEPC.cmd'; Description = 'Ouvrir les cours et exercices sans Internet' },
  @{ Name = 'Guide BEPC Autonome'; File = '00 - COMMENCER ICI.html'; Description = 'Installation, cours, annales et sauvegardes pas à pas' },
  @{ Name = 'Arreter BEPC Autonome'; File = 'Arreter BEPC.cmd'; Description = 'Arrêter le programme en conservant les progrès' }
)
$results = @()
foreach ($specification in $specifications) {
  $target = Join-Path $root $specification.File
  $selected = $null
  for ($i = 1; $i -le 1000; $i++) {
    $suffix = if ($i -eq 1) { '' } else { ' (' + $i + ')' }
    $candidate = Join-Path $desktop ($specification.Name + $suffix + '.lnk')
    if (-not (Test-Path -LiteralPath $candidate)) { $selected = $candidate; break }
    try {
      $old = $shell.CreateShortcut($candidate)
      if ($old.TargetPath -and [System.IO.Path]::GetFullPath($old.TargetPath).Equals($target, [StringComparison]::OrdinalIgnoreCase)) {
        $selected = $candidate; break
      }
    } catch { }
  }
  if (-not $selected) { throw 'Impossible de choisir un nom de raccourci libre.' }
  $shortcut = $shell.CreateShortcut($selected)
  $shortcut.TargetPath = $target
  $shortcut.WorkingDirectory = $root
  $shortcut.Description = $specification.Description
  $shortcut.WindowStyle = 1
  $shortcut.Save()
  $results += @{ path = $selected; target = $target }
}
ConvertTo-Json -InputObject @($results) -Compress
`;
  const output = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(script, 'utf16le').toString('base64')], {
    env: { ...process.env, BEPC_INSTALL_ROOT: destination, BEPC_INSTALL_DESKTOP: explicitDesktop || '' },
    windowsHide: true, encoding: 'utf8', timeout: 30000,
  });
  return JSON.parse(output.replace(/^\uFEFF/, '').trim());
}

function install() {
  if (process.platform !== 'win32') fail('Cet installateur est prévu pour Windows.');
  const options = argumentsForInstall();
  console.log('1/3 · Vérification des fichiers de la clé…');
  const inventory = readInventory(source);
  verifyFiles(source, inventory);
  const metadata = JSON.parse(fs.readFileSync(path.join(source, 'version.json'), 'utf8'));
  if (metadata.app !== 'bepc-autonome-ci' || typeof metadata.buildId !== 'string' || !/^[a-z0-9_-]{1,120}$/i.test(metadata.buildId)
    || typeof metadata.distributionRevision !== 'string' || !/^[a-z0-9_-]{1,40}$/i.test(metadata.distributionRevision)) fail('La version de ce paquet est inconnue. Demande une copie complète récente.');
  const localData = process.env.LOCALAPPDATA;
  if (!options.destination && !localData) fail('Le dossier personnel Windows est introuvable. Demande de l’aide pour choisir un dossier.');
  const destination = options.destination || path.join(localData, 'BEPC Autonome', 'versions', metadata.buildId + '-' + metadata.distributionRevision + '-' + inventory.hash.slice(0, 12));
  const realSource = fs.realpathSync(source);
  if (inside(realSource, resolvedLocation(destination))) fail('Choisis un dossier de destination en dehors du dossier de la clé. Aucun fichier n’a été copié.');
  if (options.desktop && inside(realSource, resolvedLocation(options.desktop))) fail('Le dossier des raccourcis doit être en dehors du paquet source.');
  if (options.desktop && inside(resolvedLocation(destination), resolvedLocation(options.desktop))) fail('Le Bureau doit être en dehors du dossier installé.');

  console.log('2/3 · Copie du programme sur ce PC…');
  let reused = false;
  if (fs.existsSync(destination)) {
    verifyExisting(destination, metadata, inventory);
    reused = true;
    console.log('Cette version est déjà installée et vérifiée.');
  } else {
    checkFreeSpace(destination, inventory);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    // The leaf must be new. A concurrent install is never allowed to overwrite it.
    fs.mkdirSync(destination);
    try {
      for (const entry of inventory.entries) {
        const target = path.join(destination, entry.file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.copyFileSync(path.join(source, entry.file), target, fs.constants.COPYFILE_EXCL);
      }
      fs.writeFileSync(path.join(destination, 'integrite.json'), inventory.bytes, { flag: 'wx' });
      verifyFiles(destination, inventory);
      fs.writeFileSync(path.join(destination, 'installation.json'), JSON.stringify({
        schemaVersion: 1, app: metadata.app, buildId: metadata.buildId, distributionRevision: metadata.distributionRevision,
        inventorySha256: inventory.hash, destination: resolvedLocation(destination), installedAt: new Date().toISOString(),
      }, null, 2), { flag: 'wx' });
    } catch (error) {
      const reason = error.code === 'ENOSPC' ? 'Le disque est plein.' : error.code === 'EACCES' || error.code === 'EPERM' ? 'Windows ne permet pas d’écrire dans ce dossier.' : error.message;
      fail(reason + '\nLa copie incomplète a été conservée, sans suppression : ' + destination + '\nChoisis un autre dossier vide ou demande de l’aide.');
    }
  }

  console.log('3/3 · Préparation des accès…');
  let shortcuts = [];
  let shortcutsFailed = false;
  if (!options.noShortcuts) {
    try { shortcuts = desktopShortcuts(destination, options.desktop); }
    catch { shortcutsFailed = true; console.log('Le programme est copié, mais les raccourcis n’ont pas pu être créés. Ouvre son dossier indiqué ci-dessous.'); }
  }
  console.log(shortcutsFailed ? '\nCOPIE TERMINÉE · Les accès sur le Bureau restent à créer.' : '\nINSTALLATION TERMINÉE · Tu peux retirer la clé USB après avoir fermé ses fichiers.');
  console.log('Dossier installé : ' + destination);
  if (shortcuts.length) {
    console.log('Sur le Bureau, double-clique sur : ' + path.basename(shortcuts[0].path, '.lnk'));
    console.log('Pour retrouver le guide : ' + path.basename(shortcuts[1].path, '.lnk'));
    console.log('À la fin de la séance : ' + path.basename(shortcuts[2].path, '.lnk'));
  } else console.log('Pour commencer, ouvre ce dossier puis double-clique sur « Lancer BEPC.cmd ».');
  console.log('Cours, annales installées et corrigés sont utilisables sans Internet.');
  console.log('Tes progrès restent dans ton navigateur habituel. Utilise « Sauvegarder » chaque semaine.');
  if (shortcutsFailed) { console.log('Conserve ce chemin et demande de l’aide, ou relance cet installateur pour réessayer les raccourcis.'); process.exitCode = 1; }
  if (process.argv.includes('--destination') || process.argv.includes('--bureau')) console.log('BEPC_INSTALL_RESULT=' + JSON.stringify({ destination, reused, shortcuts }));
}

try { install(); } catch (error) {
  console.error('\nInstallation interrompue : ' + error.message);
  console.error('Aucune installation existante n’a été effacée. Garde le dossier complet et demande de l’aide si nécessaire.');
  process.exitCode = 1;
}
