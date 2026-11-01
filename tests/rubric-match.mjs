import assert from 'node:assert/strict';
import { matchesAcceptedPhrase } from '../lib/rubric-match.mjs';

assert.equal(matchesAcceptedPhrase('La lecture enrichit mon vocabulaire.', 'vocabulaire'), true);
assert.equal(matchesAcceptedPhrase('La lecture ne développe pas mon vocabulaire.', 'vocabulaire'), false);
assert.equal(matchesAcceptedPhrase('Sans vocabulaire utile.', 'vocabulaire'), false);
assert.equal(matchesAcceptedPhrase('Une réponse directionnelle.', 'direction'), false);
assert.equal(matchesAcceptedPhrase('Point d’application : direction verticale.', 'point d application'), true);
assert.equal(matchesAcceptedPhrase('   ', 'vocabulaire'), false);
assert.equal(matchesAcceptedPhrase('une phrase', '  '), false);
console.log('Rubric phrase gate OK · 7 assertions');
