# Pace Studio AI

**Creative workspace by Pace — immagini, video, audio e strumenti AI in un'unica web app.**

Pace Studio AI prende ispirazione dalla struttura dei creative workspace moderni (strumenti specializzati, feed Explore, progetti e libreria), con identità grafica Pace e navigazione Home / Esplora / Crea / Libreria / Profilo.

## Interfaccia disponibile
- Home creativa con strumenti, anteprime video e immagini.
- Explore con catalogo di studi e gallery media.
- Studi: Create Video, Image Studio, Edit Studio, Swap Studio, Anime Studio, In This Town, Explainer Studio, Marketing Studio, Upscale, Dubbing, Text to Speech, Translate/Lip-sync, Captions e import URL.
- Composer per immagine/video/audio con modello, formato, qualità, durata e file di riferimento.
- Libreria e progetti locali, profilo e navigazione mobile.
- Pace AI Engine con un unico modello testuale cloud: OpenAI GPT-OSS 20B ospitato da Groq.
- Gateway Netlify server-side: PC, tablet e smartphone usano lo stesso endpoint; nessuna installazione o GPU locale richiesta.
- Miglioramento prompt collegato a Pace AI Engine (richiede `GROQ_API_KEY` nelle variabili Netlify).
- Roadmap YouTube Studio: collegamento canale Google e pubblicazione con upload riprendibile (integrazione ancora da configurare).

## Stato reale delle funzioni
La UI e le anteprime sono presenti. Le anteprime video sono contenuti dimostrativi pubblici, non generazioni Pace. Il gateway è predisposto per GPT-OSS 20B su Groq, ma resta inattivo finché non viene aggiunta la chiave segreta `GROQ_API_KEY` in Netlify. Il modello testuale migliora prompt e risponde in chat: non genera direttamente immagini, video o audio. La generazione media reale, gli account, i crediti, l'archiviazione cloud e la pubblicazione YouTube richiedono ancora servizi e integrazioni specifiche. Prima di aprire il gateway a tutti servono autenticazione, quote per utente e protezione anti-abuso.

## Stack e deploy
- React 18, TypeScript, Vite.
- Netlify hosting + Netlify Functions.
- Supabase consigliato per Auth, database e Storage.
- Provider adapters server-side only. Non mettere segreti in variabili `VITE_*`.

Netlify: build `npm run build`, publish `dist`, functions `netlify/functions`.

## Configurazione e prossimi passi
Vedi `docs/PROVIDERS.md`, `.env.example` e `ROADMAP.md`. Ogni azione che può consumare quote deve avere limiti, monitoraggio e protezione prima del rilascio pubblico.
