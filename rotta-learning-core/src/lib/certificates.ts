// Certificati di fornitori esterni aggiunti dall'utente. ROTTA non li verifica:
// vengono sempre mostrati come «non verificati» e non contano come traguardi ROTTA.

export interface ExternalCertificateInput { title: string; provider: string; url: string; issuedOn: string }
export interface ExternalCertificateValue { title: string; provider: string; url: string; issued_on: string | null }

export function validateExternalCertificate(input: ExternalCertificateInput, today = new Date()):
  { ok: true; value: ExternalCertificateValue } | { ok: false; error: string } {
  const title = String(input.title ?? "").trim().replace(/\s+/g, " ");
  const provider = String(input.provider ?? "").trim().replace(/\s+/g, " ");
  const rawUrl = String(input.url ?? "").trim();
  const issued = String(input.issuedOn ?? "").trim();
  if (title.length < 2 || title.length > 160) return { ok: false, error: "Il titolo deve avere tra 2 e 160 caratteri." };
  if (provider.length < 2 || provider.length > 120) return { ok: false, error: "Il fornitore deve avere tra 2 e 120 caratteri." };
  if (!rawUrl || rawUrl.length > 500 || /\s/.test(rawUrl)) return { ok: false, error: "Inserisci il link ufficiale del certificato (massimo 500 caratteri, senza spazi)." };
  let url: URL;
  try { url = new URL(rawUrl); } catch { return { ok: false, error: "Il link non è valido." }; }
  if (url.protocol !== "https:") return { ok: false, error: "Il link deve iniziare con https://." };
  if (!url.hostname.includes(".") || url.username || url.password) return { ok: false, error: "Il link non è valido." };
  let issued_on: string | null = null;
  if (issued) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(issued)) return { ok: false, error: "La data deve essere nel formato AAAA-MM-GG." };
    const d = new Date(`${issued}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== issued) return { ok: false, error: "La data non esiste." };
    if (issued < "1990-01-01") return { ok: false, error: "La data è troppo vecchia." };
    if (issued > today.toISOString().slice(0, 10)) return { ok: false, error: "La data non può essere nel futuro." };
    issued_on = issued;
  }
  return { ok: true, value: { title, provider, url: url.toString(), issued_on } };
}
