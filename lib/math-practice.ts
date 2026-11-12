import type {TestItem} from './rich-lessons';
import {evaluateAnswer} from './evaluation';

export type PracticeMode='mini'|'diagnostic';
export type PracticeQuestion=TestItem&{course:string;variable?:'x';compactExpression?:boolean};

export const mathPracticeQuestions:Record<PracticeMode,PracticeQuestion[]>={
 mini:[
  {id:'mini-developpement',type:'short',prompt:'Développe et réduis 4(x−2)+3x.',answer:'7x-8',explanation:'Distribue 4 : 4x−8+3x. Regroupe les termes en x : 7x−8.',difficulty:2,course:'calcul-litteral',compactExpression:true},
  {id:'mini-equation',type:'numeric',prompt:'Résous 5x=35. Donne la valeur de x.',answer:'7',explanation:'Divise les deux membres par 5 : x=35÷5=7.',difficulty:1,course:'equations-et-inequations-dans',variable:'x'},
  {id:'mini-racine',type:'numeric',prompt:'Calcule √81.',answer:'9',explanation:'9²=81 et une racine carrée est positive ou nulle. Donc √81=9.',difficulty:1,course:'racines-carrees'},
  {id:'mini-moyenne',type:'numeric',prompt:'Quelle est la moyenne de 10, 12 et 14 ?',answer:'12',explanation:'Additionne les trois valeurs puis divise par leur nombre : (10+12+14)÷3=36÷3=12.',difficulty:1,course:'statistique'},
  {id:'mini-volume',type:'numeric',prompt:'Une pyramide a une aire de base de 15 cm² et une hauteur de 6 cm. Calcule son volume en cm³ (écris aussi l’unité ; cm3 est accepté).',answer:'30 cm³',explanation:'V=(aire de base×hauteur)÷3=(15×6)÷3=30 cm³. Une aire est en cm² ; un volume est en cm³.',difficulty:2,course:'pyramides-et-cones'},
 ],
 diagnostic:[
  {id:'diagnostic-developpement',type:'short',prompt:'Développe 2(x+3).',answer:'2x+6',explanation:'Multiplie chacun des termes de la parenthèse par 2 : 2×x+2×3=2x+6.',difficulty:1,course:'calcul-litteral',compactExpression:true},
  {id:'diagnostic-equation',type:'numeric',prompt:'Résous x+4=9. Donne la valeur de x.',answer:'5',explanation:'Soustrais 4 aux deux membres : x=9−4=5.',difficulty:1,course:'equations-et-inequations-dans',variable:'x'},
  {id:'diagnostic-racine',type:'numeric',prompt:'√25 vaut ?',answer:'5',explanation:'5²=25 et √25 est positif. Donc √25=5.',difficulty:1,course:'racines-carrees'},
  {id:'diagnostic-triangle',type:'numeric',prompt:'Dans un triangle rectangle dont les côtés mesurent 3, 4 et 5, quelle est la longueur de l’hypoténuse ?',answer:'5',explanation:'L’hypoténuse est le côté opposé à l’angle droit et le plus long côté du triangle rectangle : ici 5.',difficulty:1,course:'triangle-rectangle'},
  {id:'diagnostic-moyenne',type:'numeric',prompt:'Quelle est la moyenne de 6, 8 et 10 ?',answer:'8',explanation:'(6+8+10)÷3=24÷3=8.',difficulty:1,course:'statistique'},
 ],
};

export function gradePracticeQuestion(question:PracticeQuestion,response:string){
 let submitted=response;
 if(question.compactExpression)submitted=submitted.replace(/\s/g,'');
 if(question.variable)submitted=submitted.replace(/^\s*x\s*=\s*/i,'');
 return evaluateAnswer(question,submitted);
}

export function correctPractice(questions:PracticeQuestion[],answers:string[]){
 return questions.map((question,index)=>({question,response:answers[index]||'',evaluation:gradePracticeQuestion(question,answers[index]||'')}));
}
