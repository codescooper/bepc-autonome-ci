/** Only deterministic or full-criteria grading may count as correct. */
export function recordAssessment(answerStatus, rubricStatus, selfAssessed) {
  if (answerStatus === 'correct' || rubricStatus === 'correct') return 'correct';
  if (answerStatus === 'incorrect' || rubricStatus === 'incorrect') return 'incorrect';
  if (rubricStatus === 'partial') return 'partial';
  if (selfAssessed) return 'self_evaluated';
  return 'review';
}
