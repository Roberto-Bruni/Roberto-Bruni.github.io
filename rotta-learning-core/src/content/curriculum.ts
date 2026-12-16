// Curriculum pubblico di ROTTA: metadati di percorsi, livelli, capitoli e lezioni.
// Il testo completo delle lezioni e le linee guida di valutazione vivono solo sul server.

export type PathId = "ux" | "web" | "design" | "content";
export type ResourceKey =
  | "boolean" | "aulabux" | "aulabweb" | "research" | "prototype" | "test"
  | "eduopen" | "fcc" | "canva" | "googleSEO" | "googleads";

export interface Resource {
  key: ResourceKey;
  name: string;
  provider: string;
  url: string;
  cost: "gratuito" | "a pagamento" | "misto";
  costNote: string;
  kind: string;
}

// Etichette oneste: costi indicati dal fornitore, da verificare sul sito. Nessuna durata,
// valutazione o certificazione dichiarata da ROTTA.
export const RESOURCES: Record<ResourceKey, Resource> = {
  fcc: { key: "fcc", name: "freeCodeCamp – Curriculum", provider: "freeCodeCamp.org", url: "https://www.freecodecamp.org/learn", cost: "gratuito", costNote: "Il fornitore lo presenta come gratuito. Verifica le condizioni sul sito.", kind: "Corso interattivo in inglese" },
  canva: { key: "canva", name: "Canva Design School", provider: "Canva", url: "https://www.canva.com/designschool/", cost: "gratuito", costNote: "Contenuti formativi gratuiti; alcune funzioni di Canva sono a pagamento.", kind: "Corsi e guide" },
  eduopen: { key: "eduopen", name: "Catalogo EduOpen", provider: "EduOpen (rete di università italiane)", url: "https://learn.eduopen.org/", cost: "misto", costNote: "Molti MOOC sono gratuiti; alcuni attestati possono avere costi. Verifica il singolo corso.", kind: "MOOC universitari in italiano" },
  googleSEO: { key: "googleSEO", name: "Guida introduttiva alla SEO", provider: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=it", cost: "gratuito", costNote: "Documentazione pubblica.", kind: "Documentazione ufficiale" },
  googleads: { key: "googleads", name: "Google Skillshop – Google Ads", provider: "Google Skillshop", url: "https://skillshop.withgoogle.com/", cost: "gratuito", costNote: "Formazione gratuita secondo il fornitore. Le campagne reali hanno costi pubblicitari.", kind: "Corsi del fornitore" },
  research: { key: "research", name: "Articoli sulla ricerca utenti", provider: "Nielsen Norman Group", url: "https://www.nngroup.com/topic/research-methods/", cost: "misto", costNote: "Articoli gratuiti; corsi e report a pagamento.", kind: "Articoli in inglese" },
  test: { key: "test", name: "Usability Testing 101", provider: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/usability-testing-101/", cost: "gratuito", costNote: "Articolo gratuito.", kind: "Articolo in inglese" },
  prototype: { key: "prototype", name: "Guida al prototyping in Figma", provider: "Figma Help Center", url: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma", cost: "misto", costNote: "Guida gratuita; Figma ha piani gratuiti e a pagamento.", kind: "Documentazione ufficiale" },
  aulabux: { key: "aulabux", name: "Aulab – percorsi UX/UI", provider: "Aulab", url: "https://aulab.it/", cost: "a pagamento", costNote: "Offerta commerciale: verifica programma e prezzi direttamente con il fornitore.", kind: "Corso commerciale" },
  aulabweb: { key: "aulabweb", name: "Aulab – percorsi sviluppo web", provider: "Aulab", url: "https://aulab.it/", cost: "a pagamento", costNote: "Offerta commerciale: verifica programma e prezzi direttamente con il fornitore.", kind: "Corso commerciale" },
  boolean: { key: "boolean", name: "Boolean – percorsi digitali", provider: "Boolean", url: "https://boolean.careers/", cost: "a pagamento", costNote: "Offerta commerciale: verifica condizioni e costi con il fornitore.", kind: "Corso commerciale" },
};

export const MDN: Resource = { key: "fcc", name: "MDN Web Docs (italiano dove disponibile)", provider: "Mozilla", url: "https://developer.mozilla.org/it/docs/Learn", cost: "gratuito", costNote: "Documentazione pubblica.", kind: "Documentazione" };
export const WCAG: Resource = { key: "eduopen", name: "WCAG 2.2 – panoramica", provider: "W3C WAI", url: "https://www.w3.org/WAI/standards-guidelines/wcag/", cost: "gratuito", costNote: "Standard pubblico.", kind: "Standard" };

export interface PathMeta {
  id: PathId; name: string; short: string; description: string; skills: string[]; outcome: string;
}
export const PATHS: PathMeta[] = [
  { id: "ux", name: "UX/UI Designer", short: "UX/UI", description: "Capire i bisogni delle persone e progettare interfacce semplici.", skills: ["Ricerca utenti","Wireframe","Figma","Prototipazione","Test di usabilità"], outcome: "Un caso studio UX con ricerca, prototipo e test documentati." },
  { id: "web", name: "Sviluppatore web", short: "Sviluppo web", description: "Costruire siti e interfacce funzionanti con HTML, CSS e JavaScript.", skills: ["HTML","CSS","JavaScript","Responsive","Git"], outcome: "Un'applicazione web documentata e pubblicabile." },
  { id: "design", name: "Designer digitale", short: "Design digitale", description: "Progettare identità visive, composizioni e contenuti digitali.", skills: ["Tipografia","Identità visiva","Colori","Canva","Layout"], outcome: "Due casi studio di design con processo e revisioni." },
  { id: "content", name: "Creatore di contenuti", short: "Contenuti digitali", description: "Ideare e produrre contenuti utili per siti e canali social.", skills: ["Ricerca pubblico","Scrittura","Piano editoriale","Visual","Misurazione"], outcome: "Un portfolio editoriale con piano, contenuti e metriche oneste." },
];

export const LEVEL_TITLES = ["Primi passi", "Intermedio", "Pronto per le candidature"] as const;
export const LEVEL_GOALS = [
  "Costruire le basi e il lessico del mestiere.",
  "Applicare metodi e strumenti su un progetto concreto.",
  "Preparare prove di lavoro presentabili (obiettivo formativo, non garanzia di impiego).",
];

interface RawChapter { title: string; objective: string; tasks: [string, string, string]; deliver: string; resource: ResourceKey; }

const RAW: Record<PathId, RawChapter[]> = {
  ux: [
    { title: "Primi passi nella UX", objective: "Distinguere bisogni, esperienza ed interfaccia.", tasks: ["Segui le basi di UX/UI e prendi appunti.","Analizza due app e annota cinque problemi.","Definisci cosa vuoi migliorare e perché."], deliver: "Scheda di analisi di 1 pagina.", resource: "boolean" },
    { title: "Primi passi in Figma", objective: "Organizzare una schermata leggibile.", tasks: ["Impara frame, testo, forme e allineamenti.","Riproduci una schermata di accesso.","Confronta la versione iniziale e quella corretta."], deliver: "Schermata Figma commentata.", resource: "aulabux" },
    { title: "Ricerca utenti", objective: "Raccogliere dati senza guidare le risposte.", tasks: ["Prepara cinque domande aperte.","Intervista almeno una persona, se disponibile.","Separa citazioni, osservazioni e ipotesi."], deliver: "Resoconto della ricerca.", resource: "research" },
    { title: "Personas e percorso utente", objective: "Collegare bisogni e momenti difficili.", tasks: ["Rivedi i dati raccolti nella ricerca.","Definisci una persona basata su evidenze.","Mappa un percorso con problemi e opportunità."], deliver: "Persona e user journey.", resource: "research" },
    { title: "Architettura e wireframe", objective: "Ordinare le informazioni prima della grafica.", tasks: ["Definisci le schermate essenziali.","Disegna sei wireframe a bassa fedeltà.","Verifica che ogni schermata abbia uno scopo chiaro."], deliver: "Mappa del flusso e wireframe.", resource: "prototype" },
    { title: "Componenti e sistemi", objective: "Creare elementi coerenti e riutilizzabili.", tasks: ["Studia gerarchia, tipi di testo e spaziature.","Crea pulsanti, campi, schede e stati.","Prova un layout flessibile in Figma."], deliver: "Mini libreria di componenti.", resource: "aulabux" },
    { title: "Interfacce ad alta fedeltà", objective: "Trasformare gli schemi in schermate complete.", tasks: ["Definisci colori e tipografia.","Progetta cinque schermate dell’app.","Controlla coerenza e leggibilità."], deliver: "Schermate ad alta fedeltà.", resource: "aulabux" },
    { title: "Prototipo navigabile", objective: "Simulare il percorso dell’utente.", tasks: ["Definisci il percorso principale.","Collega le schermate e aggiungi stati.","Verifica che i collegamenti funzionino."], deliver: "Prototipo cliccabile Figma.", resource: "prototype" },
    { title: "Test di usabilità", objective: "Individuare problemi con prove reali.", tasks: ["Scrivi tre compiti realistici.","Osserva almeno una persona, se possibile.","Registra errori, esitazioni e risultati."], deliver: "Rapporto di test e priorità.", resource: "test" },
    { title: "Accessibilità digitale", objective: "Considerare diverse esigenze di accesso.", tasks: ["Studia i principi di accessibilità e documenta i controlli eseguibili.","Controlla contrasto e struttura dei contenuti.","Correggi tre problemi motivando le scelte."], deliver: "Checklist e attestato, se conseguito.", resource: "eduopen" },
    { title: "Caso studio UX", objective: "Mostrare il processo, non soltanto le immagini.", tasks: ["Raccogli ricerca, bozze e revisioni.","Scrivi problema, decisioni e risultati reali.","Prepara una pagina di caso studio leggibile."], deliver: "Caso studio pubblicabile.", resource: "prototype" },
    { title: "Portfolio e candidature", objective: "Presentare prove e limiti del proprio lavoro.", tasks: ["Rivedi il caso studio con una persona esterna.","Prepara presentazione e CV essenziale.","Organizza i collegamenti ai certificati realmente ottenuti."], deliver: "Portfolio iniziale e CV aggiornato.", resource: "boolean" },
  ],
  web: [
    { title: "Introduzione a HTML", objective: "Capire come è composta una pagina.", tasks: ["Segui le prime lezioni HTML di freeCodeCamp.","Scrivi titoli, paragrafi e collegamenti HTML.","Verifica il contenuto nel browser."], deliver: "Pagina HTML di base.", resource: "aulabweb" },
    { title: "Fondamenti CSS", objective: "Dare struttura e stile alla pagina.", tasks: ["Studia selettori e proprietà CSS.","Crea una pagina con griglia e margini coerenti.","Controlla la leggibilità delle sezioni."], deliver: "Landing page stilizzata.", resource: "aulabweb" },
    { title: "Struttura semantica", objective: "Usare elementi che descrivono il contenuto.", tasks: ["Studia header, main, nav, section e footer.","Riorganizza la tua pagina con HTML semantico.","Verifica l’ordine di lettura."], deliver: "Pagina HTML semantica.", resource: "fcc" },
    { title: "Responsive design", objective: "Adattare un layout al telefono.", tasks: ["Studia viewport e media query.","Crea layout mobile e desktop.","Testa almeno tre larghezze."], deliver: "Sito responsive.", resource: "fcc" },
    { title: "JavaScript: variabili e funzioni", objective: "Aggiungere logica al codice.", tasks: ["Studia dati, condizioni e funzioni.","Crea un calcolatore semplice.","Prova valori limite e gestisci gli errori."], deliver: "Piccolo esercizio JavaScript.", resource: "fcc" },
    { title: "Interazioni e DOM", objective: "Modificare l’interfaccia a partire dagli eventi.", tasks: ["Studia eventi e selettori DOM.","Crea un elenco di attività interattivo.","Verifica che tastiera e mouse funzionino."], deliver: "Lista attività funzionante.", resource: "fcc" },
    { title: "Form e validazione", objective: "Gestire dati inseriti dagli utenti.", tasks: ["Studia campi, etichette e messaggi.","Crea un modulo con controlli.","Testa dati validi e non validi."], deliver: "Modulo utilizzabile.", resource: "fcc" },
    { title: "Archiviazione locale", objective: "Salvare informazioni fra le sessioni.", tasks: ["Studia localStorage e i suoi limiti.","Salva e ripristina le attività.","Aggiungi una funzione per cancellare i dati."], deliver: "App con dati locali.", resource: "fcc" },
    { title: "Accessibilità del web", objective: "Valutare l’uso con diverse abilità.", tasks: ["Studia i principi di accessibilità e documenta i controlli eseguibili.","Controlla semantica e contrasto.","Correggi la navigazione da tastiera."], deliver: "Checklist del progetto.", resource: "eduopen" },
    { title: "Progetto completo", objective: "Combinare pagina, stile e comportamento.", tasks: ["Definisci una semplice app di gestione attività.","Implementa le funzionalità fondamentali.","Fai test con casi realistici."], deliver: "Applicazione web funzionante.", resource: "fcc" },
    { title: "Debug e documentazione", objective: "Spiegare ed affinare il codice.", tasks: ["Individua problemi con gli strumenti browser.","Documenta installazione e funzionalità.","Correggi almeno tre problemi osservati."], deliver: "Repository o cartella documentata.", resource: "fcc" },
    { title: "Portfolio per front-end", objective: "Presentare codice e risultato.", tasks: ["Prepara una demo navigabile.","Scrivi un README con limiti e istruzioni.","Collega codice e certificati effettivi al CV."], deliver: "Progetto front-end pubblicabile.", resource: "fcc" },
  ],
  design: [
    { title: "Principi di composizione", objective: "Creare una gerarchia visiva.", tasks: ["Studia esempi di layout e griglie.","Ricrea tre composizioni semplici.","Spiega quale elemento attira per primo."], deliver: "Tavola di composizioni.", resource: "canva" },
    { title: "Tipografia", objective: "Usare i testi come elementi progettuali.", tasks: ["Confronta famiglie e pesi tipografici.","Crea una locandina con due caratteri.","Controlla gerarchia e leggibilità."], deliver: "Locandina tipografica.", resource: "canva" },
    { title: "Colore e contrasto", objective: "Progettare un sistema cromatico coerente.", tasks: ["Esamina palette e associazioni visive.","Crea due palette per uno stesso brief.","Verifica il contrasto dei testi."], deliver: "Due palette motivate.", resource: "canva" },
    { title: "Identità visiva", objective: "Trasformare valori in un linguaggio visivo.", tasks: ["Scrivi un breve brief di marca.","Crea riferimenti e direzioni visive.","Scegli una direzione con motivazioni."], deliver: "Moodboard e brief.", resource: "canva" },
    { title: "Logo e segni", objective: "Esplorare forme semplici e leggibili.", tasks: ["Studia simboli e proporzioni.","Abbozza dieci idee e selezionane tre.","Verifica la leggibilità in piccolo."], deliver: "Tre proposte motivate.", resource: "canva" },
    { title: "Sistema di componenti", objective: "Mantenere coerenza tra materiali.", tasks: ["Definisci stili di colore e testo.","Crea template coerenti per tre formati.","Verifica allineamenti e spaziature."], deliver: "Mini guida visiva.", resource: "aulabux" },
    { title: "Social design", objective: "Adattare una campagna ai formati.", tasks: ["Scegli pubblico e messaggio.","Realizza tre post coordinati.","Verifica comprensibilità senza contesto."], deliver: "Piccola campagna social.", resource: "canva" },
    { title: "Layout per il web", objective: "Progettare contenuti digitali ordinati.", tasks: ["Studia una guida alla prototipazione.","Crea il wireframe di una landing page.","Trasforma il wireframe in una UI coerente."], deliver: "Landing page progettata.", resource: "prototype" },
    { title: "Presentazione di progetto", objective: "Organizzare decisioni e revisioni.", tasks: ["Raccogli bozze e versioni.","Spiega il brief e i criteri di scelta.","Confronta il progetto con gli obiettivi."], deliver: "Presentazione di identità visiva.", resource: "canva" },
    { title: "Accessibilità visiva", objective: "Ridurre ostacoli alla comprensione.", tasks: ["Controlla dimensioni e contrasti.","Rendi comprensibile la grafica anche senza colore.","Correggi almeno tre problemi."], deliver: "Revisione accessibilità.", resource: "eduopen" },
    { title: "Portfolio grafico", objective: "Selezionare e spiegare i lavori.", tasks: ["Scegli due progetti distinti.","Descrivi processo, iterazioni e risultati.","Prepara immagini leggibili e didascalie."], deliver: "Due casi studio brevi.", resource: "canva" },
    { title: "Presentazione e lavoro", objective: "Prepararsi a spiegare le proprie scelte.", tasks: ["Rivedi i lavori con occhi esterni.","Scrivi una presentazione professionale.","Collega attestati effettivamente ottenuti."], deliver: "Portfolio e CV iniziali.", resource: "canva" },
  ],
  content: [
    { title: "Panorama dei contenuti digitali", objective: "Comprendere canali, pubblici e obiettivi.", tasks: ["Esamina tre esempi di contenuto.","Distingui informazione, intrattenimento e promozione.","Descrivi il pubblico per un progetto."], deliver: "Scheda di analisi contenuti.", resource: "canva" },
    { title: "Ricerca del pubblico", objective: "Capire domande e ostacoli delle persone.", tasks: ["Prepara alcune domande aperte.","Intervista un potenziale lettore, se possibile.","Sintetizza i bisogni senza inventare dati."], deliver: "Profilo del pubblico motivato.", resource: "research" },
    { title: "Scrittura per il web", objective: "Scrivere testi chiari e strutturati.", tasks: ["Studia titoli, paragrafi e inviti all’azione.","Scrivi tre versioni dello stesso messaggio.","Verifica chiarezza e tono."], deliver: "Tre testi rivisti.", resource: "canva" },
    { title: "Piano editoriale", objective: "Organizzare la pubblicazione per obiettivo.", tasks: ["Definisci tre rubriche.","Crea calendario di due settimane.","Associa ogni contenuto a un obiettivo."], deliver: "Calendario editoriale.", resource: "canva" },
    { title: "Visual per contenuti", objective: "Progettare immagini leggibili.", tasks: ["Studia gerarchia e composizione.","Crea tre grafiche coordinate.","Verifica testi e contrasti su mobile."], deliver: "Tre visual social.", resource: "canva" },
    { title: "Video breve", objective: "Comunicare un’idea in pochi secondi.", tasks: ["Scrivi uno storyboard di sei scene.","Registra o monta un video originale.","Verifica audio e sottotitoli."], deliver: "Video breve di prova.", resource: "canva" },
    { title: "SEO: basi", objective: "Comprendere ricerca e intenzione dell’utente.", tasks: ["Raccogli domande frequenti del pubblico.","Scrivi un articolo informativo semplice.","Verifica titoli, leggibilità e riferimenti."], deliver: "Articolo ottimizzato per chiarezza.", resource: "googleSEO" },
    { title: "Introduzione alle campagne", objective: "Distinguere contenuti organici e annunci.", tasks: ["Esplora il corso specifico Google Ads.","Progetta una campagna simulata senza budget.","Distingui ipotesi e risultati reali."], deliver: "Brief di campagna simulata.", resource: "googleads" },
    { title: "Metriche", objective: "Capire cosa misurare e perché.", tasks: ["Definisci indicatori rilevanti.","Crea un foglio di valutazione con dati fittizi dichiarati.","Spiega cosa non puoi concludere dai dati."], deliver: "Modello di misurazione.", resource: "googleads" },
    { title: "Accessibilità dei contenuti", objective: "Rendere i contenuti più fruibili.", tasks: ["Prepara testi alternativi per immagini.","Aggiungi sottotitoli ad un video.","Controlla struttura e linguaggio semplice."], deliver: "Checklist accessibilità.", resource: "eduopen" },
    { title: "Portfolio editoriale", objective: "Dimostrare processo e varietà.", tasks: ["Seleziona un piano editoriale e due contenuti.","Documenta le decisioni e le revisioni.","Prepara un caso studio con risultati verificabili."], deliver: "Portfolio di contenuti.", resource: "canva" },
    { title: "Preparazione alle candidature", objective: "Mostrare prove reali delle proprie competenze.", tasks: ["Scrivi CV e breve presentazione.","Controlla certificati e collegamenti.","Scegli ruoli junior compatibili."], deliver: "Portfolio e CV pronti per revisione.", resource: "canva" },
  ],
};

const PRACTICAL: Record<PathId, string[]> = {
  ux: ["Indica tre problemi di usabilità e proponi correzioni.","Ricrea in Figma una schermata e spiega le scelte.","Prepara una scaletta per intervistare un utente.","Disegna un percorso utente con tre passaggi.","Progetta una navigazione a partire da un problema.","Crea tre componenti riutilizzabili in Figma.","Produci schermate responsive ad alta fedeltà.","Crea un prototipo navigabile e verificane i collegamenti.","Conduci un test osservando un partecipante.","Documenta e correggi problemi di accessibilità.","Prepara un caso studio con prove di ricerca e revisione.","Presenta il portfolio e raccogli almeno un riscontro."],
  web: ["Crea una pagina HTML semanticamente corretta.","Applica un foglio CSS con gerarchia chiara.","Controlla l’ordine di lettura con la tastiera.","Prova il sito su tre dimensioni dello schermo.","Scrivi e prova funzioni JavaScript.","Crea un’interazione DOM accessibile.","Progetta e valida un modulo web.","Salva e ripristina dati di un elenco.","Correggi un problema di accessibilità documentato.","Realizza una piccola applicazione funzionante.","Documenta il codice e correggi tre bug.","Pubblica una demo e presentala a una persona esterna."],
  design: ["Crea una composizione con gerarchia visiva.","Progetta una locandina leggibile.","Confronta due palette e motiva le scelte.","Crea un moodboard per un brief di marca.","Disegna tre bozze di simbolo/logo.","Prepara tre template coordinati.","Realizza tre grafiche con un messaggio coerente.","Crea un layout per una pagina web.","Presenta processo e revisioni di un progetto.","Verifica e correggi contrasto e dimensione dei testi.","Prepara due casi studio di design.","Registra una presentazione professionale dei tuoi lavori."],
  content: ["Analizza tre contenuti e descrivi il loro pubblico.","Fai una breve intervista e documenta risposte reali.","Scrivi e confronta tre versioni di un testo.","Crea un piano editoriale di due settimane.","Progetta tre post per smartphone.","Produci un video con sottotitoli.","Scrivi un articolo con struttura SEO essenziale.","Prepara un brief di campagna simulata.","Definisci le metriche senza inventare risultati.","Crea testi alternativi e sottotitoli pertinenti.","Documenta una mini campagna e le sue revisioni.","Pubblica un mini portfolio editoriale e chiedi un riscontro."],
};

export interface Lesson {
  id: string; pathId: PathId; levelIndex: number; chapterId: string; order: number; title: string; objective: string;
  activities: { base: string; guidata: string; autonoma: string }; practical: string; deliver: string; resource: Resource; estimateMinutes: number;
}
export interface Chapter { id: string; pathId: PathId; levelId: string; index: number; title: string; objective: string; lessonIds: string[]; }
export interface Level { id: string; pathId: PathId; index: number; title: string; goal: string; chapterIds: string[]; }

export const LESSONS: Lesson[] = [];
export const CHAPTERS: Chapter[] = [];
export const LEVELS: Level[] = [];

for (const p of PATHS) {
  const raw = RAW[p.id];
  for (let l = 0; l < 3; l++) {
    const level: Level = { id: `${p.id}-l${l + 1}`, pathId: p.id, index: l, title: LEVEL_TITLES[l]!, goal: LEVEL_GOALS[l]!, chapterIds: [] };
    LEVELS.push(level);
    for (let c = 0; c < 4; c++) {
      const n = l * 4 + c; // 0..11
      const r = raw[n]!;
      const chapter: Chapter = { id: `${p.id}-c${n + 1}`, pathId: p.id, levelId: level.id, index: n, title: r.title, objective: r.objective, lessonIds: [] };
      // Una lezione integrata per capitolo; il modello supporta più lezioni per capitolo.
      const lesson: Lesson = {
        id: `${p.id}-${n + 1}`, pathId: p.id, levelIndex: l, chapterId: chapter.id, order: 0, title: r.title, objective: r.objective,
        activities: { base: r.tasks[0], guidata: r.tasks[1], autonoma: r.tasks[2] }, practical: PRACTICAL[p.id][n]!, deliver: r.deliver,
        resource: RESOURCES[r.resource], estimateMinutes: 90,
      };
      chapter.lessonIds.push(lesson.id);
      level.chapterIds.push(chapter.id);
      CHAPTERS.push(chapter);
      LESSONS.push(lesson);
    }
  }
}

export const getPath = (id: string) => PATHS.find((p) => p.id === id);
export const getLesson = (id: string) => LESSONS.find((l) => l.id === id);
export const getChapter = (id: string) => CHAPTERS.find((c) => c.id === id);
export const getLevel = (id: string) => LEVELS.find((l) => l.id === id);
export const lessonsOfPath = (p: PathId) => LESSONS.filter((l) => l.pathId === p);
export const levelsOfPath = (p: PathId) => LEVELS.filter((l) => l.pathId === p);
export const chaptersOfLevel = (levelId: string) => CHAPTERS.filter((c) => c.levelId === levelId);
export const lessonsOfLevel = (levelId: string) => chaptersOfLevel(levelId).flatMap((c) => c.lessonIds);
/** Lezioni visibili in anteprima senza account: solo la prima lezione di ciascun percorso. */
export const isPreviewLesson = (id: string) => /^(ux|web|design|content)-1$/.test(id);

// ——— Elaborato cumulativo di livello ———
export interface RubricCriterion { id: string; chapterId: string | null; label: string; points: number; essential: boolean; }
export interface Coursework { levelId: string; title: string; brief: string; chapterTasks: { chapterId: string; chapterTitle: string; task: string; deliver: string }[]; deliverables: string[]; rubric: RubricCriterion[]; }

export function courseworkFor(levelId: string): Coursework | undefined {
  const level = getLevel(levelId);
  if (!level) return undefined;
  const path = getPath(level.pathId)!;
  const chapters = chaptersOfLevel(levelId);
  const chapterTasks = chapters.map((c) => {
    const lesson = getLesson(c.lessonIds[0]!)!;
    return { chapterId: c.id, chapterTitle: c.title, task: lesson.practical, deliver: lesson.deliver };
  });
  const rubric: RubricCriterion[] = chapters.map((c, i) => ({
    id: `${levelId}-k${i + 1}`, chapterId: c.id, essential: true, points: 20,
    label: `Capitolo «${c.title}»: ${chapterTasks[i]!.task} L'evidenza dimostra l'obiettivo «${c.objective}»`,
  }));
  rubric.push({ id: `${levelId}-k5`, chapterId: null, essential: false, points: 20, label: "Integrazione e riflessione: le parti sono collegate in un unico progetto, le scelte sono motivate e i limiti dichiarati onestamente." });
  return {
    levelId, title: `Elaborato del livello «${level.title}» – ${path.short}`,
    brief: `Realizza un unico progetto applicato che integri tutti e quattro i capitoli del livello. Scegli un caso concreto (reale o dichiaratamente simulato) e sviluppa, per ciascun capitolo, il compito indicato. Non inventare dati, interviste o risultati: se qualcosa è simulato, dichiaralo.`,
    chapterTasks,
    deliverables: [...chapterTasks.map((t) => t.deliver), "Una sezione finale di riflessione: cosa hai deciso, perché, cosa non hai potuto verificare."],
    rubric,
  };
}
export const COURSEWORK_PASS = { minScore: 80 } as const;

// ——— Corsi esterni del catalogo originale (risorse di approfondimento) ———
// Dati ripresi dal prototipo originale (consultati dall'autore il 16 novembre 2026). Durate, costi e
// condizioni dei certificati NON sono stati riverificati da ROTTA: vanno controllati sul sito del fornitore.
export type ExternalProvider = "fcc" | "google" | "alison" | "boolean";
export const EXTERNAL_PROVIDERS: Record<ExternalProvider, { name: string; note: string; source: string }> = {
  fcc: { name: "freeCodeCamp", note: "Community di apprendimento della programmazione con esercizi e progetti; le certificazioni richiedono le verifiche previste da freeCodeCamp.", source: "https://www.freecodecamp.org/news/about/" },
  google: { name: "Google Skillshop", note: "Formazione sui prodotti Google; le credenziali sono rilasciate da Google secondo i requisiti del singolo esame.", source: "https://skillshop.withgoogle.com/intl/it_ALL/googleads/" },
  alison: { name: "Alison", note: "Piattaforma di corsi online; secondo il centro assistenza lo studio è gratuito e il certificato è in genere un acquisto facoltativo.", source: "https://helpcenter.alison.com/en/articles/8206668-why-do-i-have-to-pay-for-the-certificate-if-it-was-a-free-course" },
  boolean: { name: "Boolean", note: "Il Fundamentals Camp gratuito introduce Figma, interviste, personas e usabilità; è distinto dal master a pagamento.", source: "https://boolean.teachable.com/p/fundamentals-camp-in-ux-ui-design" },
};
export interface ExternalCourse {
  id: string; title: string; pathId: PathId; provider: ExternalProvider; level: "Base" | "Intermedio"; url: string; examUrl?: string;
  description: string; topics: string[]; outcomes: string[]; language: string;
  /** Condizioni riportate dall'originale, da verificare sulla fonte. */
  originalNotes: { duration: string; certificate: string; cost: string };
}
const certPaid = "Certificato facoltativo a pagamento (secondo l'originale)";
const costPaid = "Lezioni indicate come gratuite; certificato digitale o stampato acquistabile su Alison. Prezzo da verificare sul sito.";
export const EXTERNAL_COURSES: ExternalCourse[] = [
  { id: "boolean", title: "I tuoi primi passi nella UX/UI", pathId: "ux", provider: "boolean", level: "Base", url: "https://boolean.teachable.com/p/fundamentals-camp-in-ux-ui-design", language: "Italiano", description: "Inizia in italiano: scopri Figma e il modo in cui i designer osservano i bisogni delle persone.", topics: ["Interfaccia di Figma","Frame e forme","Testo e gerarchia","Interviste agli utenti","Personas","Euristiche di usabilità","Analisi di un’interfaccia","Revisione del progetto","Test ufficiale e portfolio"], outcomes: ["Una schermata ordinata","Una ricerca motivata","Un primo esercizio da presentare"], originalNotes: { duration: "Al tuo ritmo", certificate: "Certificato gratuito dopo il test finale (secondo l'originale)", cost: "Corso indicato come gratuito." } },
  { id: "ux-alison", title: "Introduzione al design UX/UI", pathId: "ux", provider: "alison", level: "Base", url: "https://alison.com/course/introduction-to-ui-ux-design", language: "Inglese", description: "Esplora il rapporto tra esperienza utente, interfacce e ricerca. Applica i concetti a un piccolo problema reale.", topics: ["UX e UI","Bisogni delle persone","Principi di progettazione","Ricerca esplorativa","Flusso utente","Bozze di interfaccia","Confronto delle soluzioni","Revisione motivata","Presentazione del processo"], outcomes: ["Un problema definito","Un flusso comprensibile","Una proposta documentata"], originalNotes: { duration: "3–4 ore (indicazione dell'originale)", certificate: certPaid, cost: costPaid } },
  { id: "figma", title: "Progettare interfacce con Figma", pathId: "ux", provider: "alison", level: "Base", url: "https://alison.com/course/user-interface-design-with-figma", language: "Inglese", description: "Usa Figma per costruire interfacce e trasformare le idee in una proposta visiva.", topics: ["Orientarsi in Figma","Testo e forme","Struttura di una schermata","Coerenza dei layout","Elementi riutilizzabili","Schermate collegate","Adattamento al telefono","Revisione delle scelte","Presentazione del prototipo"], outcomes: ["Una prima schermata","Un sistema visivo coerente","Un prototipo da mostrare"], originalNotes: { duration: "1,5–3 ore (indicazione dell'originale)", certificate: certPaid, cost: costPaid } },
  { id: "fcc", title: "Responsive Web Design", pathId: "web", provider: "fcc", level: "Base", url: "https://www.freecodecamp.org/learn/responsive-web-design-v9/", language: "Inglese", description: "Costruisci pagine con HTML e CSS, poi affronta i progetti e l’esame richiesti dalla piattaforma.", topics: ["HTML semantico","Moduli e contenuti","Fondamenti CSS","Flexbox","Griglie CSS","Layout responsive","Accessibilità","Progetti richiesti","Preparazione all’esame"], outcomes: ["Una pagina strutturata","Un sito responsive","Progetti e preparazione all’esame"], originalNotes: { duration: "Circa 300 ore (indicazione dell'originale)", certificate: "Certificato gratuito dopo le verifiche di freeCodeCamp (secondo l'originale)", cost: "Indicato come gratuito." } },
  { id: "javascript", title: "JavaScript", pathId: "web", provider: "fcc", level: "Intermedio", url: "https://www.freecodecamp.org/learn/javascript-v9/", language: "Inglese", description: "Sviluppa il ragionamento di programmazione e applicalo a interfacce interattive. Sono consigliate le basi di HTML e CSS.", topics: ["Dati e variabili","Condizioni","Funzioni","Array e oggetti","Interazioni con la pagina","Gestione degli eventi","Gestione degli errori","Progetto interattivo","Revisione e verifiche"], outcomes: ["Esercizi di logica","Interazioni utilizzabili","Un’applicazione da presentare"], originalNotes: { duration: "Circa 300 ore (indicazione dell'originale)", certificate: "Certificato gratuito dopo le verifiche di freeCodeCamp (secondo l'originale)", cost: "Indicato come gratuito." } },
  { id: "graphic", title: "Fondamenti di graphic design", pathId: "design", provider: "alison", level: "Base", url: "https://alison.com/course/graphic-design", language: "Inglese", description: "Studia composizione, colore e tipografia. Costruisci una piccola identità visiva attraverso gli esercizi ROTTA.", topics: ["Elementi visivi","Spazio e composizione","Tipografia","Colore e contrasto","Gerarchia","Coerenza visiva","Brief di progetto","Revisione delle proposte","Presentazione dei lavori"], outcomes: ["Una composizione leggibile","Una direzione visiva","Un progetto documentato"], originalNotes: { duration: "1,5–3 ore (indicazione dell'originale)", certificate: certPaid, cost: costPaid } },
  { id: "social", title: "Strategia per i social media", pathId: "content", provider: "alison", level: "Base", url: "https://alison.com/course/diploma-in-social-media-strategy", language: "Inglese", description: "Collega pubblico, obiettivi e contenuti in un piano editoriale. Confronta gli esempi del corso con le piattaforme attuali.", topics: ["Pubblico e obiettivi","Analisi del contesto","Scelta dei canali","Strategia dei contenuti","Piano editoriale","Gestione della community","Indicatori di risultato","Campagna simulata","Presentazione del piano"], outcomes: ["Un pubblico definito","Un calendario editoriale","Una campagna da presentare"], originalNotes: { duration: "10–15 ore (indicazione dell'originale)", certificate: certPaid, cost: costPaid } },
  { id: "googleads", title: "Fondamenti di Google Ads Search", pathId: "content", provider: "google", level: "Base", url: "https://skillshop.docebosaas.com/learn/courses/10578/foundations-of-ai-powered-search-ads-for-strategists", examUrl: "https://skillshop.docebosaas.com/learn/courses/8692/google-ads-search-certification", language: "Lingua da selezionare su Skillshop", description: "Studia gli annunci sulla rete di ricerca. Il corso preparatorio e l’esame Google Ads Search sono attività distinte.", topics: ["Obiettivi della campagna","Intento di ricerca","Struttura degli annunci","Parole chiave","Messaggi pertinenti","Pianificazione","Misurazione","Revisione della campagna","Preparazione alla certificazione"], outcomes: ["Un obiettivo misurabile","Una campagna simulata","Un piano da discutere"], originalNotes: { duration: "Al tuo ritmo", certificate: "Esame di certificazione separato, indicato come gratuito", cost: "Lezioni indicate come gratuite." } },
  { id: "analytics", title: "Google Analytics Certification (2026)", pathId: "content", provider: "google", level: "Intermedio", url: "https://skillshop.docebosaas.com/learn/courses/18609/google-analytics-certification-2026", language: "Lingua da selezionare su Skillshop", description: "Esplora raccolta dati e report, poi sostieni la valutazione ufficiale. Il percorso formativo è consigliato prima dell’esame.", topics: ["Modello dei dati","Proprietà e privacy","Eventi","Report","Esplorazioni","Obiettivi misurabili","Attribuzione","Integrazioni","Valutazione ufficiale"], outcomes: ["Un piano di misurazione","Un’analisi motivata","Preparazione alla valutazione"], originalNotes: { duration: "Al tuo ritmo", certificate: "Certificazione Google indicata come gratuita (secondo l'originale)", cost: "Indicato come gratuito." } },
];
const UNIT_COURSE: Record<PathId, string[]> = {
  ux: ["boolean","figma","boolean","ux-alison","figma","figma","figma","figma","ux-alison","boolean","figma","boolean"],
  web: ["fcc","fcc","fcc","fcc","javascript","javascript","javascript","javascript","fcc","javascript","javascript","fcc"],
  design: Array(12).fill("graphic"),
  content: ["social","social","social","social","graphic","social","googleads","googleads","analytics","social","social","analytics"],
};
export const getExternalCourse = (id: string) => EXTERNAL_COURSES.find((c) => c.id === id);
/** Corso esterno associato a un capitolo (stessa mappatura del prototipo originale). */
export function externalCourseForLesson(lessonId: string): ExternalCourse | undefined {
  const l = getLesson(lessonId); if (!l) return undefined;
  const n = Number(lessonId.split("-")[1]) - 1;
  return getExternalCourse(UNIT_COURSE[l.pathId][n]!);
}
export const ORIGINAL_SOURCES: [string, string][] = [
  ["freeCodeCamp: gratuità e durata orientativa", "https://www.freecodecamp.org/news/about/"],
  ["freeCodeCamp: nuovo Responsive Web Design ed esame", "https://www.freecodecamp.org/news/freecodecamps-new-responsive-web-design-certification-is-now-live/"],
  ["Google Skillshop: percorsi e corsi", "https://support.google.com/skillshop/answer/14741235?hl=it"],
  ["Google Skillshop: gratuità e condivisione delle credenziali", "https://support.google.com/skillshop/answer/14739859?hl=it"],
  ["Google Ads: requisiti e validità della certificazione", "https://support.google.com/google-ads/answer/9702955?hl=it"],
  ["Alison: certificati a pagamento e Learner Record gratuito", "https://helpcenter.alison.com/en/articles/8206668-why-do-i-have-to-pay-for-the-certificate-if-it-was-a-free-course"],
  ["Boolean: programma e test del corso gratuito", "https://boolean.teachable.com/p/fundamentals-camp-in-ux-ui-design"],
];
export const SOURCE_CHECK_NOTE = "Condizioni riportate dal prototipo originale al 16 novembre 2026, non riverificate da ROTTA: controlla durata, costi e certificati sul sito del fornitore.";
