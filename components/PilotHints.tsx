'use client';
import type { RichLesson, TestItem } from '../lib/rich-lessons';
import { pilotHints } from '../lib/pilot-learning';
import { pilotPassages } from '../lib/pilot-corpus';
import PilotSources from './PilotSources';
export default function PilotHints({ lesson, test, level, onNext, disabled }: { lesson: RichLesson; test: TestItem; level: number; onNext: () => void; disabled: boolean }) {
  const hints = pilotHints(lesson, test);
  if (!hints.length) return null;
  const visible = hints.slice(0, level);
  const ids = new Set(visible.map(hint => hint.sourceId));
  return <aside className="pilotHints" aria-label="Indices progressifs"><h3>Avancer avec un indice</h3><p>Les indices viennent de la méthode du cours. Essaie de répondre avant de passer au suivant.</p><ol aria-live="polite">{visible.map(hint => <li key={hint.title}><strong>{hint.title}</strong><p>{hint.text}</p></li>)}</ol><button type="button" disabled={disabled || level >= hints.length} onClick={onNext}>{level === 0 ? 'Voir le premier indice' : level >= hints.length ? 'Tous les indices sont affichés' : 'Afficher l’indice suivant'}</button><PilotSources sources={pilotPassages.filter(source => ids.has(source.id))} label="Sources des indices"/></aside>;
}
