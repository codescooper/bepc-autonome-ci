import {SPANISH_PRACTICE_KEY,validSpanishPracticeHistory} from './spanish-practice';
import { validProgress } from './learning';
import { validGame } from './gamification';
import { PILOT_HISTORY_KEY, readPilotHistory } from './pilot-history';
export const BACKUP_KEYS = ['bepc-progress-v2','bepc-game-v1','bepc-diagnostic-maths','bepc-mock-maths',PILOT_HISTORY_KEY,SPANISH_PRACTICE_KEY] as const;
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export type Backup = { version: 1 | 2; exportedAt?: string; data: Record<string, string | null> };
export function parseBackup(text: string): Backup {
  if (text.length > 5_000_000) throw new Error('Sauvegarde trop volumineuse (maximum 5 Mo).');
  const value = JSON.parse(text) as Backup;
  if (![1,2].includes(value?.version) || !value.data || typeof value.data !== 'object' || Array.isArray(value.data)) throw new Error('Sauvegarde incompatible.');
  let count = 0;
  for (const key of BACKUP_KEYS) {
    const raw = value.data[key];
    if (raw === undefined || raw === null) continue;
    if (typeof raw !== 'string') throw new Error('Données de sauvegarde invalides.');
    const parsed: unknown = JSON.parse(raw);
    let valid = false;
    if (key === 'bepc-progress-v2') valid = validProgress(parsed);
    else if (key === 'bepc-game-v1') valid = validGame(parsed);
    else if (key === SPANISH_PRACTICE_KEY) valid = validSpanishPracticeHistory(parsed);
    else if (key === PILOT_HISTORY_KEY) valid = !readPilotHistory({getItem: () => raw, setItem() {}, removeItem() {}}).warning;
    else {
      const exam = parsed as {score:number; total:number; date:string};
      valid = !!exam && Number.isInteger(exam.total) && exam.total > 0 && Number.isInteger(exam.score) && exam.score >= 0 && exam.score <= exam.total && typeof exam.date === 'string' && Number.isFinite(Date.parse(exam.date));
    }
    if (!valid) throw new Error('Données invalides : ' + key + '. Aucun changement effectué.');
    count++;
  }
  if (!count) throw new Error('Cette sauvegarde ne contient aucun progrès à restaurer.');
  return value;
}
export function backupText(store: Store) {
  return JSON.stringify({version:2, exportedAt:new Date().toISOString(), data:Object.fromEntries(BACKUP_KEYS.map(key => [key,store.getItem(key)]))},null,2);
}
export function restoreBackup(store: Store, backup: Backup) {
  const checked = parseBackup(JSON.stringify(backup));
  const entries = BACKUP_KEYS.filter(key => typeof checked.data[key] === 'string');
  const before = new Map(entries.map(key => [key,store.getItem(key)]));
  try { for (const key of entries) store.setItem(key,checked.data[key]!); }
  catch {
    let rollbackFailed = false;
    for (const [key, raw] of before) { try { if (raw === null) store.removeItem(key); else store.setItem(key,raw); } catch { rollbackFailed = true; } }
    throw new Error(rollbackFailed ? 'Restauration interrompue et récupération incomplète : conserve tes fichiers de sauvegarde et libère du stockage avant de réessayer.' : 'Stockage indisponible : restauration annulée, données précédentes conservées.');
  }
}
export function exportBackup() {
  const blob = new Blob([backupText(localStorage)],{type:'application/json'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'bepc-sauvegarde-'+new Date().toISOString().slice(0,10)+'.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href),1000);
}
