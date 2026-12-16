import { describe, it } from "node:test";
import assert from "node:assert/strict";

// Tiny assertion adapter for the original regression suite; no third-party runner.
function expect(actual: any) {
  return {
    toBe: (expected: unknown) => assert.strictEqual(actual, expected),
    toEqual: (expected: unknown) => assert.deepStrictEqual(actual, expected),
    toBeNull: () => assert.strictEqual(actual, null),
    toMatch: (pattern: RegExp) => assert.match(actual, pattern),
    toHaveLength: (n: number) => assert.strictEqual(actual.length, n),
    toBeGreaterThanOrEqual: (n: number) => assert.ok(actual >= n),
    not: { toBeNull: () => assert.notStrictEqual(actual, null) },
  };
}
import { isPassingScore, scoreAnswers, decideAttemptStatus, validateQuestionSet, validateSubmittedAnswers, decideCoursework, hasReviewableText } from "../src/lib/assessment.ts";
import { lessonLockReason, courseworkLockReason, overallProgress, nextAction } from "../src/lib/progression.ts";
import { LEVELS, courseworkFor, chaptersOfLevel, lessonsOfLevel, LESSONS } from "../src/content/curriculum.ts";
import { APPROVED_PAIRS, TOKENS, contrastRatio } from "../src/lib/contrast.ts";

const keys = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`q${i}`, { correct: `c${i}`, explanation: "x", objective: "y" }]));
const answersWithCorrect = (n: number) => Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`q${i}`, i < n ? `c${i}` : `w${i}`]));

describe("soglia del test", () => {
  it("70/100 non supera", () => { const { score } = scoreAnswers(keys, answersWithCorrect(7)); expect(score).toBe(70); expect(decideAttemptStatus(score, "pass").status).toBe("failed"); });
  it("80/100 con IA concorde supera", () => { const { score } = scoreAnswers(keys, answersWithCorrect(8)); expect(score).toBe(80); expect(decideAttemptStatus(score, "pass").status).toBe("passed"); });
  it("79,9 non viene arrotondato a 80", () => expect(isPassingScore(79.9)).toBe(false));
  it("l'IA non può trasformare un 79 in superato", () => { const d = decideAttemptStatus(79, "pass"); expect(d.status).toBe("failed"); expect(d.discrepancy).toBe(true); });
  it("IA non disponibile con 90: resta bloccato", () => expect(decideAttemptStatus(90, null).status).toBe("analysis_pending"));
  it("IA in disaccordo con 90: da revisionare, bloccato", () => expect(decideAttemptStatus(90, "fail").status).toBe("review"));
});

const q = (stem: string) => ({ stem, options: ["opzione alfa", "opzione beta", "opzione gamma", "opzione delta"], correctIndex: 1, explanation: "spiegazione sufficiente", objective: "o" });
const setA = ["Che cosa distingue un bisogno da una preferenza dichiarata?", "Quale elemento HTML identifica la navigazione principale della pagina?", "Perché una domanda aperta riduce il rischio di guidare la risposta?", "Quale rapporto minimo di contrasto richiede il testo normale secondo WCAG?", "Che cosa rappresenta un wireframe a bassa fedeltà nel processo?", "Quando conviene usare una media query basata sulla larghezza?", "Quale differenza esiste tra osservazione e ipotesi in una ricerca?", "Perché un componente riutilizzabile migliora la coerenza visiva?", "Quale informazione deve contenere un compito di test di usabilità?", "Che cosa significa dichiarare i limiti di un caso studio?"].map(q);
const setB = ["Come si riconosce un problema di usabilità durante un'osservazione diretta?", "In quale situazione l'attributo for di una label collega il campo?", "Quale segnale indica che una persona sta esitando su una schermata?", "Che cosa succede ai dati salvati in localStorage dopo la chiusura del browser?", "Quale scopo ha la mappa del flusso prima della grafica definitiva?", "Perché il viewport meta tag influisce sul layout dei telefoni?", "Quale prova rende credibile una persona basata su evidenze raccolte?", "In che modo gli stati di un pulsante comunicano il suo comportamento?", "Quale priorità dare a un errore che blocca il completamento del compito?", "Perché un portfolio dovrebbe mostrare anche le revisioni scartate?"].map(q);

describe("nuovi tentativi", () => {
  it("rifiuta un set che riusa le domande del tentativo precedente", () => expect(validateQuestionSet(setA, setA.map((x) => x.stem)).ok).toBe(false));
  it("rifiuta domande solo riformulate con punteggiatura o maiuscole", () => expect(validateQuestionSet(setA, [setA[3]!.stem.toUpperCase() + "!!"]).ok).toBe(false));
  it("accetta dieci domande nuove e distinte", () => expect(validateQuestionSet(setB, setA.map((x) => x.stem)).ok).toBe(true));
  it("rifiuta 9 domande", () => expect(validateQuestionSet(setB.slice(0, 9), []).ok).toBe(false));
  it("rifiuta una chiave fuori intervallo", () => expect(validateQuestionSet(setB.map((x, i) => (i === 0 ? { ...x, correctIndex: 4 } : x)), []).ok).toBe(false));
  it("rifiuta risposte incomplete o con opzioni inesistenti", () => {
    const qs = [{ id: "a", options: [{ id: "1" }, { id: "2" }] }, { id: "b", options: [{ id: "3" }] }];
    expect(validateSubmittedAnswers(qs, { a: "1" }).ok).toBe(false);
    expect(validateSubmittedAnswers(qs, { a: "1", b: "9" }).ok).toBe(false);
    expect(validateSubmittedAnswers(qs, { a: "1", b: "3" }).ok).toBe(true);
  });
});

describe("prerequisiti", () => {
  const empty = { passedLessons: new Set<string>(), approvedLevels: new Set<string>() };
  it("la prima lezione è disponibile, la seconda no", () => { expect(lessonLockReason("ux-1", empty)).toBeNull(); expect(lessonLockReason("ux-2", empty)).not.toBeNull(); });
  it("i conteggi iniziali sono zero", () => { const p = overallProgress("web", empty); expect([p.passed, p.approved, p.percent]).toEqual([0, 0, 0]); expect(p.totalTests + p.totalCoursework).toBe(15); });
  it("livello 2 bloccato senza elaborato approvato anche con tutti i test superati", () => {
    const f = { passedLessons: new Set(lessonsOfLevel("ux-l1")), approvedLevels: new Set<string>() };
    expect(lessonLockReason("ux-5", f)).toMatch(/elaborato/);
    expect(courseworkLockReason("ux-l1", f)).toBeNull();
    expect(nextAction("ux", f)).toEqual({ kind: "coursework", levelId: "ux-l1" });
    f.approvedLevels.add("ux-l1");
    expect(lessonLockReason("ux-5", f)).toBeNull();
  });
  it("elaborato bloccato finché manca un test del livello", () => expect(courseworkLockReason("ux-l1", { passedLessons: new Set(["ux-1", "ux-2", "ux-3"]), approvedLevels: new Set() })).not.toBeNull());
});

describe("elaborati", () => {
  it("ogni livello di ogni percorso ha un criterio essenziale per ciascuno dei 4 capitoli", () => {
    expect(LEVELS).toHaveLength(12);
    for (const lv of LEVELS) {
      const cw = courseworkFor(lv.id)!;
      const chapters = chaptersOfLevel(lv.id).map((c) => c.id);
      expect(cw.rubric.filter((r) => r.essential).map((r) => r.chapterId).sort()).toEqual([...chapters].sort());
      expect(cw.chapterTasks).toHaveLength(4);
      expect(cw.rubric.reduce((s, r) => s + r.points, 0)).toBe(100);
    }
  });
  const rubric = courseworkFor("ux-l1")!.rubric;
  const all = (over: Partial<Record<string, { met: boolean; points: number; missingEvidence?: boolean }>> = {}) => rubric.map((r) => ({ id: r.id, met: true, points: r.points, evidence: "Citazione dall'elaborato", feedback: "Feedback", missingEvidence: false, ...(over[r.id] ?? {}) }));
  it("approvato con tutti i criteri soddisfatti", () => expect(decideCoursework(rubric, all(), false).status).toBe("approved"));
  it("un criterio essenziale non soddisfatto blocca anche con 85 punti", () => expect(decideCoursework(rubric, all({ "ux-l1-k2": { met: false, points: 15 } }), false).status).toBe("rejected"));
  it("evidenza mancante blocca", () => expect(decideCoursework(rubric, all({ "ux-l1-k3": { met: true, points: 20, missingEvidence: true } }), false).status).toBe("rejected"));
  it("incertezza: da revisionare", () => expect(decideCoursework(rubric, all(), true).status).toBe("review"));
  it("criteri assenti nella risposta IA: da revisionare, mai approvato", () => expect(decideCoursework(rubric, all().slice(0, 3), false).status).toBe("review"));
  it("un solo link non è valutabile", () => expect(hasReviewableText("https://www.figma.com/file/abc " + "https://example.com/x")).toBe(false));
});

describe("contrasto e curriculum", () => {
  it("tutte le coppie approvate rispettano il minimo", () => { for (const p of APPROVED_PAIRS) expect(contrastRatio(TOKENS[p.fg], TOKENS[p.bg])).toBeGreaterThanOrEqual(p.min); });
  it("12 lezioni per percorso, 48 in totale", () => expect(LESSONS).toHaveLength(48));
});
