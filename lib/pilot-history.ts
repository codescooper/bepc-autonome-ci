export const PILOT_HISTORY_KEY = 'bepc-pilot-history-v1';
export const PILOT_HISTORY_EVENT = 'bepc-pilot-history-changed';
export type PilotAttempt = { id: string; date: string; subject: string; lesson: string; lessonTitle: string; testId: string; prompt: string; response: string; expected: string; status: 'correct' | 'partial' | 'incorrect' | 'review'; reviewPoint: string; hintLevel: number; sourceIds: string[] };
export type HistoryState = { attempts: PilotAttempt[]; warning: string };
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
function valid(value: unknown): value is PilotAttempt {
  if (!value || typeof value !== 'object') return false;
  const x = value as Record<string, unknown>;
  return ['id', 'date', 'subject', 'lesson', 'lessonTitle', 'testId', 'prompt', 'response', 'expected', 'reviewPoint'].every(key => typeof x[key] === 'string') && Number.isFinite(Date.parse(String(x.date))) && ['correct', 'partial', 'incorrect', 'review'].includes(String(x.status)) && Number.isInteger(x.hintLevel) && Number(x.hintLevel) >= 0 && Number(x.hintLevel) <= 3 && Array.isArray(x.sourceIds) && x.sourceIds.every(id => typeof id === 'string');
}
export function readPilotHistory(store: Store): HistoryState {
  try {
    const raw = store.getItem(PILOT_HISTORY_KEY);
    if (!raw) return { attempts: [], warning: '' };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !('version' in parsed) || parsed.version !== 1 || !('attempts' in parsed) || !Array.isArray(parsed.attempts) || !parsed.attempts.every(valid)) throw new Error();
    return { attempts: parsed.attempts.slice(-200), warning: '' };
  } catch { return { attempts: [], warning: 'Historique local inaccessible ou endommagé. Il n’a pas été remplacé. Tu peux réessayer ou effacer uniquement l’historique du pilote.' }; }
}
export function savePilotAttempt(store: Store, attempt: PilotAttempt): HistoryState {
  const previous = readPilotHistory(store);
  if (previous.warning) return previous;
  if (!valid(attempt)) return { ...previous, warning: 'Tentative non enregistrée : données invalides.' };
  if (previous.attempts.some(item => item.id === attempt.id)) return previous;
  const attempts = [...previous.attempts, attempt].slice(-200);
  try { store.setItem(PILOT_HISTORY_KEY, JSON.stringify({ version: 1, attempts })); return { attempts, warning: '' }; }
  catch { return { ...previous, warning: 'Stockage local indisponible ou plein : cette tentative n’a pas été enregistrée.' }; }
}
export function clearPilotHistory(store: Store): HistoryState {
  try { store.removeItem(PILOT_HISTORY_KEY); return { attempts: [], warning: '' }; }
  catch { return { ...readPilotHistory(store), warning: 'Impossible d’effacer l’historique local.' }; }
}
export function notifyPilotHistory() { if (typeof window !== 'undefined') window.dispatchEvent(new Event(PILOT_HISTORY_EVENT)); }
