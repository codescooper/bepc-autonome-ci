import assert from 'node:assert/strict';
import { recordAssessment } from '../lib/assessment-result.mjs';

assert.equal(recordAssessment('incorrect', null, true), 'incorrect', 'self-assessment cannot override a wrong answer');
assert.equal(recordAssessment('manual', 'partial', true), 'partial', 'partial grading remains partial');
assert.equal(recordAssessment('manual', 'review', true), 'self_evaluated', 'self-assessed answers stay distinct');
assert.equal(recordAssessment('manual', null, false), 'review', 'unverified answers need review');
assert.equal(recordAssessment('manual', 'correct', false), 'correct', 'full-criteria grading may count as correct');
assert.equal(recordAssessment('correct', null, false), 'correct', 'deterministic exact matches remain correct');
console.log('Assessment result gate OK · 6 assertions');
