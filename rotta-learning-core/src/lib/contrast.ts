// Rapporti di contrasto per il tema ROTTA e la palette della bussola.
function lum(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
export function contrastRatio(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x! + 0.05) / (y! + 0.05);
}
export const TOKENS = {
  background: "#0B1F1B", surface: "#163530", raised: "#21443D",
  text: "#F7F8F2", textSecondary: "#D4DED6", textMuted: "#A6BEB3",
  brandForest: "#163530", brand: "#B5412C", onBrand: "#F7F8F2", brandHover: "#973521",
  link: "#F3A38D", sage: "#B5D0BD", ink: "#163530", onInk: "#F7F8F2",
  border: "#809E90", borderSubtle: "#35574C",
  success: "#9DDDB8", successBg: "#103D2B", warning: "#FFD18A", warningBg: "#443314",
  error: "#FFAFA6", errorBg: "#48231F"
} as const;
export const APPROVED_PAIRS: { fg: keyof typeof TOKENS; bg: keyof typeof TOKENS; use: string; min: number }[] = [
  { fg: "text", bg: "background", use: "Testo principale su sfondo", min: 4.5 },
  { fg: "text", bg: "surface", use: "Testo principale su superficie", min: 4.5 },
  { fg: "text", bg: "raised", use: "Testo principale su superficie rialzata", min: 4.5 },
  { fg: "textSecondary", bg: "background", use: "Testo secondario su sfondo", min: 4.5 },
  { fg: "textSecondary", bg: "surface", use: "Testo secondario su superficie", min: 4.5 },
  { fg: "textSecondary", bg: "raised", use: "Testo secondario su rialzata", min: 4.5 },
  { fg: "textMuted", bg: "background", use: "Testo attenuato su sfondo", min: 4.5 },
  { fg: "textMuted", bg: "surface", use: "Testo attenuato su superficie", min: 4.5 },
  { fg: "textMuted", bg: "raised", use: "Testo attenuato su rialzata", min: 4.5 },
  { fg: "onBrand", bg: "brand", use: "Pulsante terracotta con testo avorio", min: 4.5 },
  { fg: "onBrand", bg: "brandHover", use: "Pulsante terracotta al passaggio del puntatore", min: 4.5 },
  { fg: "link", bg: "background", use: "Link e accenti terracotta chiaro su sfondo", min: 4.5 },
  { fg: "link", bg: "surface", use: "Link su verde bosco", min: 4.5 },
  { fg: "link", bg: "raised", use: "Link su superficie rialzata", min: 4.5 },
  { fg: "sage", bg: "background", use: "Titolo salvia su sfondo", min: 4.5 },
  { fg: "sage", bg: "surface", use: "Titolo salvia su verde bosco", min: 4.5 },
  { fg: "sage", bg: "raised", use: "Titolo salvia su superficie rialzata", min: 4.5 },
  { fg: "onInk", bg: "ink", use: "Testo avorio su fascia verde bosco", min: 4.5 },
  { fg: "success", bg: "successBg", use: "Stato positivo", min: 4.5 },
  { fg: "warning", bg: "warningBg", use: "Avviso", min: 4.5 },
  { fg: "error", bg: "errorBg", use: "Errore", min: 4.5 },
  { fg: "border", bg: "background", use: "Bordo di controlli su sfondo", min: 3 },
  { fg: "border", bg: "surface", use: "Bordo di controlli su verde bosco", min: 3 },
  { fg: "border", bg: "raised", use: "Bordo di controlli su superficie rialzata", min: 3 },
  { fg: "link", bg: "background", use: "Anello di focus su sfondo", min: 3 },
  { fg: "link", bg: "surface", use: "Anello di focus su verde bosco", min: 3 },
  { fg: "link", bg: "raised", use: "Anello di focus e indicatore di progresso su rialzata", min: 3 },
];
