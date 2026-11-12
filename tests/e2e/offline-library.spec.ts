import {existsSync} from 'node:fs';
import {test,expect} from '@playwright/test';
test('bibliothèque locale : trois années espagnoles et PDF consultables sans requête externe',async({page})=>{
 test.skip(!existsSync('public/annales/manifest.json'),'Private PDF integration requires prepare:offline.');
 const external:string[]=[];
 await page.route('**/*',route=>{const url=new URL(route.request().url());if(url.protocol.startsWith('http')&&url.hostname!=='127.0.0.1'){external.push(url.href);return route.abort();}return route.continue();});
 await page.goto('/annales');
 await expect(page.getByText('PDF installé · disponible hors ligne',{exact:true})).toHaveCount(10);
 await page.getByRole('combobox',{name:'Matière',exact:true}).selectOption('espagnol');
 await expect(page.locator('.annalesList article')).toHaveCount(3);
 for(const year of ['2023','2024','2025']){
  await page.getByRole('combobox',{name:'Année',exact:true}).selectOption(year);
  const link=page.getByRole('link',{name:'Ouvrir le sujet PDF'});
  await expect(link).toHaveAttribute('href',new RegExp('^/annales/ci-bepc-'+year+'-espagnol-'));
  const href=await link.getAttribute('href');const response=await page.request.get(href!);
  expect(response.status()).toBe(200);expect(response.headers()['content-type']).toContain('application/pdf');expect((await response.body()).subarray(0,5).toString()).toBe('%PDF-');
  if(year==='2025')await expect(page.getByRole('link',{name:'Ouvrir le corrigé',exact:false})).toHaveAttribute('href',/#page=3$/);
  else await expect(page.getByRole('link',{name:'Lire la proposition de corrigé commenté hors ligne →'})).toBeVisible();
 }
 await page.reload();await expect(page.getByText('PDF installé · disponible hors ligne',{exact:true})).toHaveCount(10);
 expect(external).toEqual([]);
});
test('corrections proposées locales : réserves, références et leçons restent accessibles',async({page})=>{
 await page.route('https://**',route=>route.abort());
 for(const [year,zone,subject] of [['2023','1','espagnol'],['2024','2','espagnol'],['2025','1','edhc']]){
  await page.goto('/annales/corrections/ci-bepc-'+year+'-'+subject+'-zone'+zone);
  await expect(page.getByText('Proposition pédagogique, non officielle',{exact:true})).toBeVisible();
  const first=page.locator('.correctionSection details').first();await first.locator('summary').click();
  await expect(first.getByRole('link',{name:'Revoir la leçon correspondante →'})).toHaveAttribute('href',/^\/programme\/(espagnol|edhc)\//);
  await expect(first.getByRole('link',{name:'page 1'})).toHaveAttribute('href',/^\/annales\/.+\.pdf#page=1$/);
  if(year==='2024')await expect(page.getByText('À discuter',{exact:false}).first()).toBeVisible();
  await expect(page.getByRole('heading',{name:'Un exemple de production écrite'})).toBeVisible();
 }
});
test('installation incomplète : aucun faux badge hors ligne',async({page})=>{
 await page.route('**/annales/manifest.json',route=>route.fulfill({status:404,body:'missing'}));
 await page.goto('/annales');
 await expect(page.getByText('PDF non installé · connexion nécessaire pour la source',{exact:true})).toHaveCount(10);
 await expect(page.getByRole('link',{name:'Ouvrir le sujet PDF'})).toHaveCount(0);
 await expect(page.getByRole('link',{name:'Source du sujet (Internet)'})).toHaveCount(10);
});
