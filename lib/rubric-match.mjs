const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const NEGATION = new Set(['ne', 'n', 'pas', 'aucun', 'aucune', 'jamais', 'sans', 'non', 'ni']);

/** Match whole normalized phrases and reject nearby French negation cues. */
export function matchesAcceptedPhrase(answer, phrase) {
  const text = normalize(answer);
  const target = normalize(phrase);
  if (!text || !target) return false;

  let offset = 0;
  while (offset < text.length) {
    const index = text.indexOf(target, offset);
    if (index < 0) return false;
    offset = index + target.length;
    const end = index + target.length;
    const leftBoundary = index === 0 || text[index - 1] === ' ';
    const rightBoundary = end === text.length || text[end] === ' ';
    if (!leftBoundary || !rightBoundary) continue;

    const preceding = text.slice(0, index).trim().split(/\s+/).filter(Boolean).slice(-5);
    const following = text.slice(end).trim().split(/\s+/).filter(Boolean).slice(0, 2);
    if (preceding.some((word, i) => NEGATION.has(word) && preceding.length - i <= 4)) continue;
    if (following.some((word) => ['pas', 'jamais', 'aucun', 'aucune'].includes(word))) continue;
    return true;
  }
  return false;
}
