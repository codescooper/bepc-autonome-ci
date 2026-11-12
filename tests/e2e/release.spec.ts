import {existsSync} from 'node:fs';
import {test,expect} from '@playwright/test';
test('installation: accueil, guide et annales lisibles sur trois formats',async({page})=>{
 for(const width of [1440,768,390]){
  await page.setViewportSize({width,height:1000});
  for(const route of ['/','/bien-demarrer','/annales']){
   await page.goto(route);
   await expect(page.getByRole('heading',{level:1})).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   await page.screenshot({path:`test-results/release-${route.replaceAll('/','')||'accueil'}-${width}.png`});
   if(route==='/'){expect(await page.locator('.todayPanel').evaluate(panel=>[...panel.querySelectorAll('a')].every(link=>link.getBoundingClientRect().bottom<=panel.getBoundingClientRect().bottom+1))).toBe(true);}
   if(route==='/annales'){
    await page.locator('.annalesScreen').evaluate(element=>{element.scrollTop=element.scrollHeight;});
    await expect(page.getByText('Vérifier ton installation hors ligne',{exact:true})).toBeInViewport();
   }
  }
 }
});
test('annales: espagnol, sources, cours et corrigé absent explicite',async({page})=>{
 test.skip(!existsSync('public/annales/manifest.json'),'Private PDF integration: run prepare:offline before this suite.');
 await page.goto('/annales');
 await expect(page.getByRole('heading',{name:'Travailler une annale'})).toBeVisible();
 await page.getByRole('combobox',{name:'Matière',exact:true}).selectOption('espagnol');
 await expect(page.locator('.annalesList article')).toHaveCount(3);
 await page.getByRole('combobox',{name:'Année',exact:true}).selectOption('2025');
 await expect(page.locator('.annalesList article')).toHaveCount(1);
 await expect(page.getByRole('link',{name:'Ouvrir le sujet PDF'})).toHaveAttribute('href',/^\/annales\/ci-bepc-2025-espagnol-zone1\.pdf/);
 await expect(page.getByRole('link',{name:'Ouvrir le corrigé'})).toHaveAttribute('href',/#page=3/);
 const course=page.locator('.annalesList article li a').first();
 const href=await course.getAttribute('href');await course.click();await expect(page).toHaveURL(href!);
 await expect(page.getByRole('heading',{name:'Comprendre',exact:true})).toBeVisible();
 await page.goto('/annales');await page.getByRole('combobox',{name:'Matière',exact:true}).selectOption('edhc');
 await expect(page.getByText('Corrigé scanné non disponible dans ce document')).toBeVisible();
 await expect(page.getByRole('link',{name:'Ouvrir le corrigé'})).toHaveCount(0);
});
test('sauvegarde générale: historique inclus, restauration explicite et fichier invalide préservé',async({page})=>{
 await page.goto('/');
 const original={completed:['mathematiques:calcul-litteral'],skills:{}};
 const history={version:1,attempts:[]};
 await page.evaluate(({original,history})=>{localStorage.setItem('bepc-progress-v2',JSON.stringify(original));localStorage.setItem('bepc-pilot-history-v1',JSON.stringify(history));},{original,history});
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'⇩ Sauvegarder'}).click();
 const file=await download;const fs=await import('node:fs/promises');const saved=JSON.parse(await fs.readFile((await file.path())!,'utf8'));
 expect(JSON.parse(saved.data['bepc-pilot-history-v1'])).toEqual(history);
 await page.evaluate(()=>localStorage.setItem('bepc-progress-v2',JSON.stringify({completed:[],skills:{}})));
 await page.getByLabel('Fichier de sauvegarde').setInputFiles({name:'restauration.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(saved))});
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bepc-progress-v2')!).completed.length)).toBe(0);
 await page.getByRole('button',{name:'Confirmer la restauration'}).click();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bepc-progress-v2')!).completed)).toEqual(original.completed);
 await page.getByLabel('Fichier de sauvegarde').setInputFiles({name:'invalide.json',mimeType:'application/json',buffer:Buffer.from('{"version":2,"data":{"bepc-progress-v2":"null"}}')});
 await expect(page.getByText('Données invalides :',{exact:false})).toBeVisible();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bepc-progress-v2')!).completed)).toEqual(original.completed);
});
test('conseil facultatif lent: résultat et navigation immédiats, aucun retour périmé',async({page})=>{
 await page.addInitScript(()=>{(window as any).LanguageModel={availability:async()=> 'available',create:async()=>({prompt:()=>new Promise(resolve=>{(window as any).__finishAdvice=()=>resolve(JSON.stringify({verdict:'correct',confidence:1,matchedCriteria:[],feedback:'ancien conseil'}));})})};});
 await page.goto('/programme/physique-chimie/masse-et-poids-d-un-corps');
 await page.getByRole('button',{name:'Activer l’IA native',exact:true}).click();
 await page.getByRole('textbox',{name:"Réponse à l'exercice"}).fill('40 N');await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('✓ Bonne réponse',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Demander un conseil à l’IA native',exact:true}).click();
 await expect(page.getByRole('button',{name:'Question suivante →'})).toBeEnabled();await page.getByRole('button',{name:'Question suivante →'}).click();
 await page.evaluate(()=>(window as any).__finishAdvice());
 await expect(page.getByText('ENTRAÎNEMENT · 2/2',{exact:false})).toBeVisible();await expect(page.getByText('ancien conseil',{exact:true})).toHaveCount(0);
});
