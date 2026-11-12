import {test,expect} from '@playwright/test';
const base='/mathematiques';
test.beforeEach(async({page})=>{await page.goto(base);await page.evaluate(()=>localStorage.removeItem('bepc-progress-v2'));});
test('progression Maths: verrou, réussite, reprise et révision libre',async({page})=>{
 await page.goto(base);
 await expect(page.getByRole('heading',{name:'Mathématiques'})).toBeVisible();
 await expect(page.getByText('Verrouillée').first()).toBeVisible();
 await page.goto(base+'/thales');
 await expect(page.getByRole('heading',{name:'Leçon verrouillée'})).toBeVisible();
 await page.goto(base+'/calcul-litteral');
 await page.getByRole('button',{name:'Exercices'}).click();
 await page.getByRole('textbox',{name:"Réponse à l'exercice"}).fill('x+14');
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('Bien joué')).toBeVisible();
 await page.getByRole('button',{name:'Voir mon bilan'}).click();
 await expect(page.getByRole('heading',{name:'Leçon terminée'})).toBeVisible();
 await page.getByRole('link',{name:'Leçon suivante'}).click();
 await expect(page).toHaveURL(/\/mathematiques\/thales/);
 await expect(page.getByRole('heading',{name:'Propriétés de Thalès dans un triangle'})).toBeVisible();
 await page.reload();
 await expect(page.getByRole('heading',{name:'Propriétés de Thalès dans un triangle'})).toBeVisible();
 await page.goto(base+'/racines-carrees');
 await expect(page.getByRole('heading',{name:'Leçon verrouillée'})).toBeVisible();
 await page.goto(base+'/calcul-litteral?mode=library');
 await expect(page.getByRole('heading',{name:'Calcul littéral'})).toBeVisible();
 await page.goto(base);
 await expect(page.getByText('Refaire librement ↻')).toBeVisible();
});
test('clavier contextuel et calculatrice restent utilisables',async({page})=>{
 await page.goto(base+'/calcul-litteral');
 await page.getByRole('button',{name:'Exercices'}).click();
 await page.getByRole('button',{name:'Insérer x'}).click();
 await expect(page.getByRole('textbox',{name:"Réponse à l'exercice"})).toHaveValue('x');
 await page.getByRole('button',{name:'Ouvrir la calculatrice'}).click();
 await expect(page.getByText('⠿ Calculatrice')).toBeVisible();
 await page.getByRole('button',{name:'Masquer la calculatrice'}).click();
 await expect(page.getByRole('button',{name:'Ouvrir la calculatrice'})).toBeVisible();
});
test('matière: route future interdite et anciennes leçons accessibles',async({page})=>{
 await page.goto('/matiere/physique-chimie');
 const links=page.locator('.courseGrid a');
 await expect(links).toHaveCount(1);
 await page.goto('/matiere/physique-chimie/les-forces');
 await expect(page.getByRole('heading',{name:'Leçon verrouillée'})).toBeVisible();
});

test('physique-chimie: première leçon accessible en mode guidé et bibliothèque',async({page})=>{
 for(const mode of ['guided','library']){
  const response=await page.goto('/matiere/physique-chimie/masse-et-poids-d-un-corps?mode='+mode);
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading',{name:'Masse et poids d’un corps'})).toBeVisible();
 }
});

test('évaluation enrichie : doubles clics, bilan vérifié et progression', async ({page}) => {
 await page.goto('/matiere/physique-chimie/masse-et-poids-d-un-corps');
 await page.getByRole('button', {name:'Je me teste'}).click();
 const doubleClick = async (name: string) => {
  await page.getByRole('button', {name, exact:true}).evaluate((button: HTMLButtonElement) => { button.click(); button.click(); });
 };
 await expect(page.getByRole('button', {name:'Vérifier ma réponse'})).toBeDisabled();
 await expect(page.getByRole('button', {name:'Activer Qwen (modèle portable)'})).toBeVisible();
 await page.getByRole('textbox', {name:"Réponse à l'exercice"}).fill('40 N');
 await doubleClick('Vérifier ma réponse');
 await expect(page.getByText('✓ Bonne réponse', {exact:true})).toBeVisible();
 await page.getByRole('textbox', {name:"Réponse à l'exercice"}).fill('999');
 await expect(page.getByRole('textbox', {name:"Réponse à l'exercice"})).toHaveValue('40 N');
 await doubleClick('Question suivante →');
 await expect(page.getByText('ENTRAÎNEMENT · 2/2', {exact:false})).toBeVisible();
 await page.getByRole('radio', {name:'Vrai', exact:true}).check();
 await doubleClick('Vérifier ma réponse');
 await doubleClick('Voir mon bilan →');
 await expect(page.getByText('2 réponse(s) correcte(s) vérifiée(s) sur 2.', {exact:true})).toBeVisible();
 await page.getByRole('button', {name:'Terminer la leçon et continuer →'}).click();
 await expect(page).toHaveURL(/\/matiere\/physique-chimie\/les-forces/);
 await expect(page.getByRole('heading', {name:'Leçon verrouillée'})).toHaveCount(0);
});

test('évaluation enrichie : une erreur ne déverrouille pas la leçon suivante', async ({page}) => {
 await page.goto('/matiere/physique-chimie/masse-et-poids-d-un-corps');
 await page.getByRole('button', {name:'Je me teste'}).click();
 await page.getByRole('textbox', {name:"Réponse à l'exercice"}).fill('999');
 await page.getByRole('button', {name:'Vérifier ma réponse'}).click();
 await expect(page.getByRole('button', {name:'Question suivante →'})).toBeEnabled();
 await page.getByRole('button', {name:'Question suivante →'}).click();
 await page.getByRole('radio', {name:'Vrai', exact:true}).check();
 await page.getByRole('button', {name:'Vérifier ma réponse'}).click();
 await page.getByRole('button', {name:'Voir mon bilan →'}).click();
 await expect(page.getByRole('button', {name:'Terminer la leçon et continuer →'})).toHaveCount(0);
 await page.getByRole('button', {name:'Recommencer les exercices ↻'}).click();
 await expect(page.getByRole('textbox', {name:"Réponse à l'exercice"})).toHaveValue('');
 await page.getByRole('textbox', {name:"Réponse à l'exercice"}).fill('40 N');
 await page.getByRole('button', {name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('✓ Bonne réponse', {exact:true})).toBeVisible();
 await page.goto('/matiere/physique-chimie/les-forces');
 await expect(page.getByRole('heading', {name:'Leçon verrouillée'})).toBeVisible();
});

test('conseil IA sur exercice actuel, source visible et aucun déverrouillage LLM', async ({page}) => {
 await page.addInitScript(() => {
  (window as any).__judgeCalls = 0;
  (window as any).LanguageModel = {availability:async()=> 'available',create:async()=>({prompt:async()=>{
   (window as any).__judgeCalls++;
   await new Promise(resolve=>setTimeout(resolve,150));
   return JSON.stringify({verdict:'correct',confidence:1,matchedCriteria:[],feedback:'Avis simulé : utilise la relation du cours.'});
  }})};
 });
 await page.goto('/matiere/physique-chimie/masse-et-poids-d-un-corps');
 await page.getByRole('button',{name:'Je me teste'}).click();
 await page.getByRole('button',{name:'Activer l’IA native',exact:true}).click();
 await page.getByRole('textbox',{name:"Réponse à l'exercice"}).fill('999');
 await page.getByRole('button',{name:'Vérifier ma réponse'}).evaluate((button:HTMLButtonElement)=>{button.click();button.click();});
 expect(await page.evaluate(()=>(window as any).__judgeCalls)).toBe(0);
 await expect(page.getByRole('button',{name:'Question suivante →'})).toBeEnabled();
 await page.getByRole('button',{name:'Demander un conseil à l’IA native',exact:true}).click();
 await expect(page.getByText('IA native utilisée · conseil local',{exact:true})).toBeVisible();
 await expect(page.getByText('Correction par règles',{exact:true})).toBeVisible();
 await expect(page.getByText('Qwen utilisé · conseil local',{exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>(window as any).__judgeCalls)).toBe(1);
 await page.getByRole('button',{name:'Question suivante →'}).click();
 await page.getByRole('radio',{name:'Vrai',exact:true}).check();
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('Qwen non utilisé : cette question est corrigée par règles.',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>(window as any).__judgeCalls)).toBe(1);
 await page.getByRole('button',{name:'Voir mon bilan →'}).click();
 await expect(page.getByRole('button',{name:'Terminer la leçon et continuer →'})).toHaveCount(0);
});

test('programme : chat accessible au clavier et règles utilisables sans modèle',async({page})=>{
 await page.goto('/programme/physique-chimie/masse-et-poids-d-un-corps');
 const discussion=page.getByText('Discuter avec Qwen',{exact:true});
 await discussion.focus();
 await discussion.press('Enter');
 await expect(page.getByRole('textbox',{name:'Ta question à Qwen'})).toBeVisible();
 await page.getByRole('textbox',{name:'Ta question à Qwen'}).fill('Explique la masse.');
 await expect(page.getByRole('button',{name:'Rechercher une réponse dans le cours',exact:true})).toBeEnabled();
 await page.getByRole('textbox',{name:"Réponse à l'exercice"}).fill('40 N');
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('Correction par règles',{exact:true})).toBeVisible();
 await expect(page.getByText('Qwen non utilisé : aucun conseil demandé.',{exact:false})).toBeVisible();
});

test('Qwen : repli visible si le moteur échoue',async({page})=>{
 await page.addInitScript(()=>{(window as any).LanguageModel={availability:async()=> 'available',create:async()=>({prompt:async()=>{throw Error('offline')}})};});
 await page.goto('/programme/physique-chimie/masse-et-poids-d-un-corps');
 await page.getByRole('button',{name:'Activer l’IA native',exact:true}).click();
 await page.getByRole('textbox',{name:"Réponse à l'exercice"}).fill('40 N');
 await page.getByRole('button',{name:'Vérifier ma réponse'}).click();
 await expect(page.getByText('✓ Bonne réponse',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Demander un conseil à l’IA native',exact:true}).click();
 await expect(page.getByText('repli sur les règles.',{exact:false})).toBeVisible();
 await expect(page.getByRole('button',{name:'Question suivante →'})).toBeEnabled();
});

test('Qwen : affichage desktop, tablette et mobile sans débordement',async({page})=>{
 for(const width of [1440,768,390,320]){
  await page.setViewportSize({width,height:1000});
  await page.goto('/programme/physique-chimie/masse-et-poids-d-un-corps');
  const summary=page.getByText('Discuter avec Qwen',{exact:true});
  await summary.click();
  const field=page.getByRole('textbox',{name:'Ta question à Qwen'});
  await field.scrollIntoViewIfNeeded();
  await expect(field).toBeVisible();
  await field.fill('Explique cette leçon simplement.');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  expect(await page.locator('.qwenChat').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  await page.screenshot({path:`test-results/qwen-${width}.png`});
  if(width===390) await page.locator('.qwenChat').screenshot({path:'test-results/qwen-chat.png'});
 }
});
