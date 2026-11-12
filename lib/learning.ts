export type Activity = {
  id: string;
  lesson: string;
  skill: string;
  type: string;
  difficulty: number;
  prompt: string;
  answer?: string;
  answer_criteria?: string[];
  explanation: string;
  verification_status: string;
};

export type SkillState = { attempts: number; correct: number; score: number };
export type Progress = { completed: string[]; skills: Record<string, SkillState> };

export const emptyProgress: Progress = { completed: [], skills: {} };

export function validProgress(value: unknown): value is Progress {
  if (!value || typeof value !== 'object') return false;
  const p = value as Progress;
  return Array.isArray(p.completed) && p.completed.every(x => typeof x === 'string') && !!p.skills && typeof p.skills === 'object' && !Array.isArray(p.skills) && Object.values(p.skills).every(x => x && Number.isInteger(x.attempts) && x.attempts >= 0 && Number.isInteger(x.correct) && x.correct >= 0 && x.correct <= x.attempts && Number.isFinite(x.score) && x.score >= 0 && x.score <= 100);
}

export function loadProgress(): Progress {
  if (typeof window === 'undefined') return emptyProgress;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem('bepc-progress-v2') || JSON.stringify(emptyProgress));
    return validProgress(parsed) ? parsed : emptyProgress;
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(progress: Progress) {
  try {
    const raw = localStorage.getItem('bepc-progress-v2');
    if (raw && !validProgress(JSON.parse(raw))) throw new Error('Invalid stored progress');
    localStorage.setItem('bepc-progress-v2', JSON.stringify(progress));
    return true;
  } catch { if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') window.dispatchEvent(new Event('bepc-storage-warning')); return false; }
}

export function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/\s/g, '')
    .replaceAll('×', '*')
    .replaceAll('²', '^2')
    .replaceAll('−', '-')
    .replace(/^[a-z]=/, '')
    .replaceAll('*', '');
}

export function recordAttempt(progress: Progress, skill: string, ok: boolean): Progress {
  const previous = progress.skills[skill] || { attempts: 0, correct: 0, score: 0 };
  const attempts = previous.attempts + 1;
  const correct = previous.correct + (ok ? 1 : 0);

  return {
    ...progress,
    skills: {
      ...progress.skills,
      [skill]: {
        attempts,
        correct,
        score: Math.round((correct / attempts) * 100),
      },
    },
  };
}

export function lessonKey(subject:string,lesson:string){return subject+':'+lesson}
export function completeLesson(progress:Progress,subject:string,lesson:string):Progress{const key=lessonKey(subject,lesson);return progress.completed.includes(key)?progress:{...progress,completed:[...progress.completed,key]}}
export function isLessonCompleted(progress:Progress,subject:string,lesson:string){return progress.completed.includes(lessonKey(subject,lesson))}
export function nextIncomplete<T extends {id:string}>(progress:Progress,subject:string,lessons:T[]){return lessons.find(l=>!isLessonCompleted(progress,subject,l.id))||null}
export function lessonAccess<T extends {id:string}>(progress:Progress,subject:string,lessons:T[],lessonId:string){const index=lessons.findIndex(l=>l.id===lessonId);if(index<0)return{unlocked:false,completed:false,current:false};const completed=isLessonCompleted(progress,subject,lessonId);const firstIncomplete=lessons.findIndex(l=>!isLessonCompleted(progress,subject,l.id));const current=firstIncomplete===index;return{unlocked:completed||current||firstIncomplete===-1,completed,current}}
export function prerequisiteFor<T extends {id:string}>(progress:Progress,subject:string,lessons:T[],lessonId:string){const index=lessons.findIndex(l=>l.id===lessonId);if(index<=0)return null;for(let i=0;i<index;i++)if(!isLessonCompleted(progress,subject,lessons[i].id))return lessons[i];return null}

export function recommendation(score: number) {
  if (score < 50) return 'Revoir l’explication et faire une remédiation';
  if (score < 70) return 'Continuer les exercices guidés';
  if (score < 85) return 'Passer aux exercices de consolidation';
  return 'Prêt pour un entraînement type BEPC';
}
