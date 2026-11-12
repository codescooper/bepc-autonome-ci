import type {TestItem} from './rich-lessons';
import {orderAnswerMatches} from './order-answer.mjs';
export type Evaluation={status:'correct'|'incorrect'|'manual';expected:string;explanation:string;deterministic?:boolean};
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim().replace(/[−–]/g,'-').replace(/,/g,'.');
// Match a complete value and its explicitly declared unit. Never discard an
// arbitrary suffix: 50 kg must not validate a weight expected in newtons.
const unitAliases:Record<string,string>={n:'n',newton:'n',newtons:'n',kg:'kg',kilogramme:'kg',kilogrammes:'kg',cm:'cm','cm³':'cm³',cm3:'cm³','cm^3':'cm³',m:'m',metre:'m',metres:'m',j:'j',joule:'j',joules:'j',w:'w',watt:'w',watts:'w',v:'v',volt:'v',volts:'v',a:'a',ampere:'a',amperes:'a',s:'s',seconde:'s',secondes:'s',h:'h',heure:'h',heures:'h',wh:'wh',kwh:'kwh',kw:'kw','ω':'ohm',ohm:'ohm',ohms:'ohm'};
function quantity(value:string){
  const match=normalize(value).match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*([a-zω][a-zω0-9³²^]*|)$/);
  if(!match)return null;
  const number=Number(match[1]),rawUnit=match[2],unit=rawUnit?unitAliases[rawUnit]:'';
  return Number.isFinite(number)&&unit!==undefined?{number,unit}:null;
}
export function evaluateAnswer(test:TestItem,response:string):Evaluation{
  const expected=Array.isArray(test.answer)?test.answer.join(' → '):test.answer;
  const explanation=test.explanation;
  const normalizeResponse = test.locale === 'es' ? (value:string) => value.normalize('NFC').toLowerCase().replace(/\s+/g,' ').trim().replace(/[−–]/g,'-') : normalize;
  if(!response.trim())return{status:'incorrect',expected,explanation:'Saisis une réponse avant de vérifier.'};
  if(test.type==='order')return{status:orderAnswerMatches(Array.isArray(test.answer)?test.answer:[],response)?'correct':'incorrect',expected,explanation};
  if(test.type==='short'&&/reponse ouverte|open answer/i.test(normalize(expected)))return{status:'manual',expected,explanation};
  const reference=quantity(expected);
  if(test.type==='numeric'||(test.type==='short'&&reference?.unit)){
    const submitted=quantity(response);
    const correct=!!reference&&!!submitted&&submitted.unit===reference.unit&&Math.abs(submitted.number-reference.number)<1e-8;
    return{status:correct?'correct':'incorrect',expected,explanation,deterministic:true};
  }
  const alternatives=Array.isArray(test.answer)?test.answer:[test.answer];
  return{status:alternatives.some(a=>normalizeResponse(a)===normalizeResponse(response))?'correct':'incorrect',expected,explanation};
}
