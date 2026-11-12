import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';
const historyKey = 'bepc-pilot-history-v1';
const physics = '/programme/physique-chimie/masse-et-poids-d-un-corps';
const units = [
 {url:physics,wrong:'40 kg',radio:false},
 {url:'/programme/mathematiques/calcul-litteral',wrong:'2x+5',radio:true},
 {url:'/programme/francais/le-texte-argumentatif',wrong:'donner son avis',radio:false},
];
async function tools(page: any) { await page.getByText('Rechercher dans les cours et consulter mon historique',{exact:true}).click(); }
async function answerWrong(page: any, unit=units[0]) {
 if(unit.radio) await page.getByRole('radio',{name:unit.wrong,exact:true}).check();
 else await page.getByRole('textbox',{name:"Réponse à l'exercice",exact:true}).fill(unit.wrong);
}
test('pilote : trois unités, recherche par cours et passages exacts consultables',async({page})=>{
 await page.goto('/');
 await page.getByRole('link',{name:'◇ Pilote : sources et indices'}).click();
 await expect(page.getByRole('navigation',{name:'Unités du pilote'}).getByRole('link')).toHaveCount(3);
 for(const query of ['factoriser','poids','thèse','Comment développer k(a+b) ? Donne la propriété du cours.']){
  await page.getByRole('searchbox',{name:'Que cherches-tu dans les cours ?'}).fill(query);
  await page.getByRole('button',{name:'Rechercher dans les cours',exact:true}).click();
  await expect(page.locator('.pilotSearch [role=status]')).toContainText('passage(s) trouvé(s)');
  await page.locator('.pilotSources summary').first().click();
  await expect(page.locator('.pilotSources blockquote').first()).toBeVisible();
  await expect(page.locator('.pilotSources small').first()).toContainText('Référence locale :');
  if(query.includes('développer')) await expect(page.locator('.pilotSources summary').first()).toContainText('Calcul littéral');
  await expect(page.locator('.pilotSources a').first()).toHaveAttribute('href',/\/programme\//);
 }
 await page.getByLabel('Cours à explorer').selectOption('masse-et-poids-d-un-corps');
 await page.getByRole('searchbox').fill('factoriser');
 await page.getByRole('button',{name:'Rechercher dans les cours',exact:true}).click();
 await expect(page.locator('.pilotSearch [role=status]')).toContainText('Aucun passage trouvé');
});

test('pilote : indices progressifs et une seule tentative par double clic sur chaque unité',async({page})=>{
 for(const unit of units){
  await page.goto(unit.url);
  await expect(page.locator('.pilotHints li')).toHaveCount(0);
  await page.getByRole('button',{name:'Voir le premier indice',exact:true}).click();
  await expect(page.locator('.pilotHints ol>li')).toHaveCount(1);
  await page.getByRole('button',{name:'Afficher l’indice suivant',exact:true}).click();
  await page.getByRole('button',{name:'Afficher l’indice suivant',exact:true}).click();
  await expect(page.locator('.pilotHints ol>li')).toHaveCount(3);
  await expect(page.getByRole('button',{name:'Tous les indices sont affichés'})).toBeDisabled();
  await answerWrong(page,unit);
  await page.getByRole('button',{name:'Vérifier ma réponse',exact:true}).evaluate((button:HTMLButtonElement)=>{button.click();button.click();});
  await expect(page.getByRole('button',{name:'Question suivante →',exact:true})).toBeEnabled();
  const entries=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)||'{}').attempts,historyKey);
  const entry=entries.at(-1);
  expect(entry.hintLevel).toBe(3);expect(entry.response).toBe(unit.wrong);expect(entry.status).not.toBe('correct');
  expect(entries.filter((item:any)=>item.testId===entry.testId)).toHaveLength(1);
  await tools(page);
  await expect(page.locator('.pilotHistory')).toContainText('1 tentative(s)');
  await page.locator('.pilotHistory summary').click();
  await expect(page.locator('.pilotHistory')).toContainText(unit.wrong);
  await expect(page.locator('.pilotHistory')).toContainText('3 indice(s)');
 }
 expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)||'{}').attempts.length,historyKey)).toBe(3);
});

test('pilote : recherche, indices et vérification restent locaux hors connexion',async({page,context})=>{
 await page.goto(physics);
 await tools(page);
 await context.setOffline(true);
 await page.getByRole('searchbox').fill('poids');
 await page.getByRole('button',{name:'Rechercher dans les cours',exact:true}).click();
 await expect(page.locator('.pilotSearch [role=status]')).toContainText('passage(s) trouvé(s)');
 await page.getByRole('button',{name:'Voir le premier indice',exact:true}).click();
 await answerWrong(page);
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('Correction par règles',{exact:true})).toBeVisible();
 await expect(page.locator('.pilotHistory')).toContainText('1 tentative(s)');
 await context.setOffline(false);
 await page.reload();
 await tools(page);
 await page.locator('.pilotHistory summary').click();
 await expect(page.locator('.pilotHistory')).toContainText('40 kg');
});

test('pilote : un retour correct ultérieur est distingué de l’erreur initiale',async({page})=>{
 await page.goto(physics);await answerWrong(page);
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await page.getByRole('button',{name:'Question suivante →'}).click();
 await page.getByRole('radio',{name:'Vrai',exact:true}).check();
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await page.getByRole('button',{name:'Voir mon bilan →'}).click();
 await page.getByRole('button',{name:'Recommencer les exercices ↻'}).click();
 await expect(page.locator('.pilotHints ol>li')).toHaveCount(0);
 await page.getByRole('textbox',{name:"Réponse à l'exercice"}).fill('40 N');
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('✓ Bonne réponse',{exact:true})).toBeVisible();
 await page.goto('/pilote');
 await expect(page.locator('.pilotHistory')).toContainText('3 tentative(s)');
 await expect(page.locator('.pilotHistory summary')).toContainText('Repris avec réussite');
});

test('pilote : export et effacement ciblé préservent la progression',async({page})=>{
 await page.goto(physics);await answerWrong(page);
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 const progress='{"completed":["mathematiques:calcul-litteral"],"skills":{}}';
 await page.evaluate(value=>localStorage.setItem('bepc-progress-v2',value),progress);
 await page.goto('/pilote');
 const downloadPromise=page.waitForEvent('download');
 await page.getByRole('button',{name:'Exporter cet historique'}).click();
 const download=await downloadPromise;
 const exported=JSON.parse(await fs.readFile((await download.path())!,'utf8'));
 expect(exported.version).toBe(1);expect(exported.attempts[0].response).toBe('40 kg');
 await page.getByRole('button',{name:'Effacer l’historique du pilote',exact:true}).click();
 await expect(page.getByRole('button',{name:'Confirmer l’effacement du pilote'})).toBeVisible();
 await page.getByRole('button',{name:'Confirmer l’effacement du pilote'}).click();
 await expect(page.locator('.pilotHistory')).toContainText('0 tentative(s)');
 expect(await page.evaluate(()=>localStorage.getItem('bepc-progress-v2'))).toBe(progress);
});

test('pilote : stockage endommagé ou plein signalé sans bloquer la correction',async({page})=>{
 await page.goto(physics);
 await page.evaluate(key=>localStorage.setItem(key,'{broken'),historyKey);
 await answerWrong(page);await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.locator('.assessmentPanel > [role=alert]')).toContainText('endommagé');
 expect(await page.evaluate(key=>localStorage.getItem(key),historyKey)).toBe('{broken');
 await page.goto(physics);
 await page.evaluate(key=>{localStorage.removeItem(key);const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k===key)throw new DOMException('Quota','QuotaExceededError');return original.call(this,k,v);};},historyKey);
 await page.getByRole('textbox',{name:"Réponse à l'exercice"}).fill('40 N');
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('✓ Bonne réponse',{exact:true})).toBeVisible();
 await expect(page.locator('.assessmentPanel > [role=alert]')).toContainText('plein');
});

test('pilote : clavier et vues desktop, tablette et mobile sans débordement',async({page})=>{
 for(const width of [1440,768,390,320]){
  await page.setViewportSize({width,height:1000});await page.goto('/pilote');
  await page.getByRole('searchbox').fill('factoriser');
  await page.getByRole('searchbox').press('Enter');
  const summary=page.locator('.pilotSources summary').first();await summary.focus();await summary.press('Enter');
  await expect(page.locator('.pilotSources blockquote').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(await page.locator('.pilotSearch').evaluate(element=>element.scrollWidth<=element.clientWidth+1)).toBe(true);
  await page.screenshot({path:`test-results/pilot-${width}.png`});
 }
});

test('pilote : le chat répond sur les unités par règles sans modèle ni modification de la progression',async({page})=>{
 await page.goto(physics);
 await page.getByText('Discuter avec Qwen',{exact:true}).click();
 await page.getByRole('textbox',{name:'Ta question à Qwen'}).fill('Quelle est l’unité du poids ?');
 await page.getByRole('button',{name:'Rechercher une réponse dans le cours',exact:true}).click();
 await expect(page.getByText('Réponse du cours · règles',{exact:true})).toBeVisible();
 await expect(page.getByRole('log')).toContainText('newtons (N)');
 await expect(page.getByRole('log')).toContainText('Sources de la réponse locale');
 expect(await page.evaluate(()=>localStorage.getItem('bepc-progress-v2'))).toBeNull();
 expect(await page.evaluate(key=>localStorage.getItem(key),historyKey)).toBeNull();
 await page.getByRole('textbox',{name:'Ta question à Qwen'}).fill('volcan extraterrestre');
 await page.getByRole('button',{name:'Rechercher une réponse dans le cours',exact:true}).click();
 await expect(page.getByRole('log')).toContainText('Qwen n’a pas été appelé');
});
