/* Local Windows launcher. No npm, installation or administrator access required. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawn, execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const stateDir = path.join(root, 'etat');
const stateFile = path.join(stateDir, 'serveur.json');
const runner = path.join(__dirname, 'run-server.cjs');
const address = 'http://127.0.0.1:3000';
const metadata = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8'));
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

async function currentServer() {
  try {
    const response = await fetch(address + '/bepc-package.json', { signal: AbortSignal.timeout(1800), cache: 'no-store' });
    return response.ok ? await response.json() : null;
  } catch { return null; }
}

function openBrowser() {
  if (process.argv.includes('--sans-navigateur')) return;
  const child = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', address], { detached: true, windowsHide: true, stdio: 'ignore' });
  child.on('error', () => console.log('Ouvre ton navigateur sur ' + address));
  child.unref();
}

function ownedProcess(record) {
  if (!Number.isInteger(record?.pid) || record.pid <= 0 || !/^[a-f0-9]{48}$/.test(record.token || '')) return false;
  // A PID alone can be reused: also verify the executable, runner and random token.
  const script = '[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false); $ProgressPreference = "SilentlyContinue"; $p = Get-CimInstance Win32_Process -Filter ("ProcessId=" + $env:BEPC_VERIFY_PID); if ($p) { $p | Select-Object ExecutablePath,CommandLine | ConvertTo-Json -Compress }';
  try {
    const output = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
      env: { ...process.env, BEPC_VERIFY_PID: String(record.pid) }, windowsHide: true, encoding: 'utf8', timeout: 15000,
    });
    if (!output.trim()) return false;
    const processInfo = JSON.parse(output);
    return path.resolve(processInfo.ExecutablePath || '').toLowerCase() === process.execPath.toLowerCase()
      && (processInfo.CommandLine || '').toLowerCase().includes(runner.toLowerCase())
      && (processInfo.CommandLine || '').includes(record.token);
  } catch { return false; }
}

function stop() {
  if (!fs.existsSync(stateFile)) { console.log('Aucun serveur lance par ce dossier.'); return; }
  const record = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  if (!ownedProcess(record)) {
    console.log('Le serveur de ce dossier est deja arrete, ou son identite a change. Aucun autre processus ne sera arrete.');
    return;
  }
  process.kill(record.pid);
  console.log('BEPC Autonome est arrete. Tes donnees restent dans ton navigateur.');
}

async function start() {
  const existing = await currentServer();
  if (existing?.app === metadata.app && existing?.buildId === metadata.buildId) {
    let record;
    try { record = JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch { /* A different copy may own this address. */ }
    if (!ownedProcess(record)) {
      throw new Error('Une autre copie de BEPC est deja ouverte. Arrete-la avec son propre fichier Arreter BEPC.cmd, ou redemarre le PC, puis ouvre BEPC Autonome sur le Bureau.');
    }
    console.log('BEPC Autonome est deja accessible : ' + address);
    openBrowser();
    return;
  }
  // Keep one origin, instead of silently using another port and hiding saved progress.
  await new Promise((resolve, reject) => {
    const probe = require('node:net').createServer();
    probe.once('error', () => reject(new Error('Le port 3000 est occupe. Ferme l’autre version de BEPC (Arreter BEPC.cmd), ou le logiciel qui utilise ce port.')));
    probe.listen(3000, '127.0.0.1', () => probe.close(resolve));
  });
  fs.mkdirSync(stateDir, { recursive: true });
  const token = crypto.randomBytes(24).toString('hex');
  const logFd = fs.openSync(path.join(stateDir, 'serveur.log'), 'a');
  const errorFd = fs.openSync(path.join(stateDir, 'erreurs.log'), 'a');
  let child;
  try {
    child = spawn(process.execPath, [runner, token], {
      cwd: path.join(root, 'app'), detached: true, windowsHide: true, stdio: ['ignore', logFd, errorFd],
      env: { ...process.env, NODE_ENV: 'production', HOSTNAME: '127.0.0.1', PORT: '3000', NEXT_TELEMETRY_DISABLED: '1' },
    });
  } finally { fs.closeSync(logFd); fs.closeSync(errorFd); }
  let spawnError;
  child.on('error', error => { spawnError = error; });
  child.unref();
  if (child.pid) fs.writeFileSync(stateFile, JSON.stringify({ pid: child.pid, token, startedAt: new Date().toISOString() }, null, 2));
  console.log('Demarrage de BEPC Autonome...');
  for (let i = 0; i < 40; i++) {
    if (spawnError) throw spawnError;
    const live = await currentServer();
    if (live?.app === metadata.app && live?.buildId === metadata.buildId) {
      console.log('Pret : ' + address);
      openBrowser();
      return;
    }
    await pause(500);
  }
  throw new Error('Le serveur ne repond pas encore. Consulte etat/erreurs.log, puis relance Lancer BEPC.cmd.');
}

if (process.platform !== 'win32') { console.error('Ce paquet est prevu pour Windows.'); process.exitCode = 1; }
else (process.argv[2] === 'stop' ? Promise.resolve().then(stop) : start()).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
