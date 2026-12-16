// Regole di valutazione di ROTTA: funzioni pure usate dal server (e verificate dai test).

export const PASS_SCORE = 80;
export const QUESTIONS_PER_TEST = 10;
export const POINTS_PER_QUESTION = 10;

export type AttemptStatus = "open" | "grading" | "passed" | "failed" | "review" | "analysis_pending";
export type AiRecommendation = "pass" | "fail";

/** Superato solo con punteggio intero >= 80. Nessun arrotondamento: 79.9 resta non superato. */
export function isPassingScore(score: number): boolean {
  return Number.isFinite(score) && score >= PASS_SCORE && score <= 100;
}

export interface KeyEntry { correct: string; explanation: string; objective: string; }
export interface QuestionResult { questionId: string; chosen: string; correct: string; isCorrect: boolean; }

/** Calcola il punteggio sul server a partire dalle chiavi protette. */
export function scoreAnswers(keys: Record<string, KeyEntry>, answers: Record<string, string>) {
  const ids = Object.keys(keys);
  const results: QuestionResult[] = ids.map((id) => ({
    questionId: id, chosen: answers[id] ?? "", correct: keys[id]!.correct, isCorrect: answers[id] === keys[id]!.correct,
  }));
  const score = results.filter((r) => r.isCorrect).length * POINTS_PER_QUESTION;
  return { score: Math.max(0, Math.min(100, score)), results };
}

/** Verifica che le risposte inviate siano complete e riferite a opzioni esistenti. */
export function validateSubmittedAnswers(
  questions: { id: string; options: { id: string }[] }[],
  answers: unknown,
): { ok: true; answers: Record<string, string> } | { ok: false; error: string } {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) return { ok: false, error: "Formato delle risposte non valido." };
  const a = answers as Loose;
  const qIds = new Set(questions.map((q) => q.id));
  for (const k of Object.keys(a)) if (!qIds.has(k)) return { ok: false, error: "Risposta riferita a una domanda inesistente." };
  const clean: Record<string, string> = {};
  for (const q of questions) {
    const v = a[q.id];
    if (typeof v !== "string") return { ok: false, error: "Rispondi a tutte le domande prima di consegnare." };
    if (!q.options.some((o) => o.id === v)) return { ok: false, error: "Opzione di risposta non valida." };
    clean[q.id] = v;
  }
  return { ok: true, answers: clean };
}

/** Punteggio valido: numero finito, intero, tra 0 e 100. */
export function isValidScore(score: unknown): score is number {
  return typeof score === "number" && Number.isFinite(score) && Number.isInteger(score) && score >= 0 && score <= 100;
}

/**
 * Esito autorevole: decide il confronto numerico del server (>= 80). L'IA non può mai trasformare
 * un'insufficienza in superamento. Raccomandazione assente, non valida o discordante con un punteggio
 * sufficiente: il tentativo resta bloccato (in attesa o da revisionare). Punteggio non valido: da revisionare.
 */
export function decideAttemptStatus(score: unknown, ai: unknown): { status: AttemptStatus; discrepancy: boolean; invalid: boolean } {
  const rec: AiRecommendation | null = ai === "pass" || ai === "fail" ? ai : null;
  if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 100) return { status: "review", discrepancy: false, invalid: true };
  if (!isPassingScore(score)) return { status: "failed", discrepancy: rec === "pass", invalid: false };
  if (!Number.isInteger(score)) return { status: "review", discrepancy: false, invalid: true };
  if (rec === null) return { status: "analysis_pending", discrepancy: false, invalid: ai !== null && ai !== undefined };
  if (rec === "fail") return { status: "review", discrepancy: true, invalid: false };
  return { status: "passed", discrepancy: false, invalid: false };
}

/** Raccomandazione attesa dall'IA: coincide sempre con il confronto numerico del server. */
export const expectedRecommendation = (score: number): AiRecommendation => (isPassingScore(score) ? "pass" : "fail");

/** Oggetto non fidato restituito dal modello: campi noti dichiarati, tutti di tipo sconosciuto. */
type Loose = { [k: string]: unknown; id?: unknown; met?: unknown; points?: unknown; evidence?: unknown; feedback?: unknown; missingEvidence?: unknown; uncertain?: unknown; uncertaintyNote?: unknown; overallFeedback?: unknown; criteria?: unknown; recommendation?: unknown; summary?: unknown; weakObjectives?: unknown; errorExplanations?: unknown; revisionPlan?: unknown; questionId?: unknown; explanation?: unknown; section?: unknown; why?: unknown };

const str = (v: unknown, min: number, max: number) => typeof v === "string" && v.trim().length >= min && v.length <= max;

export interface AttemptAnalysis { recommendation: AiRecommendation; summary: string; weakObjectives: string[]; errorExplanations: { questionId: string; explanation: string }[]; revisionPlan: { section: string; why: string }[]; }

/** Valida in esecuzione l'analisi IA di un tentativo, indipendentemente dallo schema del modello. */
export function validateAttemptAnalysis(raw: unknown, questionIds: string[], wrongIds: string[]): { ok: true; value: AttemptAnalysis } | { ok: false; error: string } {
  const bad = (error: string) => ({ ok: false as const, error });
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return bad("Analisi IA non valida.");
  const o = raw as Loose;
  if (o.recommendation !== "pass" && o.recommendation !== "fail") return bad("Raccomandazione IA non valida.");
  if (!str(o.summary, 10, 3000)) return bad("Sintesi IA mancante o troppo lunga.");
  if (!Array.isArray(o.weakObjectives) || o.weakObjectives.length > 12 || !o.weakObjectives.every((w) => str(w, 1, 300))) return bad("Obiettivi deboli non validi.");
  if (!Array.isArray(o.errorExplanations) || o.errorExplanations.length > questionIds.length) return bad("Spiegazioni degli errori non valide.");
  const ids = new Set(questionIds), seen = new Set<string>();
  for (const e of o.errorExplanations as unknown[]) {
    const x = e as Loose;
    if (!x || typeof x.questionId !== "string" || !ids.has(x.questionId) || seen.has(x.questionId) || !str(x.explanation, 5, 1500)) return bad("Spiegazione riferita a una domanda non valida o duplicata.");
    seen.add(x.questionId);
  }
  for (const w of wrongIds) if (!seen.has(w)) return bad("L'analisi IA non spiega tutti gli errori.");
  if (!Array.isArray(o.revisionPlan) || o.revisionPlan.length > 12 || !o.revisionPlan.every((r) => r && str((r as Loose).section, 1, 200) && str((r as Loose).why, 1, 1000))) return bad("Piano di ripasso non valido.");
  return { ok: true, value: o as unknown as AttemptAnalysis };
}

export function normalizeStem(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
}
function tokenSet(s: string) { return new Set(normalizeStem(s).split(" ").filter((w) => w.length > 2)); }
export function stemSimilarity(a: string, b: string): number {
  const A = tokenSet(a), B = tokenSet(b);
  if (!A.size || !B.size) return 0;
  let inter = 0; for (const w of A) if (B.has(w)) inter++;
  return inter / (A.size + B.size - inter);
}

/**
 * Domande da escludere per un nuovo tentativo: solo quelle del tentativo immediatamente precedente.
 * Le domande più vecchie restano riutilizzabili (preferibilmente evitate, mai vietate per sempre).
 */
export function retakeExclusions(previous: { attemptNumber: number; stems: string[] }[]): { excluded: string[]; avoidIfPossible: string[] } {
  const sorted = [...previous].sort((a, b) => b.attemptNumber - a.attemptNumber);
  return { excluded: sorted[0]?.stems ?? [], avoidIfPossible: sorted.slice(1).flatMap((p) => p.stems) };
}

export interface GeneratedQuestion { stem: string; options: string[]; correctIndex: number; explanation: string; objective: string; }

/** Valida un set generato: 10 domande, 4 opzioni distinte, chiave valida, testi nuovi rispetto al tentativo IMMEDIATAMENTE precedente. */
export function validateQuestionSet(qs: unknown, excludedStems: string[]): { ok: true; questions: GeneratedQuestion[] } | { ok: false; error: string } {
  if (!Array.isArray(qs) || qs.length !== QUESTIONS_PER_TEST) return { ok: false, error: "Il set non contiene esattamente 10 domande." };
  const seen: string[] = [];
  const excluded = excludedStems.map(normalizeStem);
  for (const raw of qs) {
    const q = raw as GeneratedQuestion;
    if (!q || typeof q.stem !== "string" || q.stem.trim().length < 15 || q.stem.length > 400) return { ok: false, error: "Testo di domanda non valido." };
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => typeof o !== "string" || !o.trim() || o.length > 240)) return { ok: false, error: "Ogni domanda deve avere 4 opzioni." };
    if (new Set(q.options.map(normalizeStem)).size !== 4) return { ok: false, error: "Opzioni duplicate." };
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) return { ok: false, error: "Chiave di risposta non valida." };
    if (typeof q.explanation !== "string" || q.explanation.trim().length < 10 || q.explanation.length > 1500) return { ok: false, error: "Spiegazione mancante o troppo lunga." };
    if (typeof q.objective !== "string" || !q.objective.trim() || q.objective.length > 200) return { ok: false, error: "Obiettivo della domanda mancante o troppo lungo." };
    const n = normalizeStem(q.stem);
    if (seen.some((s) => s === n || stemSimilarity(s, n) > 0.8)) return { ok: false, error: "Domande duplicate nel set." };
    if (excluded.some((s) => s === n || stemSimilarity(s, n) > 0.7)) return { ok: false, error: "Il set riusa domande del tentativo precedente." };
    seen.push(n);
  }
  return { ok: true, questions: qs as GeneratedQuestion[] };
}

// ——— Elaborato ———
export interface CriterionReview { id: string; met: boolean; points: number; evidence: string; feedback: string; missingEvidence: boolean; }
export type CourseworkStatus = "approved" | "rejected" | "review";

export interface CourseworkReview { criteria: CriterionReview[]; uncertain: boolean; uncertaintyNote: string; overallFeedback: string; }

/** Valida in esecuzione la revisione IA: copertura esatta della rubrica, tipi rigidi, punti interi entro il massimo. */
export function validateCourseworkReview(raw: unknown, rubric: { id: string; points: number }[]): { ok: true; value: CourseworkReview } | { ok: false; error: string } {
  const bad = (error: string) => ({ ok: false as const, error });
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return bad("Revisione IA non valida.");
  const o = raw as Loose;
  if (typeof o.uncertain !== "boolean") return bad("Campo di incertezza non valido.");
  if (typeof o.uncertaintyNote !== "string" || o.uncertaintyNote.length > 2000) return bad("Nota di incertezza non valida.");
  if (!str(o.overallFeedback, 10, 4000)) return bad("Feedback complessivo mancante.");
  if (!Array.isArray(o.criteria) || o.criteria.length !== rubric.length) return bad("La revisione non copre esattamente i criteri della rubrica.");
  const max = new Map(rubric.map((r) => [r.id, r.points])), seen = new Set<string>();
  for (const c of o.criteria as unknown[]) {
    const x = c as Loose;
    if (!x || typeof x.id !== "string" || !max.has(x.id)) return bad("Criterio sconosciuto nella revisione.");
    if (seen.has(x.id)) return bad("Criterio duplicato nella revisione.");
    seen.add(x.id);
    if (typeof x.met !== "boolean" || typeof x.missingEvidence !== "boolean") return bad(`Valori non booleani per ${x.id}.`);
    if (typeof x.points !== "number" || !Number.isInteger(x.points) || x.points < 0 || x.points > max.get(x.id)!) return bad(`Punti non validi per ${x.id}.`);
    if (typeof x.evidence !== "string" || x.evidence.length > 1500) return bad(`Evidenza non valida per ${x.id}.`);
    if (!str(x.feedback, 5, 2000)) return bad(`Feedback mancante per ${x.id}.`);
  }
  return { ok: true, value: o as unknown as CourseworkReview };
}

/**
 * Regola di accettazione: punteggio >= 80/100 E ogni criterio essenziale soddisfatto con evidenza reale
 * E nessuna evidenza mancante. Nessun arrotondamento. Se il revisore è incerto: «Da revisionare».
 */
export function decideCoursework(
  rubric: { id: string; points: number; essential: boolean }[],
  reviews: CriterionReview[],
  uncertain: boolean,
): { status: CourseworkStatus; score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 0;
  let malformed = false;
  for (const c of rubric) {
    const matches = reviews.filter((x) => x.id === c.id);
    if (matches.length !== 1) { reasons.push(`Criterio ${c.id} non valutato in modo univoco.`); malformed = true; continue; }
    const r = matches[0]!;
    if (typeof r.points !== "number" || !Number.isInteger(r.points) || r.points < 0 || r.points > c.points || typeof r.met !== "boolean") { reasons.push(`Punti non validi per ${c.id}.`); malformed = true; continue; }
    score += r.points;
    if (r.missingEvidence !== false) reasons.push(`Evidenza mancante per ${c.id}.`);
    const hasEvidence = typeof r.evidence === "string" && r.evidence.trim().length >= 8;
    if (c.essential && !r.met) reasons.push(`Criterio essenziale ${c.id} non soddisfatto.`);
    if (c.essential && r.met && !hasEvidence) reasons.push(`Criterio essenziale ${c.id} senza evidenza citata.`);
  }
  if (reviews.some((x) => !rubric.some((c) => c.id === x.id))) { reasons.push("La revisione contiene criteri estranei alla rubrica."); malformed = true; }
  score = Math.max(0, Math.min(100, score));
  if (score < 80) reasons.push(`Punteggio ${score}/100 inferiore a 80.`);
  if (malformed) return { status: "review", score, reasons: [...reasons, "Revisione non valida: serve una nuova revisione."] };
  if (uncertain !== false) return { status: "review", score, reasons: [...reasons, "Valutazione incerta: serve revisione."] };
  return { status: reasons.length === 0 ? "approved" : "rejected", score, reasons };
}

// ——— Verifica dei file caricati (contenuto reale, non solo il tipo dichiarato) ———
export const MAX_TEXT_BYTES = 200_000;
export const MAX_IMAGE_BYTES = 5_000_000;
export type SupportedType = "text/plain" | "text/markdown" | "image/png" | "image/jpeg" | "image/webp";

/** Controlla dimensione, firma binaria e codifica. Restituisce un errore in italiano se il file non è valutabile. */
export function inspectFile(bytes: Uint8Array, declared: string, name: string): { ok: true; kind: "text" | "image"; type: SupportedType; text?: string } | { ok: false; error: string } {
  const isText = declared === "text/plain" || declared === "text/markdown";
  const isImage = declared === "image/png" || declared === "image/jpeg" || declared === "image/webp";
  if (!isText && !isImage) return { ok: false, error: `Formato non supportato: «${name}».` };
  if (bytes.length === 0) return { ok: false, error: `Il file «${name}» è vuoto.` };
  if (isText) {
    if (bytes.length > MAX_TEXT_BYTES) return { ok: false, error: `Il file «${name}» supera 200 KB.` };
    if (bytes.includes(0)) return { ok: false, error: `Il file «${name}» non è un testo leggibile.` };
    let text: string;
    try { text = new TextDecoder("utf-8", { fatal: true }).decode(bytes); } catch { return { ok: false, error: `Il file «${name}» non è testo UTF-8 leggibile.` }; }
    if (!text.trim()) return { ok: false, error: `Il file «${name}» non contiene testo.` };
    return { ok: true, kind: "text", type: declared as SupportedType, text };
  }
  if (bytes.length > MAX_IMAGE_BYTES) return { ok: false, error: `L'immagine «${name}» supera 5 MB.` };
  const b = bytes;
  const png = b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
  const jpg = b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const webp = b.length > 12 && String.fromCharCode(...b.subarray(0, 4)) === "RIFF" && String.fromCharCode(...b.subarray(8, 12)) === "WEBP";
  const actual = png ? "image/png" : jpg ? "image/jpeg" : webp ? "image/webp" : null;
  if (!actual) return { ok: false, error: `L'immagine «${name}» non è un PNG, JPEG o WebP valido.` };
  if (actual !== declared) return { ok: false, error: `Il contenuto di «${name}» non corrisponde al formato dichiarato.` };
  return { ok: true, kind: "image", type: actual };
}

/** Percorso di archiviazione ammesso: cartella dell'utente, nessun attraversamento. */
export function isOwnedPath(path: string, userId: string): boolean {
  return path.startsWith(`${userId}/`) && !path.includes("..") && !path.includes("\\") && path.length <= 300;
}

/** Un elaborato composto solo da link non è valutabile. */
export function hasReviewableText(text: string): boolean {
  const stripped = text.replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
  return stripped.length >= 300;
}
