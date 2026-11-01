import assert from 'node:assert/strict';
import { orderAnswerMatches } from '../lib/order-answer.mjs';

const expected = ['thèse', 'argument', 'exemple', 'conclusion'];
assert.equal(orderAnswerMatches(expected, 'thèse → argument → exemple → conclusion'), true);
assert.equal(orderAnswerMatches(expected, 'these, argument, exemple, conclusion'), true);
assert.equal(orderAnswerMatches(expected, 'argument, thèse, exemple, conclusion'), false);
assert.equal(orderAnswerMatches(expected, 'thèse, argument, conclusion'), false);
assert.equal(orderAnswerMatches(expected, ''), false);
console.log('Ordered answer gate OK · 5 assertions');
