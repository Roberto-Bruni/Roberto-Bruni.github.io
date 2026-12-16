// Stima personale del tempo di studio. È solo un'indicazione: non è una durata garantita
// e non influisce in alcun modo sugli sblocchi, che dipendono solo da test ed elaborati.
import type { PathId } from "../content/curriculum.ts";
import { overallProgress, type ProgressFacts } from "./progression.ts";

/** Minuti stimati per studiare una lezione e sostenerne il test. */
export const LESSON_MINUTES_ESTIMATE = 90;
/** Minuti stimati per preparare e consegnare un elaborato di livello. */
export const COURSEWORK_MINUTES_ESTIMATE = 240;
export const WEEKLY_HOURS_MIN = 1;
export const WEEKLY_HOURS_MAX = 40;
export const WEEKLY_HOURS_OPTIONS = [2, 3, 4, 6, 8, 10, 15, 20] as const;

export function isValidWeeklyHours(h: unknown): h is number {
  return typeof h === "number" && Number.isInteger(h) && h >= WEEKLY_HOURS_MIN && h <= WEEKLY_HOURS_MAX;
}

export interface StudyEstimate { lessonsLeft: number; courseworkLeft: number; minutesLeft: number; weeks: number | null }

/** Tempo rimanente sul percorso, calcolato solo su test non superati ed elaborati non approvati. */
export function studyEstimate(pathId: PathId, facts: ProgressFacts, weeklyHours: number | null | undefined): StudyEstimate {
  const p = overallProgress(pathId, facts);
  const lessonsLeft = p.totalTests - p.passed;
  const courseworkLeft = p.totalCoursework - p.approved;
  const minutesLeft = lessonsLeft * LESSON_MINUTES_ESTIMATE + courseworkLeft * COURSEWORK_MINUTES_ESTIMATE;
  if (!isValidWeeklyHours(weeklyHours)) return { lessonsLeft, courseworkLeft, minutesLeft, weeks: null };
  return { lessonsLeft, courseworkLeft, minutesLeft, weeks: minutesLeft === 0 ? 0 : Math.ceil(minutesLeft / (weeklyHours * 60)) };
}

export function formatHours(minutes: number) {
  const h = minutes / 60;
  return Number.isInteger(h) ? `${h} ore` : `${h.toFixed(1).replace(".", ",")} ore`;
}
