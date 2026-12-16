export function cwStatusLabel(s: string) {
  return ({ reviewing: "in revisione", approved: "approvato", rejected: "non approvato", review: "Da revisionare", pending_ai: "revisione IA non disponibile" } as Record<string, string>)[s] ?? s;
}
export function attemptLabel(s: string) {
  return ({ open: "In corso", grading: "In correzione", passed: "Superato", failed: "Non superato", review: "Da revisionare", analysis_pending: "Analisi IA in attesa" } as Record<string, string>)[s] ?? s;
}
