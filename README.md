# Pace Studio AI

**Creative workspace by Pace — immagini, video, audio e strumenti AI in un'unica web app.**

Pace Studio AI prende ispirazione dalla struttura dei creative workspace moderni (strumenti specializzati, feed Explore, progetti e libreria), con identità grafica Pace e navigazione Home / Esplora / Crea / Libreria / Profilo.

## Interfaccia disponibile
- Home creativa con strumenti, anteprime video e immagini.
- Explore con catalogo di studi e gallery media.
- Studi: Create Video, Image Studio, Edit Studio, Swap Studio, Anime Studio, In This Town, Explainer Studio, Marketing Studio, Upscale, Dubbing, Text to Speech, Translate/Lip-sync, Captions e import URL.
- Composer per immagine/video/audio con modello, formato, qualità, durata e file di riferimento.
- Libreria e progetti locali, profilo e navigazione mobile.
- Netlify Functions come livello server per collegare provider senza esporre chiavi nel browser.
- Roadmap YouTube Studio: collegamento canale Google, preparazione metadati e pubblicazione con upload riprendibile (integrazione ancora da configurare).

## Stato reale delle funzioni
La UI e le anteprime sono presenti. Le anteprime video sono contenuti dimostrativi pubblici, non generazioni Pace. La generazione AI reale, gli account, i crediti, l'archiviazione cloud, la pubblicazione YouTube, il feed dinamico e le funzioni avanzate richiedono provider/API, credenziali server e database. La pubblicazione YouTube è specificata in `docs/YOUTUBE_PUBLISHING.md`, ma non è ancora operativa. Il backend risponde esplicitamente con provider non configurato: non simula file generati.

## Stack e deploy
- React 18, TypeScript, Vite.
- Netlify hosting + Netlify Functions.
- Supabase consigliato per Auth, database e Storage.
- Provider adapters server-side only. Non mettere segreti in variabili `VITE_*`.

Netlify: build `npm run build`, publish `dist`, functions `netlify/functions`.

## Configurazione e prossimi passi
Vedi `docs/PROVIDERS.md`, `.env.example` e `ROADMAP.md`. Prima di attivare generazioni a pagamento servono provider selezionati, stima crediti/costi, consenso esplicito, quote, autenticazione e controlli anti-abuso.
