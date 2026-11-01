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
 await expect(page.getByRole('button', {name:'Installer le modèle portable (WebGPU)'})).toBeVisible();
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
