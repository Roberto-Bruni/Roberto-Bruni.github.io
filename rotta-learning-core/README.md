# ROTTA — Modulo di apprendimento

Un estratto riutilizzabile del prototipo ROTTA, pensato per sperimentare le regole di un percorso formativo digitale italiano.

## Avvio

Richiede Node.js 24 o successivo. Non richiede un database, credenziali o dipendenze esterne.

```sh
npm test
npm run demo
```

## Moduli

- `src/content/curriculum.ts`: metadati per quattro percorsi, dodici livelli e quarantotto lezioni; link a risorse esterne.
- `src/lib/assessment.ts`: punteggi, validazione dei tentativi, controllo di nuovi tentativi e rubriche.
- `src/lib/progression.ts`: prerequisiti, azione successiva e avanzamento.
- `src/lib/study.ts`: stima del tempo di studio sulla base delle preferenze.
- `src/lib/certificates.ts`: validazione dei dati inseriti per i certificati esterni; non certifica l'autenticità.
- `src/lib/contrast.ts`: calcolo del contrasto e coppie di colori del prototipo.
- `src/lib/labels.ts`: etichette italiane degli stati.

La soglia di superamento è 80/100. I risultati e gli stati forniti dal client non sono attendibili: per una vera piattaforma è necessario effettuare il controllo sul server e proteggere le chiavi di risposta. I metadati non includono i testi integrali delle lezioni, dati degli utenti, credenziali o configurazioni del servizio di produzione.

Le risorse di terzi sono collegamenti di riferimento; costi, disponibilità e certificazioni devono essere verificati presso i fornitori.

## Provenienza

I moduli provengono dal codice ROTTA del 17 novembre 2026. In questo estratto sono stati adattati gli import per Node.js e il runner dei test. Non è una distribuzione autonoma dell'intera piattaforma.
