import {test,expect,type Page} from '@playwright/test';

async function answerFive(page:Page,answers:string[],method:'click'|'enter'='click'){
 for(let index=0;index<answers.length;index++){
  const input=page.getByRole('textbox',{name:'Ta réponse à la question '+(index+1),exact:true});
  await expect(input).toBeVisible();
  await input.fill(answers[index]);
  if(method==='enter'){
   await input.evaluate((element:HTMLInputElement)=>{element.form!.requestSubmit();element.form!.requestSubmit();});
  }else{
   const name=index===4?'Terminer et corriger':'Valider et continuer →';
   await page.getByRole('button',{name,exact:true}).evaluate((button:HTMLButtonElement)=>{button.click();button.click();});
  }
 }
 await expect(page.getByRole('heading',{name:'Correction de tes cinq réponses'})).toBeVisible();
}

test('mini maths : réponses conservées, volume avec unité, correction complète et nouvel essai',async({page})=>{
 await page.goto('/bepc');
 await expect(page.getByText('ne constitue pas une épreuve complète.',{exact:false})).toBeVisible();
 await expect(page.getByRole('button',{name:'Valider et continuer →',exact:true})).toBeDisabled();
 await page.getByRole('textbox',{name:'Ta réponse à la question 1',exact:true}).fill('7 x − 8');
 await page.getByRole('button',{name:'Aller à la question 2',exact:true}).click();
 await page.getByRole('textbox',{name:'Ta réponse à la question 2',exact:true}).fill('x = 7');
 await page.getByRole('button',{name:'← Précédent',exact:true}).click();
 await expect(page.getByRole('textbox',{name:'Ta réponse à la question 1',exact:true})).toHaveValue('7 x − 8');
 await answerFive(page,['7 x − 8','x = 7','9','12','30 cm²']);
 await expect(page.getByRole('heading',{name:'4/5 réponses correctes',exact:true})).toBeVisible();
 const corrections=page.getByRole('list',{name:'Correction question par question'}).locator('li');
 await expect(corrections).toHaveCount(5);
 await expect(corrections.nth(4)).toContainText('À revoir');
 await expect(corrections.nth(4)).toContainText('30 cm³');
 await expect(corrections.nth(4)).toContainText('V=(aire de base×hauteur)÷3');
 await expect(corrections.nth(4).getByRole('link')).toHaveAttribute('href','/programme/mathematiques/pyramides-et-cones');
 await expect(page.getByRole('link',{name:'Revoir le cours correspondant →'})).toHaveCount(5);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bepc-mock-maths')!).score)).toBe(4);
 await page.getByRole('button',{name:'Recommencer les cinq questions',exact:true}).click();
 await expect(page.getByRole('textbox',{name:'Ta réponse à la question 1',exact:true})).toHaveValue('');
 await answerFive(page,['7x-8','7','9','12','30 cm3'],'enter');
 await expect(page.getByRole('heading',{name:'5/5 réponses correctes',exact:true})).toBeVisible();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bepc-mock-maths')!).score)).toBe(5);
});

test('diagnostic : double validation au clavier, correction des cinq notions et reprise',async({page})=>{
 await page.goto('/diagnostic');
 await answerFive(page,['2x+6','x = 5','5','3','8'],'enter');
 await expect(page.getByRole('heading',{name:'4/5 réponses correctes',exact:true})).toBeVisible();
 const corrections=page.getByRole('list',{name:'Correction question par question'}).locator('li');
 await expect(corrections).toHaveCount(5);
 await expect(corrections.nth(3)).toContainText('À revoir');
 await expect(corrections.nth(3)).toContainText('opposé à l’angle droit');
 await expect(corrections.nth(3).getByRole('link')).toHaveAttribute('href','/programme/mathematiques/triangle-rectangle');
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bepc-diagnostic-maths')!).score)).toBe(4);
 await page.getByRole('button',{name:'Recommencer les cinq questions',exact:true}).click();
 await answerFive(page,['2x+6','5','5','5','8']);
 await expect(page.getByRole('heading',{name:'5/5 réponses correctes',exact:true})).toBeVisible();
});

test('sauvegarde indisponible : bilan et correction utilisables sans modifier la progression',async({page})=>{
 await page.addInitScript(()=>{
  const original=Storage.prototype.setItem;
  Storage.prototype.setItem=function(key:string,value:string){
   if(key==='bepc-mock-maths'||key==='bepc-diagnostic-maths')throw new DOMException('Quota full','QuotaExceededError');
   return original.call(this,key,value);
  };
 });
 for(const [route,answers] of [
  ['/bepc',['7x-8','7','9','12','30 cm³']],
  ['/diagnostic',['2x+6','5','5','5','8']],
 ] as const){
  await page.goto(route);
  await page.evaluate(()=>localStorage.setItem('bepc-progress-v2',JSON.stringify({completed:[],skills:{}})));
  await answerFive(page,[...answers]);
  await expect(page.locator('.mathFocus [role=alert]')).toContainText('sauvegarde a échoué');
  await expect(page.getByRole('heading',{name:'5/5 réponses correctes',exact:true})).toBeVisible();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bepc-progress-v2')!))).toEqual({completed:[],skills:{}});
 }
});
