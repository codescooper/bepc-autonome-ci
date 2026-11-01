const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[−–]/g, '-').replace(/\s+/g, ' ').trim();

export function orderAnswerMatches(expected, response) {
  if (!Array.isArray(expected) || !response.trim()) return false;
  const submitted = response.split(/→|,|;|\n/).map(normalize).filter(Boolean);
  const ordered = expected.map(normalize);
  return submitted.length === ordered.length && submitted.every((item, index) => item === ordered[index]);
}
