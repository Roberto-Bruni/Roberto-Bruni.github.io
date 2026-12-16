// Regole di sblocco del percorso. Usate sia dal server (autorevole) sia dall'interfaccia.
import { CHAPTERS, LEVELS, LESSONS, getLesson, getChapter, getLevel, lessonsOfLevel, lessonsOfPath, levelsOfPath, type PathId } from "../content/curriculum.ts";

export interface ProgressFacts { passedLessons: Set<string>; approvedLevels: Set<string>; }
export type LessonState = "Disponibile" | "In corso" | "Da ripassare" | "Superato" | "Bloccato";

export function levelLessonsPassed(levelId: string, f: ProgressFacts) {
  return lessonsOfLevel(levelId).every((id) => f.passedLessons.has(id));
}

/** Primo prerequisito mancante tra lezioni precedenti del percorso ed elaborati dei livelli precedenti. */
function priorRequirement(pathId: PathId, levelIndex: number, beforeLessonId: string | null, f: ProgressFacts): string | null {
  const levels = levelsOfPath(pathId);
  for (const lv of levels) {
    if (lv.index > levelIndex) break;
    for (const chId of lv.chapterIds) {
      const ch = getChapter(chId)!;
      for (const id of ch.lessonIds) {
        if (id === beforeLessonId) return null;
        if (!f.passedLessons.has(id)) {
          if (lv.index < levelIndex) return `Supera tutti i test del livello «${lv.title}» (manca «${getLesson(id)!.title}»).`;
          if (getLesson(beforeLessonId ?? "")?.chapterId === ch.id) return `Supera prima il test della lezione «${getLesson(id)!.title}».`;
          return `Supera tutti i test del capitolo «${ch.title}».`;
        }
      }
    }
    if (lv.index < levelIndex && !f.approvedLevels.has(lv.id)) return `Fai approvare l'elaborato del livello «${lv.title}».`;
  }
  return null;
}

/**
 * Motivo del blocco (null se la lezione è sbloccata). Verifica TUTTE le lezioni precedenti del percorso
 * e TUTTI gli elaborati dei livelli precedenti, anche se i fatti sono incoerenti.
 */
export function lessonLockReason(lessonId: string, f: ProgressFacts): string | null {
  const lesson = getLesson(lessonId);
  if (!lesson) return "Lezione inesistente.";
  const level = getLevel(getChapter(lesson.chapterId)!.levelId)!;
  return priorRequirement(level.pathId, level.index, lessonId, f);
}

export function courseworkLockReason(levelId: string, f: ProgressFacts): string | null {
  const level = getLevel(levelId);
  if (!level) return "Livello inesistente.";
  const r = priorRequirement(level.pathId, level.index, null, f);
  if (r) return r.startsWith("Supera tutti i test del capitolo") || r.startsWith("Supera prima") ? "Supera tutti i test delle lezioni di questo livello." : r;
  return null;
}

export function lessonState(lessonId: string, f: ProgressFacts, opts: { hasFailed: boolean; hasOpen: boolean }): LessonState {
  if (f.passedLessons.has(lessonId)) return "Superato";
  if (lessonLockReason(lessonId, f)) return "Bloccato";
  if (opts.hasOpen) return "In corso";
  if (opts.hasFailed) return "Da ripassare";
  return "Disponibile";
}

/** Percentuale = (test superati + elaborati approvati) / (test richiesti + elaborati richiesti). */
export function overallProgress(pathId: PathId, f: ProgressFacts) {
  const lessons = lessonsOfPath(pathId);
  const levels = levelsOfPath(pathId);
  const passed = lessons.filter((l) => f.passedLessons.has(l.id)).length;
  const approved = levels.filter((l) => f.approvedLevels.has(l.id)).length;
  const total = lessons.length + levels.length;
  return { passed, approved, totalTests: lessons.length, totalCoursework: levels.length, percent: Math.floor(((passed + approved) / total) * 100) };
}

/** Prossima azione unica: prima lezione sbloccata non superata, altrimenti elaborato sbloccato. */
export function nextAction(pathId: PathId, f: ProgressFacts): { kind: "lesson"; lessonId: string } | { kind: "coursework"; levelId: string } | { kind: "done" } {
  for (const level of levelsOfPath(pathId)) {
    for (const id of lessonsOfLevel(level.id)) {
      if (!f.passedLessons.has(id)) return lessonLockReason(id, f) ? { kind: "done" } : { kind: "lesson", lessonId: id };
    }
    if (!f.approvedLevels.has(level.id)) return { kind: "coursework", levelId: level.id };
  }
  return { kind: "done" };
}

export { CHAPTERS, LEVELS, LESSONS };
