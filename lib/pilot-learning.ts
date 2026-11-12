import type { RichLesson, TestItem } from './rich-lessons';
export const PILOT_UNITS = [
  { subject: 'physique-chimie', lesson: 'masse-et-poids-d-un-corps', title: 'Masse et poids d’un corps' },
  { subject: 'mathematiques', lesson: 'calcul-litteral', title: 'Calcul littéral' },
  { subject: 'francais', lesson: 'le-texte-argumentatif', title: 'Le texte argumentatif' },
] as const;
export type CoursePassage = { id: string; subject: string; lesson: string; title: string; section: string; text: string; fingerprint: string };
export function isPilotLesson(lesson: Pick<RichLesson, 'subject' | 'id'>) { return PILOT_UNITS.some(unit => unit.subject === lesson.subject && unit.lesson === lesson.id); }
export function courseFingerprint(text: string) { let hash = 2166136261; for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619); return (hash >>> 0).toString(16); }
export function buildPilotPassages(lessons: RichLesson[]): CoursePassage[] {
  return lessons.filter(isPilotLesson).flatMap(lesson => {
    const sections = [
      ['simple', 'Comprendre', lesson.simple], ['detailed', 'Approfondir', lesson.detailed],
      ['memory', 'À retenir', lesson.memoryTip], ['example', 'Exemple guidé', lesson.workedSteps.join('\n')],
      ['errors', 'Erreurs fréquentes', lesson.commonErrors.map(item => item.error + '\n' + item.fix).join('\n')],
      ['prerequisites', 'Prérequis', lesson.prerequisites.join(' · ')],
    ];
    return sections.filter(([, , text]) => text.trim()).map(([key, section, text]) => ({ id: lesson.subject + ':' + lesson.id + ':' + key, subject: lesson.subject, lesson: lesson.id, title: lesson.title, section, text, fingerprint: courseFingerprint(text) }));
  });
}
const stop = new Set('a au aux avec ce ces cette dans de des du elle en est et il la le les leur leurs ma mes mon ne nous on ou par pas pour que quel quelle quelles quels qui sa se ses son sur tu un une vos votre vous explique moi peux peut comment pourquoi quoi cours donne donner dis dire montre montrer aide aider merci bonjour svp simplement brièvement brievement'.split(' '));
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const synonyms: Record<string, string[]> = { unite: ['kg', 'newtons', 'kilogrammes'], unites: ['kg', 'newtons', 'kilogrammes'], newton: ['newtons', 'poids'], kilogramme: ['kilogrammes', 'masse'], factoriser: ['factoriser', 'facteur'], factorisation: ['factoriser', 'facteur'], distributivite: ['distribuer', 'developper', 'distributivite'], developper: ['developper', 'distribuer'], developpement: ['developper', 'distribuer'], these: ['these', 'argumentation'], convaincre: ['argumentation', 'arguments'] };
function tokens(text: string) { return Array.from(new Set((normalize(text).match(/[a-z0-9]+/g) || []).filter(word => (word.length >= 2 || /^[pmgxn]$/.test(word)) && !stop.has(word)))); }
export function searchPilotPassages(passages: CoursePassage[], query: string, options: { lesson?: string; subject?: string; limit?: number; preferredLesson?: string } = {}): CoursePassage[] {
  const words = tokens(query.slice(0, 1200));
  if (!words.length) return [];
  const requestWords = new Set(['exemple', 'exemples', 'propriete', 'definition', 'methode', 'calcul', 'valeur', 'resultat', 'notion', 'concept']);
  const hasTopic = words.some(word => !requestWords.has(word));
  const matchesTerm = (token: string, word: string) => (synonyms[word] || [word]).some(term => token === term || (term.length >= 5 && token.startsWith(term.slice(0, -1))));
  const rarity = new Map(words.map(word => [word, 1 + Math.log(1 + passages.length / (1 + passages.filter(p => tokens(p.text).some(token => matchesTerm(token, word))).length))]));
  return passages.filter(p => (!options.lesson || p.lesson === options.lesson) && (!options.subject || p.subject === options.subject)).map(p => {
    const body = tokens(p.text), title = tokens(p.title);
    let bodyHits = 0;
    const score = words.reduce((sum, word) => {
      const matches = (token: string) => matchesTerm(token, word);
      const hit = body.some(matches);
      if (hit) bodyHits++;
      return sum + ((hit ? 3 : 0) + (title.some(matches) ? 1 : 0)) * (rarity.get(word) || 1) * (hasTopic && requestWords.has(word) ? 0.2 : 1);
    }, 0);
    return { passage: p, score: score > 0 && bodyHits > 0 ? score + (p.lesson === options.preferredLesson ? 0.4 : 0) : 0 };
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score || a.passage.id.localeCompare(b.passage.id)).slice(0, options.limit ?? 4).map(item => item.passage);
}
export function groundPilotQuery(passages: CoursePassage[], query: string, preferredLesson?: string) {
  const sources: CoursePassage[] = [];
  let context = '';
  for (const source of searchPilotPassages(passages, query, { preferredLesson, limit: 3 })) {
    const block = '[S' + (sources.length + 1) + '] ' + source.title + ' — ' + source.section + '\n' + source.text + '\n\n';
    if (context.length + block.length > 2600) continue;
    sources.push(source); context += block;
  }
  return { sources, context };
}
export type PilotHint = { title: string; text: string; sourceId: string };
const hints: Record<string, [string, string, string]> = {
  'masse-et-poids-d-un-corps-1': ['Distingue la masse de la force appelée poids. Quelle unité convient au poids ?', 'Repère m et g, puis utilise la relation P = m × g.', 'Écris P = 4 × 10. Effectue le produit et donne le résultat dans l’unité d’une force.'],
  'masse-et-poids-d-un-corps-2': ['Pense à ce qu’il faut repérer avant de choisir une formule.', 'Une valeur seule ne suffit pas : à quelle grandeur et à quelle unité correspond-elle ?', 'Relis la proposition en te demandant si elle évite les confusions entre grandeurs et unités.'],
  'cl-mcq-1': ['Le facteur placé devant les parenthèses multiplie chaque terme.', 'Dans 2(x+5), il y a deux produits à effectuer.', 'Écris 2 × x + 2 × 5, puis compare avec les choix.'],
  'cl-fill-1': ['Le nombre 4 multiplie aussi le terme négatif.', 'Cherche le signe du produit d’un nombre positif par un nombre négatif.', 'Calcule 4 × (−3), puis complète l’expression.'],
  'cl-tf-1': ['On additionne seulement des termes de même nature.', 'Les deux termes comportent-ils la même lettre à la même puissance ?', 'Additionne les coefficients de x, puis compare avec la proposition.'],
  'cl-short-1': ['Distribue chaque facteur à tous les termes de sa parenthèse.', 'Attention au facteur −2 : il multiplie x mais aussi −1.', 'Commence par 3x + 12 − 2x + 2. Regroupe ensuite les termes en x et les nombres.'],
  'cl-short-2': ['Factoriser consiste à faire apparaître un facteur commun.', 'Cherche un nombre qui divise 6 et 9, ainsi qu’une lettre présente dans les deux termes.', 'Tu peux mettre 3x en facteur. Divise chaque terme initial par 3x pour compléter la parenthèse.'],
  'le-texte-argumentatif-1': ['Distingue une opinion de la raison qui permet de la défendre.', 'Après une opinion, pose la question « pourquoi ? ». Quel rôle joue la réponse ?', 'Complète mentalement : « Un argument sert à donner une raison pour défendre ou justifier… ».'],
  'le-texte-argumentatif-2': ['Demande-toi ce que la consigne exige de produire.', 'Une réponse correcte mais hors sujet répond-elle à la tâche demandée ?', 'Relis les mots « respecter précisément la consigne » et compare avec la méthode du cours.'],
};
export function pilotHints(lesson: RichLesson, test: TestItem): PilotHint[] {
  if (!isPilotLesson(lesson) || !hints[test.id]) return [];
  return hints[test.id].map((text, index) => ({ title: ['Notion à repérer', 'Méthode', 'Début de démarche'][index], text, sourceId: lesson.subject + ':' + lesson.id + ':' + (index === 2 ? 'example' : 'simple') }));
}
export function pilotReviewPoint(lesson: RichLesson, test: TestItem, response: string): string {
  if (lesson.id === 'masse-et-poids-d-un-corps' && test.id.endsWith('-1') && /\bkg\b|kilogramme/i.test(response)) return 'Unité du poids : kg et N';
  if (lesson.id === 'calcul-litteral') return test.id === 'cl-short-2' ? 'Facteur commun' : test.id === 'cl-tf-1' ? 'Termes de même nature' : 'Distributivité et signes';
  if (lesson.id === 'le-texte-argumentatif') return test.id.endsWith('-1') ? 'Rôle de l’argument' : 'Respect de la consigne';
  return 'Grandeurs, unités et méthode';
}

export function pilotConversationQuery(question: string, previousQuestion: string) {
  // Reuse context only for explicit short follow-ups, not for a new topic starting with “comment”.
  return previousQuestion && /^(pourquoi|comment|et ensuite|explique encore|plus simple|un exemple|donne[- ]moi un exemple)[?.!\s]*$/i.test(question.trim()) ? previousQuestion + ' ' + question : question;
}

export function pilotRuleReply(question: string, sources: CoursePassage[]): string | null {
  const q = normalize(question);
  const physics = sources.some(source => source.subject === 'physique-chimie' && source.lesson === 'masse-et-poids-d-un-corps');
  const massValue = q.match(/\bm\s*=\s*(\d+(?:[.,]\d+)?)\s*kg\b/);
  const gravityValue = q.match(/\bg\s*=\s*(\d+(?:[.,]\d+)?)\s*n\s*\/\s*kg\b/);
  if (physics && massValue && gravityValue && /poids|p\s*=|p\s*\?/.test(q)) {
    const mass = Number(massValue[1].replace(',', '.')), gravity = Number(gravityValue[1].replace(',', '.'));
    if (mass > 0 && gravity > 0 && mass <= 1e6 && gravity <= 100) {
      const method = 'Le cours donne P = m × g. Remplace m par ' + mass + ' kg et g par ' + gravity + ' N/kg, puis multiplie. Le résultat du poids s’exprime en newtons (N).';
      return /sans.*(?:resultat|reponse)|ne.*donne.*(?:resultat|reponse)/.test(q) ? method : method + ' Calcul par règles : ' + mass + ' × ' + gravity + ' = ' + Number((mass * gravity).toPrecision(12)) + ' N.';
    }
  }
  // Narrow, explicit facts supported by the physics unit. No free-text answer grading here.
  if (!/unite|mesur\w*\s+en\b/.test(q) || /volumique|molaire|atomique|densite|quantite de matiere/.test(q) || !sources.some(source => source.subject === 'physique-chimie' && source.lesson === 'masse-et-poids-d-un-corps')) return null;
  const weight = /\bpoids\b/.test(q), mass = /\bmasse\b/.test(q);
  if (weight && mass) return 'La masse se mesure en kilogrammes (kg). Le poids est une force et se mesure en newtons (N).';
  if (weight) return 'Le poids est une force : il se mesure en newtons (N).';
  if (mass) return 'La masse se mesure en kilogrammes (kg).';
  return null;
}
