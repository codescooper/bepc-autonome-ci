'use client';

import { useEffect, useRef, useState } from 'react';
import type { RichLesson } from '../lib/rich-lessons';
import {assessmentOptions} from '../lib/assessment-options';
import { evaluateAnswer } from '../lib/evaluation';
import { gradeHybrid, type HybridResult } from '../lib/hybrid-grader';
import { rubricFor } from '../lib/grading-rubrics';
import { browserLocalJudge, initializeLocalAI, localAIAvailable } from '../lib/browser-local-ai';
import { recordAssessment } from '../lib/assessment-result.mjs';
import { initializePortableAI, portableLocalJudge, portableAIBackend } from '../lib/portable-local-ai';
import QwenChat from './QwenChat';
import { usePortableAI } from '../lib/use-portable-ai';
import Link from 'next/link';
import PilotHints from './PilotHints';
import PilotSearch from './PilotSearch';
import PilotHistory from './PilotHistory';
import PilotSources from './PilotSources';
import { groundPilotQuery, isPilotLesson, pilotReviewPoint } from '../lib/pilot-learning';
import { pilotPassages } from '../lib/pilot-corpus';
import { notifyPilotHistory, savePilotAttempt } from '../lib/pilot-history';
import ScienceInput, { FloatingCalculator } from './ScienceTools';

type Props = { lesson: RichLesson; onComplete?: () => void };

export default function LessonAssessment({ lesson, onComplete }: Props) {
  const verifiedIndex = useRef<number | null>(null);
  const advancedIndex = useRef<number | null>(null);
  const initializing = useRef(false);
  const completed = useRef(false);
  const adviceVersion = useRef(0);
  const [adviceBusy, setAdviceBusy] = useState(false);
  const portable = usePortableAI();
  const portableReady = portable.status === 'ready';
  const courseContext = lesson.title + '\n' + lesson.simple + '\n' + lesson.detailed + '\n' + lesson.workedSteps.join(' → ');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiReady, setAiReady] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [grading, setGrading] = useState(false);
  const [hybrid, setHybrid] = useState<HybridResult | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const [selfAssessed, setSelfAssessed] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  const [hintLevel, setHintLevel] = useState(0);
  const [historyWarning, setHistoryWarning] = useState('');
  const pilot = isPilotLesson(lesson);
  const test = lesson.tests[index];
  const grounded = pilot && test ? groundPilotQuery(pilotPassages.filter(source => source.lesson === lesson.id && source.subject === lesson.subject), test.prompt + ' ' + lesson.title, lesson.id) : null;
  const adviceContext = grounded?.context || courseContext;
  const done = index === lesson.tests.length - 1;
  const localAIEligible = test?.type === 'short' || test?.type === 'order';
  const [localAISupported, setLocalAISupported] = useState(false);
  useEffect(() => { setLocalAISupported(localAIAvailable()); }, []);

  const enableAI = async () => {
    if (initializing.current) return;
    initializing.current = true;
    setAiBusy(true);
    setAiMessage('Initialisation…');
    try {
      await initializeLocalAI(setAiMessage);
      setAiReady(true);
      setAiMessage('IA native prête.');
    } catch (error) {
      setAiMessage(error instanceof Error ? error.message : 'Modèle local indisponible.');
      setAiReady(false);
    } finally {
      initializing.current = false;
      setAiBusy(false);
    }
  };

  const enablePortable = async () => {
    if (initializing.current) return;
    initializing.current = true;
    setAiBusy(true);
    setAiMessage('Préparation du modèle portable…');
    try {
      await initializePortableAI(setAiMessage);

    } catch (error) {
      setAiMessage(error instanceof Error ? error.message : 'Modèle portable indisponible.');
    } finally {
      initializing.current = false;
      setAiBusy(false);
    }
  };

  const verify = async () => {
    if (!test || !answer.trim() || grading || verifiedIndex.current === index) return;
    verifiedIndex.current = index;
    setChecked(true);
    setGrading(true);
    try {
      const rules = await gradeHybrid(test, answer, rubricFor(test.id));
      setHybrid(rules);
      if (pilot) {
        try {
          const history = savePilotAttempt(window.localStorage, {
            id: window.crypto.randomUUID(), date: new Date().toISOString(), subject: lesson.subject, lesson: lesson.id,
            lessonTitle: lesson.title, testId: test.id, prompt: test.prompt, response: answer.slice(0, 1200),
            expected: Array.isArray(test.answer) ? test.answer.join(' → ') : test.answer,
            status: rules.status, reviewPoint: pilotReviewPoint(lesson, test, answer), hintLevel,
            sourceIds: grounded?.sources.map(source => source.id) || [],
          });
          setHistoryWarning(history.warning);
          notifyPilotHistory();
        } catch { setHistoryWarning('Cette tentative n’a pas été enregistrée : le stockage local est indisponible.'); }
      }

    } finally {
      setGrading(false);
    }
  };

  const requestAdvice = async () => {
    if (initializing.current || grading || adviceBusy || !checked || !localAIEligible || (!portableReady && !aiReady)) return;
    initializing.current = true;
    const version = ++adviceVersion.current;
    setAdviceBusy(true);
    try {
      const result = await gradeHybrid(test, answer, rubricFor(test.id), portableReady ? portableLocalJudge : browserLocalJudge, adviceContext);
      if (version === adviceVersion.current) setHybrid(result);
    } finally { initializing.current = false; setAdviceBusy(false); }
  };

  const next = () => {
    if (!checked || grading || advancedIndex.current === index) return;
    advancedIndex.current = index;
    adviceVersion.current++;
    const status = recordAssessment(outcome.status, hybrid?.status ?? null, selfAssessed);
    setResults((current) => [...current, status]);
    setIndex((current) => current + 1);
    setAnswer('');
    setChecked(false);
    setSelfAssessed(false);
    setHybrid(null);
    setHintLevel(0);
    setHistoryWarning('');
  };

  if (index >= lesson.tests.length && lesson.tests.length > 0) {
    const correct = results.filter((result) => result === 'correct').length;
    const partial = results.filter((result) => result === 'partial').length;
    const selfEvaluated = results.filter((result) => result === 'self_evaluated').length;
    const toReview = results.filter((result) => result === 'review' || result === 'incorrect').length;
    const allCorrect = correct === results.length;
    return (
      <section className="assessmentPanel">
        <h3>Bilan de l’entraînement</h3>
        {pilot && <><Link href="/pilote">Revenir au pilote et à mes sources</Link><PilotHistory lesson={lesson.id}/></>}
        <p>{correct} réponse(s) correcte(s) vérifiée(s) sur {results.length}.</p>
        {partial > 0 && <p>{partial} réponse(s) partielle(s).</p>}
        {selfEvaluated > 0 && <p>{selfEvaluated} réponse(s) auto-évaluée(s), non comptée(s) comme correctes.</p>}
        {toReview > 0 && <p>{toReview} réponse(s) à revoir.</p>}
        <p>Ce bilan est un entraînement : il ne déverrouille pas automatiquement les leçons suivantes.</p>
        {onComplete && allCorrect && (
          <button type="button" className="primary" onClick={() => { if (!completed.current) { completed.current = true; onComplete(); } }}>Terminer la leçon et continuer →</button>
        )}
        {onComplete && !allCorrect && <p>La leçon reste en cours : corrige les réponses non vérifiées avant de continuer.</p>}
        <button type="button" onClick={() => { adviceVersion.current++; setIndex(0); setResults([]); setHybrid(null); setAnswer(''); setChecked(false); setSelfAssessed(false); verifiedIndex.current = null; advancedIndex.current = null; completed.current = false; setHintLevel(0); setHistoryWarning(''); }}>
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
      {pilot && <>
        <p className="pilotTag">Pilote local · <Link href="/pilote">Les trois unités et mon historique</Link></p>
        <PilotHints lesson={lesson} test={test} level={hintLevel} disabled={checked || grading} onNext={() => setHintLevel(current => Math.min(3, current + 1))}/>
      </>}
      {test.options?.length ? (
        <div className="assessmentOptions">
          {assessmentOptions(test).map((option) => (
            <label key={option}>
              <input
                type="radio"
                name={'assessment-' + test.id}
                value={option}
                checked={answer === option}
                disabled={checked}
                onChange={() => { if (!checked && verifiedIndex.current !== index) setAnswer(option); }}
              />
              {option}
            </label>
          ))}
        </div>
      ) : (
        <ScienceInput value={answer} onChange={(value) => { if (!checked && verifiedIndex.current !== index) setAnswer(value); }} prompt={test.prompt} lesson={lesson.id} subject={lesson.subject} />
      )}
      {lesson.subject === 'espagnol' && !checked && <div className="spanishKeys" aria-label="Caractères espagnols">{['á','é','í','ó','ú','ñ','ü','¿','¡'].map(char=><button key={char} type="button" onClick={()=>setAnswer(value=>value+char)}>Insérer {char}</button>)}</div>}
      {['mathematiques', 'physique-chimie'].includes(lesson.subject) && <FloatingCalculator />}

      <div className="assessmentAI" aria-live="polite">
        <p><strong>IA locale expérimentale :</strong> {portableReady ? portableAIBackend() + ' prêt' : portable.status === 'idle' ? aiMessage || 'facultative' : portable.message}</p>
        <button
          type="button"
          disabled={!localAIEligible || !localAISupported || checked || aiReady || aiBusy || portableReady || portable.status === 'loading'}
          onClick={() => void enableAI()}
        >
          {aiReady ? 'IA native activée' : 'Activer l’IA native'}
        </button>
        <button type="button" disabled={aiBusy || portableReady || portable.status === 'loading'} onClick={() => void enablePortable()}>
          {portableReady ? 'Qwen activé' : portable.status === 'loading' ? 'Chargement de Qwen…' : 'Activer Qwen (modèle portable)'}
        </button>
        {portable.status === 'loading' && <small>Attends l’état « Qwen prêt » : la fin du téléchargement d’un fichier ne signifie pas que tout le modèle est chargé.</small>}
        <small>Qwen peut proposer un conseil sur demande après « Vérifier ma réponse ». Il est expérimental et peut se tromper, même dans un calcul simple. Il peut aussi discuter de la leçon. Le chargement utilise le cache si disponible, sinon un téléchargement ; WebGPU est nécessaire.</small>
        {!localAISupported && <small>IA native indisponible dans ce navigateur. Tu peux essayer Qwen ; la correction par règles reste disponible.</small>}
        {localAISupported && !localAIEligible && <small>Cette question est corrigée par règles. Qwen reste disponible pour discuter de la leçon.</small>}
        {aiReady && <small>Utilisée pour examiner les réponses compatibles, sans remplacer les critères de correction.</small>}
      </div>

      <QwenChat context={courseContext} lesson={lesson} />
      {pilot && <details className="pilotTools"><summary>Rechercher dans les cours et consulter mon historique</summary><PilotSearch lesson={lesson.id}/><PilotHistory lesson={lesson.id}/></details>}
      {historyWarning && <p role="alert">{historyWarning}</p>}

      {!checked ? (
        <button type="button" className="primary" disabled={!answer.trim() || grading} onClick={() => void verify()}>
          Vérifier ma réponse
        </button>
      ) : (
        <div className="assessmentFeedback" aria-live="polite">
          <b>{grading ? 'Analyse en cours' : verifiedCorrect ? '✓ Bonne réponse' : hybrid?.status === 'partial' ? 'Réponse partielle' : verifiedIncorrect ? 'À revoir' : 'Correction à confirmer'}</b>
          <p><strong>Réponse attendue :</strong> {outcome.expected}</p>
          <p>{outcome.explanation}</p>
          {pilot && <PilotSources sources={grounded?.sources || []} label="Sources de l’exercice"/>}
          {grading && <p>Vérification par règles en cours…</p>}
          {adviceBusy && <p role="status">Conseil facultatif en cours. Tu peux continuer sans attendre ; ta correction est déjà disponible.</p>}
          {hybrid && <>
            <p className="correctionSource"><strong>{hybrid.source === 'rules' ? 'Correction par règles' : 'Correction par règles · à confirmer'}</strong> · {hybrid.feedback}</p>
            {hybrid.ai?.status === 'used' && <div className="qwenAdvice"><strong>{hybrid.ai.provider === 'transformersjs-webgpu' ? 'Qwen utilisé · conseil local' : 'IA native utilisée · conseil local'}</strong><p>{hybrid.ai.feedback}</p><small>Conseil expérimental : des erreurs de calcul et de raisonnement sont possibles. La réponse attendue ci-dessus et le cours sont les références.</small></div>}
            {hybrid.ai?.status === 'failed' && <p role="status">{portableReady ? 'Qwen indisponible ou réponse inexploitable' : 'IA native indisponible ou réponse inexploitable'} : repli sur les règles. Aucun conseil IA n’a été retenu.</p>}
            {hybrid.ai?.status === 'disabled' && <p>Qwen non utilisé : aucun conseil demandé. L’aide du cours reste disponible sans modèle.</p>}
            {hybrid.ai?.status === 'not-applicable' && <p>Qwen non utilisé : cette question est corrigée par règles.</p>}
          </>}
          {outcome.status === 'incorrect' && lesson.remediation.length > 0 && (
            <p><strong>Conseil :</strong> {(lesson.remediation.find((item) => item.errorTag === test.errorTag) || lesson.remediation[0]).action}</p>
          )}
          {outcome.status === 'manual' && !verifiedCorrect && !verifiedIncorrect && (
            <label>
              <input type="checkbox" checked={selfAssessed} disabled={grading} onChange={(event) => setSelfAssessed(event.target.checked)} />
              J’ai comparé ma réponse aux critères (auto-évaluation, non vérifiée)
            </label>
          )}
          {localAIEligible && (portableReady || aiReady) && hybrid?.ai?.status !== 'used' && <button type="button" disabled={grading || adviceBusy || portable.busy} onClick={() => void requestAdvice()}>Demander un conseil {portableReady ? 'à Qwen' : 'à l’IA native'}</button>}
          <button type="button" disabled={grading} onClick={next}>
            {done ? 'Voir mon bilan →' : 'Question suivante →'}
          </button>
        </div>
      )}
    </section>
  );
}
