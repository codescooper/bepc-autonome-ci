import type {Rubric} from './hybrid-grader';
// First audited rubrics. Extend only after checking against teacher-reviewed answers.
export const gradingRubrics:Record<string,Rubric>={
 'f-short':{questionId:'f-short',minConfidence:0.9,criteria:[
 {id:'point',label:"Point d’application",weight:1,acceptedPhrases:["point d'application","point d application"]},
 {id:'direction',label:'Direction',weight:1,acceptedPhrases:['direction']},
 {id:'sens',label:'Sens',weight:1,acceptedPhrases:['sens']},
 {id:'intensite',label:'Intensité',weight:1,acceptedPhrases:['intensite','intensité']}
 ]},
 'ta-short':{questionId:'ta-short',minConfidence:0.95,criteria:[
 {id:'benefice',label:'Une raison explicite en faveur de la lecture',weight:1,acceptedPhrases:[
  'la lecture enrichit le vocabulaire','lire enrichit le vocabulaire',
  'la lecture améliore la compréhension','lire améliore la compréhension',
  'la lecture développe les connaissances','lire développe les connaissances',
  'la lecture développe l’imagination','lire développe l’imagination',
  'la lecture améliore l’orthographe','lire améliore l’orthographe',
  'la lecture améliore l’expression','lire améliore l’expression',
  'la lecture développe la culture générale','lire développe la culture générale'
 ]}
 ]}
};
export const rubricFor=(id:string)=>gradingRubrics[id];
