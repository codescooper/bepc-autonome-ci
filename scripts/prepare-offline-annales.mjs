import {readFile,writeFile,mkdir,realpath,stat,link,unlink,rename} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash,randomUUID} from 'node:crypto';

export const projectRoot=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const annalesDirectory=path.join(projectRoot,'public','annales');
const maximumBytes=25*1024*1024;
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const safeId=id=>typeof id==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
function inside(root,candidate){const relative=path.relative(root,candidate);if(!relative||relative.startsWith('..')||path.isAbsolute(relative))throw Error('Chemin de document hors du dossier autorisé.');return candidate;}
export function validatePDF(bytes,expectedHash){
 if(!Buffer.isBuffer(bytes)||bytes.length<100||bytes.length>maximumBytes||bytes.subarray(0,5).toString('ascii')!=='%PDF-')throw Error('Document absent, trop volumineux ou non PDF.');
 const sha256=digest(bytes);
 if(!/^[a-f0-9]{64}$/.test(expectedHash)||sha256!==expectedHash)throw Error('Empreinte différente du document vérifié : réinspection requise, fichier refusé.');
 return {bytes:bytes.length,sha256};
}
async function limitedPDF(url,fetcher=fetch){
 const parsed=new URL(url);parsed.hash='';
 if(parsed.protocol!=='https:'||parsed.hostname!=='www.fomesoutra.com'||parsed.username||parsed.password)throw Error('Source non autorisée pour ce catalogue.');
 const response=await fetcher(parsed.href,{signal:AbortSignal.timeout(60000),redirect:'follow',headers:{Accept:'application/pdf'}});
 if(!response.ok)throw Error('Téléchargement HTTP '+response.status);
 const finalURL=new URL(response.url||parsed.href);
 if(finalURL.protocol!=='https:'||finalURL.hostname!=='www.fomesoutra.com')throw Error('Redirection vers une source non autorisée.');
 if(Number(response.headers.get('content-length'))>maximumBytes)throw Error('PDF trop volumineux.');
 if(!response.body)throw Error('Aucun document reçu.');
 const chunks=[];let total=0;
 for await(const chunk of response.body){total+=chunk.length;if(total>maximumBytes){await response.body.cancel().catch(()=>{});throw Error('PDF trop volumineux.');}chunks.push(chunk);}
 return Buffer.concat(chunks);
}
async function safeDirectory(directory){
 const absolute=path.resolve(directory);
 await mkdir(absolute,{recursive:true});
 const resolved=await realpath(absolute);
 if(resolved.toLowerCase()!==absolute.toLowerCase())throw Error('Le dossier local est redirigé : utiliser un dossier ordinaire.');
 return resolved;
}
export function manifestItem(entry,info){return {id:entry.id,file:'/annales/'+entry.id+'.pdf',sha256:info.sha256,bytes:info.bytes,subjectPages:entry.subject_pages,correctionPage:entry.correction.status==='included_scan'?entry.correction.starts_page:null,sourceUrl:entry.url.split('#')[0],verifiedOn:entry.verified_on};}
export async function verifyOfflineAnnales({directory=annalesDirectory,catalogue}={}){
 const library=catalogue||JSON.parse(await readFile(path.join(projectRoot,'data','3e','annales-verifiees.json'),'utf8'));
 const root=await realpath(directory).catch(()=>{throw Error('Annales hors ligne absentes. Exécute npm run prepare:offline une fois avec une connexion avant de construire le paquet.');});
 if(root.toLowerCase()!==path.resolve(directory).toLowerCase())throw Error('Le dossier des annales est redirigé : utiliser un dossier ordinaire.');
 const manifest=JSON.parse(await readFile(inside(root,path.join(root,'manifest.json')),'utf8'));
 if(manifest.schemaVersion!==1||manifest.privateUseOnly!==true||!Array.isArray(manifest.items))throw Error('Manifeste hors ligne incompatible.');
 if(new Set(manifest.items.map(x=>x.id)).size!==manifest.items.length||manifest.items.length!==library.annales.length)throw Error('Le manifeste et le catalogue ne correspondent pas.');
 for(const entry of library.annales){
  if(!safeId(entry.id))throw Error('Identifiant de document invalide.');
  const item=manifest.items.find(x=>x.id===entry.id);
  const file=inside(root,path.join(root,entry.id+'.pdf'));
  const actual=await realpath(file);if(actual.toLowerCase()!==file.toLowerCase())throw Error('PDF redirigé hors du dossier autorisé.');
  const size=(await stat(file)).size;if(size>maximumBytes)throw Error('PDF trop volumineux.');
  const info=validatePDF(await readFile(file),entry.verified_sha256);
  if(JSON.stringify(item)!==JSON.stringify(manifestItem(entry,info)))throw Error('Métadonnées hors ligne incohérentes : '+entry.id);
 }
 return {manifest,documents:manifest.items.length,bytes:manifest.items.reduce((sum,x)=>sum+x.bytes,0)};
}
export async function prepareOfflineAnnales({directory=annalesDirectory,catalogue,fetcher=fetch}={}){
 const library=catalogue||JSON.parse(await readFile(path.join(projectRoot,'data','3e','annales-verifiees.json'),'utf8'));
 const root=await safeDirectory(directory),items=[];
 for(const entry of library.annales){
  if(!safeId(entry.id))throw Error('Identifiant de document invalide.');
  const destination=inside(root,path.join(root,entry.id+'.pdf'));
  let bytes;
  try {
   const existing=await stat(destination);
   if(!existing.isFile()||existing.size>maximumBytes)throw Error('Fichier local invalide : '+entry.id);
   if((await realpath(destination)).toLowerCase()!==destination.toLowerCase())throw Error('Fichier local redirigé.');
   bytes=await readFile(destination);
   validatePDF(bytes,entry.verified_sha256);
  }catch(error){
   if(error.code!=='ENOENT')throw error;
   console.log('Préparation du document : '+entry.id);
   bytes=await limitedPDF(entry.url,fetcher);validatePDF(bytes,entry.verified_sha256);
   const temporary=inside(root,path.join(root,entry.id+'.'+randomUUID()+'.part'));
   await writeFile(temporary,bytes,{flag:'wx'});
   try{await link(temporary,destination);}finally{await unlink(temporary);}
  }
  items.push(manifestItem(entry,validatePDF(bytes,entry.verified_sha256)));
 }
 const manifest={schemaVersion:1,preparedAt:new Date().toISOString(),privateUseOnly:true,rightsNote:'Copies pour la consultation personnelle hors ligne de cette installation familiale. Les droits restent à leurs auteurs ; aucune licence de redistribution publique ni authenticité DECO n’est revendiquée.',items};
 const temporary=inside(root,path.join(root,'manifest.'+randomUUID()+'.part'));
 await writeFile(temporary,JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 await rename(temporary,inside(root,path.join(root,'manifest.json')));
 return verifyOfflineAnnales({directory:root,catalogue:library});
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const verify=process.argv.includes('--verify');
 (verify?verifyOfflineAnnales():prepareOfflineAnnales()).then(result=>console.log(JSON.stringify({documents:result.documents,bytes:result.bytes,network:verify?'not_used':'only_missing_verified_files'},null,2))).catch(error=>{console.error(error.message);process.exitCode=1;});
}
