'use client';

import { useState } from 'react';
import type { RichLesson } from '../lib/rich-lessons';
import { evaluateAnswer } from '../lib/evaluation';
import { gradeHybrid, type HybridResult } from '../lib/hybrid-grader';
import { rubricFor } from '../lib/grading-rubrics';
import { browserLocalJudge, initializeLocalAI, localAIAvailable } from '../lib/browser-local-ai';
import { recordAssessment } from '../lib/assessment-result.mjs';
import ScienceInput, { FloatingCalculator } from './ScienceTools';

type Props = { lesson: RichLesson; onComplete?: () => void };

export default function LessonAssessment({ lesson, onComplete }: Props) {
  const [aiReady, setAiReady] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [grading, setGrading] = useState(false);
  const [hybrid, setHybrid] = useState<HybridResult | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const [selfAssessed, setSelfAssessed] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  const test = lesson.tests[index];
  const done = index === lesson.tests.length - 1;
  const localAIEligible = test?.type === 'short' || test?.type === 'order';
  const localAISupported = localAIAvailable();

  const enableAI = async () => {
    setAiMessage('Initialisation…');
    try {
      await initializeLocalAI(setAiMessage);
      setAiReady(true);
    } catch (error) {
      setAiMessage(error instanceof Error ? error.message : 'Modèle local indisponible.');
      setAiReady(false);
    }
  };

  const verify = async () => {
    if (!answer.trim() || grading) return;
    setChecked(true);
    if (!localAIEligible) return;
    setGrading(true);
    try {
      setHybrid(await gradeHybrid(test, answer, rubricFor(test.id), aiReady ? browserLocalJudge : undefined));
    } finally {
      setGrading(false);
    }
  };

  const next = () => {
    const status = recordAssessment(outcome.status, hybrid?.status ?? null, selfAssessed);
    setResults((current) => [...current, status]);
    setIndex((current) => current + 1);
    setAnswer('');
    setChecked(false);
    setSelfAssessed(false);
    setHybrid(null);
  };

  if (index >= lesson.tests.length && lesson.tests.length > 0) {
    const correct = results.filter((result) => result === 'correct').length;
    const partial = results.filter((result) => result === 'partial').length;
    const selfEvaluated = results.filter((result) => result === 'self_evaluated').length;
    const toReview = results.filter((result) => result === 'review').length;
    const allCorrect = correct === results.length;
    return (
      <section className="assessmentPanel">
        <h3>Bilan de l’entraînement</h3>
        <p>{correct} réponse(s) correcte(s) vérifiée(s) sur {results.length}.</p>
        {partial > 0 && <p>{partial} réponse(s) partielle(s).</p>}
        {selfEvaluated > 0 && <p>{selfEvaluated} réponse(s) auto-évaluée(s), non comptée(s) comme correctes.</p>}
        {toReview > 0 && <p>{toReview} réponse(s) à revoir.</p>}
        <p>Ce bilan est un entraînement : il ne déverrouille pas automatiquement les leçons suivantes.</p>
        {onComplete && allCorrect && (
          <button type="button" className="primary" onClick={onComplete}>Terminer la leçon et continuer →</button>
        )}
        {onComplete && !allCorrect && <p>La leçon reste en cours : corrige les réponses non vérifiées avant de continuer.</p>}
        <button type="button" onClick={() => { setIndex(0); setResults([]); setHybrid(null); }}>
          Recommencer les exercices ↻
        </button>
      </section>
    );
  }
  if (!test) return <p>Exercices en préparation.</p>;

  const outcome = evaluateAnswer(test, answer);
  const verifiedCorrect = outcome.status === 'correct' || hybrid?.status === 'correct';
  const verifiedIncorrect = hybrid?.status === 'incorrect' || (outcome.status === 'incorrect' && !hybrid);

  return (
    <section className="assessmentPanel">
      <p className="eyebrow">ENTRAÎNEMENT · {index + 1}/{lesson.tests.length} · Niveau {test.difficulty}</p>
      <h3>{test.prompt}</h3>
      {test.options?.length ? (
        <div className="assessmentOptions">
          {test.options.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name={'assessment-' + test.id}
                value={option}
                checked={answer === option}
                disabled={checked}
                onChange={() => setAnswer(option)}
              />
              {option}
            </label>
          ))}
        </div>
      ) : (
        <ScienceInput value={answer} onChange={setAnswer} prompt={test.prompt} lesson={lesson.id} subject={lesson.subject} />
      )}
      {['mathematiques', 'physique-chimie'].includes(lesson.subject) && <FloatingCalculator />}

      <div className="assessmentAI" aria-live="polite">
        <p><strong>IA locale expérimentale :</strong> {aiReady ? 'prête' : aiMessage || 'facultative'}</p>
        <button
          type="button"
          disabled={!localAIEligible || !localAISupported || checked || aiReady}
          onClick={() => void enableAI()}
        >
          {aiReady ? 'IA locale activée' : 'Activer l’IA locale'}
        </button>
        {!localAISupported && <small>Indisponible dans ce navigateur ou sur cet appareil. La correction par critères reste active.</small>}
        {localAISupported && !localAIEligible && <small>Réservée aux réponses ouvertes et aux exercices à ordonner ; les autres réponses sont corrigées par règles.</small>}
        {aiReady && <small>Utilisée pour examiner les réponses compatibles, sans remplacer les critères de correction.</small>}
      </div>

      {!checked ? (
        <button type="button" className="primary" disabled={!answer.trim() || grading} onClick={() => void verify()}>
          Vérifier ma réponse
        </button>
      ) : (
        <div className="assessmentFeedback" aria-live="polite">
          <b>{grading ? 'Analyse en cours' : verifiedCorrect ? '✓ Bonne réponse' : hybrid?.status === 'partial' ? 'Réponse partielle' : verifiedIncorrect ? 'À revoir' : 'Correction à confirmer'}</b>
          <p><strong>Réponse attendue :</strong> {outcome.expected}</p>
          <p>{outcome.explanation}</p>
          {grading && <p>Analyse de la réponse en cours…</p>}
          {hybrid && <p><strong>Analyse par critères :</strong> {hybrid.feedback} {hybrid.status === 'correct' ? '✓' : hybrid.status === 'partial' ? '(partielle)' : '(à confirmer)'}</p>}
          {outcome.status === 'incorrect' && lesson.remediation.length > 0 && (
            <p><strong>Conseil :</strong> {(lesson.remediation.find((item) => item.errorTag === test.errorTag) || lesson.remediation[0]).action}</p>
          )}
          {outcome.status === 'manual' && !verifiedCorrect && !verifiedIncorrect && (
            <label>
              <input type="checkbox" checked={selfAssessed} disabled={grading} onChange={(event) => setSelfAssessed(event.target.checked)} />
              J’ai comparé ma réponse aux critères (auto-évaluation, non vérifiée)
            </label>
          )}
          <button type="button" disabled={grading} onClick={next}>
            {done ? 'Voir mon bilan →' : 'Question suivante →'}
          </button>
        </div>
      )}
    </section>
  );
}
