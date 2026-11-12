import type {TestItem} from './rich-lessons';
// Stable per question: no hydration mismatch and no positional answer pattern.
export function assessmentOptions(test:Pick<TestItem,'id'|'type'|'options'>):string[]{
 const options=[...(test.options||[])];
 if(test.type!=='mcq')return options;
 let seed=2166136261;
 for(const char of test.id)seed=Math.imul(seed^char.charCodeAt(0),16777619);
 for(let index=options.length-1;index>0;index--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const target=(seed>>>0)%(index+1);[options[index],options[target]]=[options[target],options[index]];}
 return options;
}
