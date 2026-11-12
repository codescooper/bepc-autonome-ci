import { richLesson } from './rich-lessons';
import { buildPilotPassages, PILOT_UNITS } from './pilot-learning';
export const pilotLessons = PILOT_UNITS.map(unit => richLesson(unit.subject, unit.lesson)).filter(lesson => lesson !== undefined);
export const pilotPassages = buildPilotPassages(pilotLessons);
