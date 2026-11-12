import {test,expect,type Page} from '@playwright/test';
import {spanishQuestions,SPANISH_PRACTICE_KEY} from '../../lib/spanish-practice';
const route='/espagnol/entrainement';
async function fillPart(page:Page,part:string){for(const question of spanishQuestions.filter(q=>q.section===part)){const field=page.getByTestId(question.id);if(question.options)await field.getByRole('radio',{name:question.answer as string,exact:true}).check();else await field.getByRole('textbox').fill(question.answer as string);}}

test('espagnol: sujet original local, correction complète, rédaction non validée et historique sans progression',async({page})=>{
 await page.goto(route);await expect(page.getByText('Un entraînement, pas une annale officielle',{exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Un exemple possible',exact:true})).toHaveCount(0);
 await fillPart(page,'Compréhension');await page.getByRole('button',{name:'2. Langue',exact:true}).click();await fillPart(page,'Langue');
 await page.getByTestId('es01-l12').getByRole('textbox').fill('que');
 await page.getByRole('button',{name:'3. Rédaction',exact:true}).click();await page.getByRole('textbox',{name:'Ta rédaction en espagnol',exact:true}).fill('¡Hola, Lucía! Me llamo Awa. Me gusta leer. Estoy contenta porque aprendo español.');
 for(const checkbox of await page.getByRole('checkbox').all())await checkbox.check();
 await page.getByRole('button',{name:'Terminer et consulter la correction',exact:true}).evaluate((button:HTMLButtonElement)=>{button.click();button.click();});
 await expect(page.getByRole('heading',{name:'19/20 réponses fermées correctes',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Rédaction : comparaison guidée, sans note automatique',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Un exemple possible',exact:true})).toBeVisible();
 const history=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!),SPANISH_PRACTICE_KEY);
 expect(history.attempts).toHaveLength(1);expect(history.attempts[0].score).toBe(19);expect(history.attempts[0].total).toBe(20);expect(history.attempts[0].writing).toContain('Me llamo Awa');
 expect(await page.evaluate(()=>localStorage.getItem('bepc-progress-v2'))).toBeNull();
 await expect(page.getByRole('link',{name:'Revoir la leçon associée →',exact:true})).toHaveCount(20);
 await page.getByRole('button',{name:'Recommencer cet entraînement',exact:true}).click();await expect(page.getByRole('heading',{name:'Un sujet original pour t’entraîner',exact:true})).toBeVisible();
 expect((await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!),SPANISH_PRACTICE_KEY)).attempts).toHaveLength(1);
});

test('espagnol: brouillon repris après fermeture et absence de réseau externe',async({page})=>{
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.goto(route);await page.getByTestId('es01-c1').getByRole('radio',{name:'En Bouaké.',exact:true}).check();
 await page.getByRole('button',{name:'3. Rédaction',exact:true}).click();await page.getByRole('textbox',{name:'Ta rédaction en espagnol',exact:true}).fill('Mi borrador sin Internet.');
 await expect(page.getByRole('status')).toContainText('Brouillon enregistré');await page.reload();await expect(page.getByRole('status')).toContainText('Brouillon repris');
 await expect(page.getByTestId('es01-c1').getByRole('radio',{name:'En Bouaké.',exact:true})).toBeChecked();
 await page.getByRole('button',{name:'3. Rédaction',exact:true}).click();await expect(page.getByRole('textbox',{name:'Ta rédaction en espagnol',exact:true})).toHaveValue('Mi borrador sin Internet.');
 await page.getByRole('textbox',{name:'Ta rédaction en espagnol',exact:true}).fill('');await page.getByRole('textbox',{name:'Ta rédaction en espagnol',exact:true}).focus();await page.getByRole('button',{name:'Insérer ñ',exact:true}).click();await expect(page.getByRole('textbox',{name:'Ta rédaction en espagnol',exact:true})).toHaveValue('ñ');
});

test('espagnol: données endommagées ou quota signalés et largeur mobile sans débordement',async({page})=>{
 await page.goto(route);await page.evaluate(key=>localStorage.setItem(key,'{broken'),SPANISH_PRACTICE_KEY);await page.reload();await expect(page.locator('section [role=alert]')).toContainText('endommagés');
 await page.getByTestId('es01-c1').getByRole('radio',{name:'En Bouaké.',exact:true}).check();await expect.poll(()=>page.evaluate(key=>localStorage.getItem(key),SPANISH_PRACTICE_KEY)).toBe('{broken');
 await page.evaluate(key=>localStorage.removeItem(key),SPANISH_PRACTICE_KEY);await page.reload();
 await page.evaluate(key=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(name,value){if(name===key)throw new DOMException('quota','QuotaExceededError');original.call(this,name,value);};},SPANISH_PRACTICE_KEY);
 await page.getByTestId('es01-c1').getByRole('radio',{name:'En Bouaké.',exact:true}).check();await expect(page.locator('section [role=alert]')).toContainText('plein');
 for(const width of [1440,768,390]){await page.setViewportSize({width,height:1000});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.screenshot({path:`test-results/spanish-practice-${width}.png`});}
});
