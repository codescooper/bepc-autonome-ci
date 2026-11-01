export function recordAssessment(
  answerStatus: 'correct' | 'incorrect' | 'manual',
  rubricStatus: 'correct' | 'partial' | 'incorrect' | 'review' | null,
  selfAssessed: boolean,
): 'correct' | 'incorrect' | 'partial' | 'self_evaluated' | 'review';
