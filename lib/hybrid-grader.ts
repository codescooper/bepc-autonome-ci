import type { TestItem } from './rich-lessons';
import { evaluateAnswer } from './evaluation';
import { matchesAcceptedPhrase } from './rubric-match.mjs';

export type Criterion = { id: string; label: string; weight: number; acceptedPhrases: string[] };
export type Rubric = { questionId: string; criteria: Criterion[]; forbiddenClaims?: string[]; minConfidence: number };
export type LocalJudgeResult = { verdict: 'correct' | 'partial' | 'incorrect' | 'uncertain'; confidence: number; matchedCriteria: string[]; feedback: string; provider: string };
export type LocalJudge = (input: { question: string; answer: string; reference: string; rubric: Rubric; context?: string }) => Promise<LocalJudgeResult>;
export type AIAdvice = { status: 'used' | 'failed' | 'disabled' | 'not-applicable'; feedback?: string; provider?: string };
export type HybridResult = { status: 'correct' | 'partial' | 'incorrect' | 'review'; confidence: number; feedback: string; source: 'rules' | 'fallback'; matchedCriteria: string[]; ai?: AIAdvice };
const clean = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function gradeByRules(test: TestItem, response: string, rubric?: Rubric): HybridResult {
  const base = evaluateAnswer(test, response);
  if (!response.trim()) return { status: 'incorrect', confidence: 1, feedback: 'Écris ta réponse avant de vérifier.', source: 'rules', matchedCriteria: [] };
  if (base.status === 'correct') return { status: 'correct', confidence: 1, feedback: base.explanation, source: 'rules', matchedCriteria: [] };
  if (base.status === 'incorrect' && (base.deterministic || (test.type !== 'short' && test.type !== 'order'))) return { status: 'incorrect', confidence: 1, feedback: base.explanation, source: 'rules', matchedCriteria: [] };
  if (!rubric?.criteria.length) return { status: 'review', confidence: 0, feedback: 'La réponse ne correspond pas à la référence. Compare-la à la correction ; aucune grille détaillée ne permet de valider automatiquement une reformulation.', source: 'fallback', matchedCriteria: [] };
  const text = clean(response);
  if (rubric.forbiddenClaims?.some(claim => text.includes(clean(claim)))) return { status: 'review', confidence: 0, feedback: 'Une affirmation semble contredire le cours. Relis la correction.', source: 'rules', matchedCriteria: [] };
  const matched = rubric.criteria.filter(c => c.acceptedPhrases.some(phrase => matchesAcceptedPhrase(response, phrase))).map(c => c.id);
  const weight = rubric.criteria.reduce((sum, c) => sum + c.weight, 0);
  const score = rubric.criteria.filter(c => matched.includes(c.id)).reduce((sum, c) => sum + c.weight, 0) / Math.max(weight, 1);
  if (score === 1) return { status: 'correct', confidence: 0.95, feedback: 'Tous les critères attendus sont présents.', source: 'rules', matchedCriteria: matched };
  return { status: score > 0 ? 'partial' : 'review', confidence: score, feedback: score > 0 ? 'Certains éléments sont présents. Complète ta réponse en suivant la correction.' : 'Compare ta réponse aux critères attendus.', source: 'fallback', matchedCriteria: matched };
}

export async function gradeHybrid(test: TestItem, response: string, rubric?: Rubric, judge?: LocalJudge, context?: string): Promise<HybridResult> {
  const result = gradeByRules(test, response, rubric);
  if (!response.trim() || !['short', 'order'].includes(test.type)) return { ...result, ai: { status: 'not-applicable' } };
  if (!judge) return { ...result, ai: { status: 'disabled' } };
  // Empty advisory criteria connect current exercises without inventing validated rubrics.
  // The model never changes the deterministic score or unlocks a lesson.
  const advisoryRubric = rubric ?? { questionId: test.id, criteria: [], minConfidence: 0.9 };
  try {
    const advice = await judge({ question: test.prompt, answer: response, reference: (Array.isArray(test.answer) ? test.answer.join(' → ') : test.answer) + '\nExplication : ' + test.explanation, rubric: advisoryRubric, context });
    if (!advice.feedback?.trim() || !Number.isFinite(advice.confidence) || advice.confidence < 0 || advice.confidence > 1 || !['correct', 'partial', 'incorrect', 'uncertain'].includes(advice.verdict) || !Array.isArray(advice.matchedCriteria) || !advice.matchedCriteria.every(id => advisoryRubric.criteria.some(c => c.id === id))) throw new Error('Avis invalide');
    return { ...result, ai: { status: 'used', feedback: advice.feedback.trim().slice(0, 1000), provider: advice.provider } };
  } catch {
    return { ...result, ai: { status: 'failed' } };
  }
}
