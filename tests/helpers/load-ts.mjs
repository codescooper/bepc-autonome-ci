import fs from 'node:fs/promises';
import ts from 'typescript';
const cache = new Map();
export async function tsURL(file) {
 const url = file instanceof URL ? file : new URL(file,import.meta.url);
 if (url.pathname.endsWith('.mjs')) return url.href;
 if(cache.has(url.href))return cache.get(url.href);
 let source=ts.transpile(await fs.readFile(url,'utf8'),{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022});
 const paths=[...new Set([...source.matchAll(/from\s+['"]([.][^'"]+)['"]/g)].map(match=>match[1]))];
 for(const path of paths){const child=new URL(/\.(ts|mjs|json)$/.test(path)?path:path+'.ts',url);source=source.replaceAll("'"+path+"'",JSON.stringify(await tsURL(child))).replaceAll('"'+path+'"',JSON.stringify(await tsURL(child)));}
 const result='data:text/javascript;base64,'+Buffer.from(source).toString('base64');cache.set(url.href,result);return result;
}
export async function importTS(relative){return import(await tsURL(new URL(relative,import.meta.url)));}
