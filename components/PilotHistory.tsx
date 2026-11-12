'use client';
import { useEffect, useState } from 'react';
import { clearPilotHistory, notifyPilotHistory, PILOT_HISTORY_EVENT, PILOT_HISTORY_KEY, readPilotHistory, type HistoryState } from '../lib/pilot-history';
export default function PilotHistory({ lesson }: { lesson?: string }) {
  const [history, setHistory] = useState<HistoryState>({ attempts: [], warning: '' });
  const [confirmClear, setConfirmClear] = useState(false);
  useEffect(() => {
    const refresh = () => { try { setHistory(readPilotHistory(window.localStorage)); } catch { setHistory({ attempts: [], warning: 'Le navigateur ne permet pas l’accès à l’historique local.' }); } };
    const storage = (event: StorageEvent) => { if (event.key === PILOT_HISTORY_KEY || event.key === null) refresh(); };
    refresh(); window.addEventListener(PILOT_HISTORY_EVENT, refresh); window.addEventListener('storage', storage);
    return () => { window.removeEventListener(PILOT_HISTORY_EVENT, refresh); window.removeEventListener('storage', storage); };
  }, []);
  const attempts = history.attempts.filter(item => !lesson || item.lesson === lesson);
  const errors = attempts.filter(item => item.status !== 'correct');
  const exportHistory = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, attempts }, null, 2)], { type: 'application/json' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'bepc-historique-pilote.json'; anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const clear = () => { try { const result = clearPilotHistory(window.localStorage); setHistory(result); if (!result.warning) notifyPilotHistory(); } catch { setHistory(current => ({ ...current, warning: 'Impossible d’effacer l’historique.' })); } setConfirmClear(false); };
  return <section className="pilotHistory" aria-label="Historique des erreurs du pilote"><h3>Mon historique des erreurs</h3><p>Stocké dans ce navigateur, séparément de la progression. Les 200 dernières tentatives du pilote sont conservées.</p><p role="status">{attempts.length} tentative(s) · {errors.length} réponse(s) à revoir.</p>{history.warning && <p role="alert">{history.warning}</p>}{!errors.length && <p>Aucune réponse à revoir enregistrée pour ce périmètre.</p>}<ul>{errors.slice(-12).reverse().map(item => {
    const recovered = attempts.slice(attempts.findIndex(previous => previous.id === item.id) + 1).some(next => next.testId === item.testId && next.status === 'correct');
    return <li key={item.id}><details><summary>{item.lessonTitle} · {item.reviewPoint}{recovered ? ' · Repris avec réussite' : ''}</summary><p>{new Date(item.date).toLocaleString('fr-FR')} · {item.hintLevel} indice(s) consulté(s)</p><p><strong>Question :</strong> {item.prompt}</p><p><strong>Ta réponse :</strong> {item.response}</p><p><strong>Référence :</strong> {item.expected}</p><p>Résultat par règles : {item.status === 'partial' ? 'partiel' : item.status === 'incorrect' ? 'incorrect' : 'à confirmer'}. Le point à revoir est une orientation de travail, pas un diagnostic.</p></details></li>;
  })}</ul>{errors.length > 12 && <p>Les 12 dernières réponses à revoir sont affichées. L’export contient toutes les tentatives conservées du périmètre.</p>}<div className="pilotActions"><button type="button" disabled={!attempts.length || !!history.warning} onClick={exportHistory}>Exporter cet historique</button><button type="button" disabled={!history.attempts.length && !history.warning} onClick={() => setConfirmClear(true)}>Effacer l’historique du pilote</button></div>{confirmClear && <div className="pilotClear" role="group" aria-label="Confirmer l’effacement"><p>Effacer tout l’historique des trois unités ? La progression des leçons reste conservée.</p><button type="button" onClick={clear}>Confirmer l’effacement du pilote</button><button type="button" onClick={() => setConfirmClear(false)}>Annuler</button></div>}</section>;
}
