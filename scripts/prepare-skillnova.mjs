import { access, mkdir, readFile, writeFile, rename, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execute = promisify(execFile);
const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const skillNovaDirectory = path.join(project, 'public', 'ressources-skillnova');
const cache = path.join(project, 'ressources-privees', 'skill-nova');
const levelFolders = { '6ème':'6e', '5ème':'5e', '4ème':'4e', '3ème':'3e', '2nde':'2nde', '1ère':'1ere', Terminale:'terminale' };
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const exists = file => access(file).then(() => true, () => false);
const safeFile = value => typeof value === 'string' && /^documents\/(?:6e|5e|4e|3e|2nde|1ere|terminale|bac)\/[a-zA-Z0-9_-]{1,80}\.pdf$/.test(value);
const jsManifest = manifest => 'window.BEPC_SKILLNOVA = ' + JSON.stringify({ ...manifest, items:manifest.items.map(({ downloadUrl, ...item }) => item) }).replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029') + ';\n';

function safeDownloadUrl(value) {
 const u = new URL(value);
 if (u.protocol !== 'https:' || u.hostname !== 'firebasestorage.googleapis.com' || u.username || u.password || !u.pathname.startsWith('/v0/b/skillnova-68f3e.firebasestorage.app/o/')) throw Error('Hôte de téléchargement non autorisé.');
 return u.href;
}

async function curl(url, destination, maxBytes) {
 const args = ['--silent','--show-error','--fail','--location','--proto','=https','--proto-redir','=https','--connect-timeout','10','--max-time','120','--retry','2','--retry-delay','2','--max-filesize',String(maxBytes),'--output',destination,url];
 await execute(process.platform === 'win32' ? 'curl.exe' : 'curl', args, { windowsHide:true, timeout:390000, maxBuffer:8192 });
}

async function jsonSnapshot(kind, refresh) {
 const destination = path.join(cache, 'catalogue-' + kind + '.json');
 if (refresh || !await exists(destination)) {
  const temporary = destination + '.' + randomUUID() + '.part';
  await curl('https://skill-nova.academy/.netlify/functions/catalogue?action=' + kind, temporary, 2000000);
  const snapshot = JSON.parse(await readFile(temporary, 'utf8'));
  if (snapshot.ok !== true || !Array.isArray(snapshot[kind])) throw Error('Catalogue public invalide : ' + kind);
  await rename(temporary, destination);
 }
 const j = JSON.parse(await readFile(destination, 'utf8'));
 if (j.ok !== true || !Array.isArray(j[kind])) throw Error('Instantané public invalide : ' + kind);
 return j[kind];
}

export async function verifySkillNova(directory = skillNovaDirectory) {
 const manifest = JSON.parse(await readFile(path.join(directory, 'manifest.json'), 'utf8'));
 if (manifest.schemaVersion !== 1 || manifest.complete !== true || manifest.privateUseOnly !== true || !Array.isArray(manifest.items) || !Number.isSafeInteger(manifest.expectedDocuments) || manifest.items.length !== manifest.expectedDocuments || manifest.items.length === 0) throw Error('Bibliothèque Skill Nova incomplète ou invalide.');
 const ids = new Set(), files = new Set();
 let total = 0;
 for (const item of manifest.items) {
  if (!/^[a-zA-Z0-9_-]{1,80}$/.test(item.id) || ids.has(item.id) || !safeFile(item.file) || files.has(item.file) || !/^[a-f0-9]{64}$/.test(item.sha256) || !Number.isSafeInteger(item.bytes) || item.bytes <= 5 || item.bytes > 67108864) throw Error('Entrée invalide dans le manifeste Skill Nova.');
  safeDownloadUrl(item.downloadUrl);
  if (!['exercice','bac'].includes(item.kind) || !['mathematiques','physique','chimie'].includes(item.subject) || !levelFolders[item.level]) throw Error('Classement Skill Nova invalide.');
  ids.add(item.id); files.add(item.file);
  const data = await readFile(path.join(directory, item.file));
  if (data.subarray(0,5).toString() !== '%PDF-' || data.length !== item.bytes || sha(data) !== item.sha256) throw Error('PDF Skill Nova absent ou altéré : ' + item.id);
  total += data.length;
 }
 if ((await readFile(path.join(directory,'manifest.js'),'utf8')) !== jsManifest(manifest)) throw Error('Index JavaScript Skill Nova différent du manifeste vérifié.');
 await access(path.join(directory, 'index.html'));
 return { documents:manifest.items.length, bytes:total, manifest };
}

async function prepare() {
 await mkdir(cache,{recursive:true}); await mkdir(skillNovaDirectory,{recursive:true});
 const refresh = process.argv.includes('--refresh');
 const [exercises, exams] = await Promise.all([jsonSnapshot('exercices',refresh),jsonSnapshot('sujets',refresh)]);
 const freeExercises = exercises.filter(x => Number(x.prix) === 0 && x.type === 'pdf' && typeof x.url === 'string' && /GRATUITS/i.test(x.titre || ''));
 const freeExams = exams.filter(x => Number(x.prix) === 0 && x.type === 'pdf' && x.examen === 'bac' && typeof x.url === 'string');
 const mappings = JSON.parse(await readFile(path.join(project,'data/3e/skillnova-links.json'),'utf8'));
 const entries = [
  ...freeExercises.map(x => {
   if (!levelFolders[x.niveau]) throw Error('Niveau Skill Nova inconnu : ' + x.niveau);
   const subject = x.matiere === 'physique' ? 'physique' : x.matiere === 'chimie' ? 'chimie' : 'mathematiques';
   return { id:x.id,title:x.titre,level:x.niveau,subject,kind:'exercice',file:'documents/'+levelFolders[x.niveau]+'/'+x.id+'.pdf',downloadUrl:safeDownloadUrl(x.url),sourcePage:'https://skill-nova.academy/exercices/?niveau='+encodeURIComponent(x.niveau)+'&matiere='+subject,lessons:mappings[x.id]?.lessons || [],relation:mappings[x.id]?.relation || 'complement',note:mappings[x.id]?.note || '' };
  }),
  ...freeExams.map(x => ({ id:x.id,title:'Bac · '+x.pays+' · '+x.titre+' · '+x.annee,level:'Terminale',subject:'mathematiques',kind:'bac',year:x.annee,country:x.pays,file:'documents/bac/'+x.id+'.pdf',downloadUrl:safeDownloadUrl(x.url),sourcePage:'https://skill-nova.academy/sujets/',lessons:[],relation:'complement',note:'Archive de baccalauréat ; ne constitue pas une annale du BEPC.' })),
 ];
 if (!entries.length || entries.length > 1000 || entries.some(x => !/^[a-zA-Z0-9_-]{1,80}$/.test(x.id) || !safeFile(x.file)) || new Set(entries.map(x=>x.file)).size !== entries.length) throw Error('Sélection des ressources gratuites invalide.');
 let old;
 try { old = JSON.parse(await readFile(path.join(skillNovaDirectory,'manifest.json'),'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
 const oldItems = new Map((old?.items || []).map(item=>[item.id,item]));
 const manifest = { schemaVersion:1,complete:false,privateUseOnly:true,publisher:'Skill Nova',source:'https://skill-nova.academy/',terms:'https://skill-nova.academy/mentions-legales/',preparedAt:new Date().toISOString(),expectedDocuments:entries.length,rightsNote:'Copies gratuites explicitement proposées au téléchargement, réservées à cette utilisation familiale privée. Corrigés détaillés généralement payants, non téléchargés. Aucune licence de redistribution publique revendiquée.',items:[] };
 const writeManifest = async () => {
  await writeFile(path.join(skillNovaDirectory,'manifest.json'),JSON.stringify(manifest,null,2));
  await writeFile(path.join(skillNovaDirectory,'manifest.js'),jsManifest(manifest));
 };
 let bytes = 0;
 for (let start = 0; start < entries.length; start += 3) {
  const settled = await Promise.allSettled(entries.slice(start,start+3).map(async entry => {
   const destination = path.join(skillNovaDirectory,entry.file);
   await mkdir(path.dirname(destination),{recursive:true});
   let data;
   if (await exists(destination)) {
    data = await readFile(destination);
    const previous = oldItems.get(entry.id);
    if (!previous || previous.file !== entry.file || previous.downloadUrl !== entry.downloadUrl || previous.bytes !== data.length || previous.sha256 !== sha(data)) throw Error('Copie existante non vérifiée, conservée : '+entry.file);
   } else {
    const temporary = destination + '.' + randomUUID() + '.part';
    await curl(entry.downloadUrl,temporary,67108864);
    if ((await stat(temporary)).size > 67108864) throw Error('PDF trop volumineux, temporaire conservé : '+entry.id);
    data = await readFile(temporary);
    if (data.length <= 5 || data.subarray(0,5).toString() !== '%PDF-') throw Error('Réponse non PDF, conservée en temporaire : '+entry.id);
    await rename(temporary,destination);
   }
   if (data.subarray(0,5).toString() !== '%PDF-') throw Error('Fichier non PDF : '+entry.id);
   return {...entry,bytes:data.length,sha256:sha(data)};
  }));
  const batch = settled.filter(x=>x.status==='fulfilled').map(x=>x.value);
  manifest.items.push(...batch); bytes += batch.reduce((sum,x)=>sum+x.bytes,0);
  await writeManifest();
  const failed = settled.find(x=>x.status==='rejected');
  if (failed) throw failed.reason;
  if (bytes > 1073741824) throw Error('Bibliothèque supérieure à 1 Go : arrêter pour revoir le volume.');
  console.log('Skill Nova : '+manifest.items.length+'/'+entries.length+' PDF vérifiés · '+Math.round(bytes/1048576)+' Mio');
 }
 manifest.complete = true; await writeManifest();
 console.log(JSON.stringify({documents:manifest.items.length,bytes,exercises:freeExercises.length,thirdYear:manifest.items.filter(x=>x.level==='3ème').length,bac:freeExams.length,directory:skillNovaDirectory},null,2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
 if (process.argv.includes('--verify')) {
  const result = await verifySkillNova();
  console.log(JSON.stringify({documents:result.documents,bytes:result.bytes,networkRequests:0},null,2));
 } else await prepare();
}
