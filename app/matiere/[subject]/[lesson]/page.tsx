'use client';

import Link from 'next/link';
import { use, useEffect, useState } from 'react';
import { courseById, subjectById } from '../../../../lib/subjects-content';
import { richLesson } from '../../../../lib/rich-lessons';
import OfflineTutor from '../../../../components/OfflineTutor';
import ScienceInput, { FloatingCalculator } from '../../../../components/ScienceTools';
import LessonAssessment from '../../../../components/LessonAssessment';
import {
  completeLesson,
  emptyProgress,
  loadProgress,
  type Progress,
  saveProgress,
  lessonAccess,
  prerequisiteFor,
} from '../../../../lib/learning';

export default function CoursePage({ params }: { params: Promise<{ subject: string; lesson: string }> }) {
  const route = use(params);
  const subject = subjectById(route.subject);
  const course = courseById(route.subject, route.lesson);
  const lesson = richLesson(route.subject, route.lesson);
  const [step, setStep] = useState(0);
  const [showCorrection, setShowCorrection] = useState(false);
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [loaded, setLoaded] = useState(false);
  const [answer, setAnswer] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setLoaded(true);
  }, []);

  if (!subject || !course) return <main className="appShell"><div className="centerState">Leçon indisponible</div></main>;
  if (!loaded) return <main className="appShell"><div className="centerState">Chargement du parcours…</div></main>;

  const access = lessonAccess(progress, subject.id, subject.courses, course.id);
  const required = prerequisiteFor(progress, subject.id, subject.courses, course.id);
  if (!access.unlocked) {
    return (
      <main className="appShell">
        <aside className="sideNav">
          <Link href="/" className="brand">🇨🇮<b>BEPC<br />AUTONOME</b></Link>
          <Link href={'/matiere/' + subject.id}>← {subject.name}</Link>
        </aside>
        <section className="screen">
          <div className="lockedLesson">
            <span>🔒</span><h1>Leçon verrouillée</h1>
            <p>Pour respecter ton parcours progressif, termine d’abord <b>{required?.title || 'la leçon précédente'}</b>.</p>
            {required && <Link className="primaryLink" href={'/matiere/' + subject.id + '/' + required.id + '?mode=guided'}>Continuer avec {required.title} →</Link>}
            <Link href={'/matiere/' + subject.id}>Voir le parcours</Link>
          </div>
        </section>
      </main>
    );
  }

  const sections = lesson ? [
    { title: 'Pourquoi ?', body: lesson.why, key: 'Prérequis : ' + lesson.prerequisites.join(' · ') },
    { title: 'Comprendre', body: lesson.simple, key: lesson.memoryTip, example: lesson.analogy },
    { title: 'Approfondir', body: lesson.detailed, example: lesson.workedSteps.join(' → ') },
    { title: 'Pièges', body: lesson.commonErrors.map((item) => item.error + ' → ' + item.fix).join('\n'), key: 'Résumé : ' + lesson.summary.join(' · ') },
  ] : course.sections;
  const section = sections[step];
  const courseIndex = subject.courses.findIndex((item) => item.id === course.id);
  const next = subject.courses[courseIndex + 1] || null;
  const finish = () => {
    const updated = completeLesson(progress, subject.id, course.id);
    setProgress(updated);
    saveProgress(updated);
  };
  const completeAndContinue = () => {
    finish();
    window.location.assign(next ? '/matiere/' + subject.id + '/' + next.id + '?mode=guided' : '/matiere/' + subject.id);
  };

  return (
    <main className="appShell">
      <aside className="sideNav">
        <Link href="/" className="brand">🇨🇮<b>BEPC<br />AUTONOME</b></Link>
        <Link href={'/matiere/' + subject.id}>← {subject.name}</Link>
        <div className="stepRail">
          {sections.map((item, index) => (
            <button type="button" key={item.title} className={index === step ? 'on' : ''} onClick={() => { setStep(index); setShowCorrection(false); }}>
              <span>{index + 1}</span>{item.title}
            </button>
          ))}
          <button type="button" className={step === sections.length ? 'on' : ''} onClick={() => setStep(sections.length)}>
            <span>✓</span>Je me teste
          </button>
        </div>
      </aside>

      <section className="screen lessonScreen">
        <header className="compactHead">
          <div><p className="eyebrow">{subject.name.toUpperCase()} · {lesson ? 'COURS ENRICHI' : 'COURS AUTONOME'}</p><h1>{course.title}</h1></div>
          <div className="lessonMeta"><span>Étape {Math.min(step + 1, sections.length + 1)}/{sections.length + 1}</span>{lesson && <span>V2 pédagogique</span>}</div>
        </header>

        {step < sections.length ? (
          <div className="focusCard mathFocus">
            <div className="contentTag">{section.title.toUpperCase()}</div><h2>{section.title}</h2><p>{section.body}</p>
            {section.key && <div className="keyBox"><b>À retenir</b>{section.key}</div>}
            {section.example && <div className="exampleBox"><b>Exemple / autre manière</b>{section.example}</div>}
            <div className="lessonActions">
              <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>← Précédent</button>
              <button type="button" className="primary" onClick={() => setStep(step + 1)}>Continuer →</button>
            </div>
          </div>
        ) : lesson ? (
          <div className="focusCard mathFocus testCard">
            <div className="contentTag">ENTRAÎNEMENT · CORRECTION VÉRIFIÉE</div>
            <p>Réponds aux exercices. Les réponses vides, incorrectes ou seulement auto-évaluées ne seront pas comptées comme justes.</p>
            <LessonAssessment key={lesson.subject+':'+lesson.id} lesson={lesson} onComplete={completeAndContinue} />
            <button type="button" onClick={() => setStep(sections.length - 1)}>← Revoir le cours</button>
          </div>
        ) : (
          <div className="focusCard mathFocus testCard">
            <div className="contentTag">AUTO-ÉVALUATION · NON NOTÉE</div>
            <h2>{course.check.q}</h2>
            <p>Réponds d’abord sans regarder le cours, à l’oral ou dans ton cahier, puis compare avec la correction. Cette vérification personnelle n’est pas un score automatique.</p>
            {subject.id === 'physique-chimie' && <><ScienceInput value={answer} onChange={setAnswer} prompt={course.check.q} lesson={course.id} subject={subject.id} /><FloatingCalculator /></>}
            {showCorrection ? (
              <div className="keyBox"><b>Correction de référence</b>{course.check.answer}</div>
            ) : (
              <button type="button" className="primary" disabled={subject.id === 'physique-chimie' && !answer.trim()} onClick={() => setShowCorrection(true)}>Afficher la correction</button>
            )}
            <div className="lessonActions">
              <button type="button" onClick={() => setStep(sections.length - 1)}>← Revoir</button>
              {showCorrection && <label className="selfCheck"><input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} /> J’ai lu la correction et terminé l’exercice (auto-évaluation, non vérifiée).</label>}
              {showCorrection && confirmed && (next
                ? <Link className="primaryLink" onClick={finish} href={'/matiere/' + subject.id + '/' + next.id + '?mode=guided'}>Terminer la leçon →</Link>
                : <Link className="primaryLink" onClick={finish} href={'/matiere/' + subject.id}>Terminer la matière →</Link>)}
            </div>
          </div>
        )}
        {lesson && <OfflineTutor subject={route.subject} lesson={route.lesson} />}
      </section>
    </main>
  );
}
