import {existsSync, readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {test, expect, type Page} from '@playwright/test';

type Resource = {id:string;title:string;level:string;subject:string;kind:string;file:string;sha256:string;bytes:number;lessons?:{subject:string;unit:string}[]};
type Manifest = {schemaVersion:number;privateUseOnly:boolean;items:Resource[]};
const resourcePath='/ressources-skillnova/index.html';
function prepared() {
 const available=existsSync('public/ressources-skillnova/manifest.json');
 if(!available&&process.env.BEPC_REQUIRE_OFFLINE==='1')throw new Error('Préparer les ressources Skill Nova avant la recette hors ligne.');
 test.skip(!available,'Collection privée : exécuter la préparation Skill Nova avant ce test.');
 return JSON.parse(readFileSync('public/ressources-skillnova/manifest.json','utf8')) as Manifest;
}
async function localOnly(page:Page, baseURL:string|undefined) {
 const origin=new URL(baseURL||'http://127.0.0.1:3100').origin;
 const external:string[]=[];
 await page.route('**/*',route=>{
  const url=new URL(route.request().url());
  if(url.protocol==='file:'||url.protocol==='data:'||url.origin===origin)return route.continue();
  external.push(url.origin);return route.abort();
 });
 return external;
}

test('Skill Nova : vrais PDF locaux, troisième par défaut, pagination et cours reliés',async({page,baseURL,request})=>{
 const manifest=prepared();
 const third=manifest.items.filter(item=>item.kind==='exercice'&&item.level==='3ème');
 expect(third).toHaveLength(33);
 const external=await localOnly(page,baseURL);
 await page.goto(resourcePath);
 await expect(page.getByRole('heading',{name:'Des exercices pour aller plus loin.'})).toBeVisible();
 await expect(page.getByRole('combobox',{name:'Classe',exact:true})).toHaveValue('3ème');
 await expect(page.getByRole('status')).toContainText('33 ressources');
 await expect(page.locator('article.resource')).toHaveCount(20);
 await expect(page.getByText('Page 1 sur 2',{exact:true})).toBeVisible();
 await expect(page.getByText('Leurs corrigés détaillés ne font pas partie',{exact:false})).toBeVisible();
 const firstHref=await page.locator('article.resource a.button.primary').first().getAttribute('href');
 expect(firstHref).toMatch(/^documents\/[a-z0-9-]+\/[a-zA-Z0-9_-]+\.pdf$/);
 const entry=manifest.items.find(item=>item.file===firstHref)!;
 expect(entry).toBeTruthy();
 const absolute=new URL(firstHref!,new URL(resourcePath,baseURL)).href;
 expect(new URL(absolute).origin).toBe(new URL(baseURL!).origin);
 const response=await request.get(absolute);
 expect(response.status()).toBe(200);
 expect(new URL(response.url()).origin).toBe(new URL(baseURL!).origin);
 const bytes=await response.body();
 expect(bytes.subarray(0,5).toString()).toBe('%PDF-');
 expect(createHash('sha256').update(bytes).digest('hex')).toBe(entry.sha256);
 expect(bytes.length).toBe(entry.bytes);
 const lessons=page.locator('article.resource .course-links a');
 expect(await lessons.count()).toBeGreaterThan(0);
 for(const href of await lessons.evaluateAll(nodes=>nodes.map(node=>(node as HTMLAnchorElement).href))) {
  expect(href).toMatch(/^http:\/\/127\.0\.0\.1:3000\/programme\/(mathematiques|physique-chimie)\/[a-z0-9-]+$/);
 }
 await page.getByRole('button',{name:'Page suivante',exact:true}).click();
 await expect(page.getByText('Page 2 sur 2',{exact:true})).toBeVisible();
 await expect(page.locator('article.resource')).toHaveCount(13);
 expect(external).toEqual([]);
});

test('Skill Nova : matières, recherche sans résultat, collège et bac distincts',async({page,baseURL})=>{
 const manifest=prepared();
 const external=await localOnly(page,baseURL);
 await page.goto(resourcePath);
 await page.getByRole('combobox',{name:'Matière',exact:true}).selectOption('physique');
 const count=manifest.items.filter(item=>item.level==='3ème'&&item.kind==='exercice'&&item.subject==='physique').length;
 await expect(page.locator('article.resource')).toHaveCount(count);
 await page.getByRole('searchbox',{name:'Chercher un thème'}).fill('aucun-theme-qui-existe-zzzz');
 await expect(page.getByRole('heading',{name:'Essaie un autre thème'})).toBeVisible();
 await page.getByRole('button',{name:'Retrouver les fiches de troisième'}).click();
 await expect(page.getByRole('combobox',{name:'Matière',exact:true})).toHaveValue('all');
 await page.getByRole('searchbox',{name:'Chercher un thème'}).fill('thales');
 expect(await page.locator('article.resource').count()).toBeGreaterThan(0);
 await page.getByRole('button',{name:'Revenir à la troisième',exact:true}).click();
 await page.getByRole('combobox',{name:'Classe',exact:true}).selectOption('college');
 await expect(page.getByRole('status')).toContainText('102 ressources');
 await page.getByRole('combobox',{name:'Classe',exact:true}).selectOption('bac');
 await expect(page.locator('article.resource')).toHaveCount(8);
 await expect(page.getByRole('heading',{name:'Sujets du bac · lycée'})).toBeVisible();
 await expect(page.getByText('Documents de lycée ; ce ne sont pas des annales BEPC ivoiriennes.',{exact:true})).toBeVisible();
 expect(external).toEqual([]);
});

test('Skill Nova : catalogue absent et métadonnées hostiles restent sans exécution',async({page,baseURL})=>{
 await localOnly(page,baseURL);
 await page.route('**/ressources-skillnova/manifest.js',route=>route.fulfill({status:404,body:''}));
 await page.goto(resourcePath);
 await expect(page.getByRole('heading',{name:'Les ressources ne sont pas installées'})).toBeVisible();
 await expect(page.locator('#library')).toBeHidden();
 const payload={schemaVersion:1,privateUseOnly:true,items:[{id:'safe-test',title:'<img src=x onerror="window.badMetadata=true">',level:'3ème',subject:'mathematiques',kind:'exercice',file:'documents/3e/safe-test.pdf',bytes:100,sha256:'a'.repeat(64),sourcePage:'javascript:window.badMetadata=true',lessons:[{subject:'mathematiques',unit:'../../escape'}]},{id:'bad-path',title:'Doit être écarté',level:'3ème',subject:'mathematiques',kind:'exercice',file:'../escape.pdf',bytes:100,sha256:'a'.repeat(64)}]};
 await page.unroute('**/ressources-skillnova/manifest.js');
 await page.route('**/ressources-skillnova/manifest.js',route=>route.fulfill({status:200,contentType:'application/javascript',body:'window.BEPC_SKILLNOVA='+JSON.stringify(payload).replaceAll('<','\\u003c')+';'}));
 await page.reload();
 await expect(page.locator('article.resource')).toHaveCount(1);
 await expect(page.locator('article.resource h3')).toHaveText(payload.items[0].title);
 await expect(page.locator('article.resource img')).toHaveCount(0);
 await expect(page.locator('article.resource .source')).toHaveCount(0);
 await expect(page.locator('article.resource .course-links a')).toHaveCount(0);
 expect(await page.evaluate(()=>Object.prototype.hasOwnProperty.call(window,'badMetadata'))).toBe(false);
});

test('Skill Nova : catalogue lisible directement depuis le dossier sans serveur',async({page,baseURL})=>{
 prepared();
 const external=await localOnly(page,baseURL);
 await page.goto(pathToFileURL(path.resolve('public/ressources-skillnova/index.html')).href);
 await expect(page.getByRole('combobox',{name:'Classe',exact:true})).toHaveValue('3ème');
 await expect(page.locator('article.resource')).toHaveCount(20);
 const pdf=await page.locator('article.resource a.button.primary').first().getAttribute('href');
 expect(pdf).toMatch(/^documents\/3e\/[a-zA-Z0-9_-]+\.pdf$/);
 expect(external).toEqual([]);
});
