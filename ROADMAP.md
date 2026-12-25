# Pace Studio AI — roadmap

## Workspace web
- [x] Shell responsive e navigazione Home / Explore / Create / Library / Profile
- [x] Catalogo multi-studio ispirato ai workflow creator
- [x] Gallery Explore con anteprime video e immagini
- [x] Composer per immagini, video e audio
- [x] Selezione modello, aspect ratio, qualità, durata e upload reference UI
- [x] Progetti e richieste salvati localmente
- [x] Netlify Functions proxy foundation
- [x] Pace AI Engine gateway for text tasks (OpenAI and compatible endpoints)
- [x] Connect prompt improvement UI to Pace AI Engine

## Pace AI Engine — prossimi step
- [ ] Configurare la chiave API in Netlify (mai nel frontend)
- [ ] Aggiungere autenticazione, rate limit, quote e misurazione costi prima dell'apertura pubblica
- [ ] Aggiungere selezione provider/modello e catalogo con prezzi e disponibilità aggiornati
- [ ] Integrare provider immagini, video e audio tramite adapter specifici
- [ ] Aggiungere chat creativa persistente con cronologia e contesto progetto

## Backend e generazione reale — da completare
- [ ] Scegliere e collegare provider immagini (API key Netlify)
- [ ] Scegliere e collegare provider video con job asincroni e polling
- [ ] Collegare provider audio, TTS, dubbing, trascrizione e lip-sync
- [ ] Upload sicuro di file e riferimenti con limiti MIME/dimensione
- [ ] Autenticazione Supabase e profili utente
- [ ] Database progetti, generazioni, asset e stato dei job
- [ ] Storage cloud per immagini, video e audio
- [ ] Crediti, preventivo costo prima della generazione, ledger e limiti
- [ ] Retry, annullamento, timeout, moderazione e gestione errori
- [ ] Pagina impostazioni, account, privacy e gestione API
- [ ] Feed Explore dinamico, template duplicabili e condivisione progetti

## YouTube Studio — pubblicazione video
- [ ] Configurare progetto Google Cloud e YouTube Data API v3
- [ ] Implementare OAuth 2.0 server-side con scope minimo youtube.upload
- [ ] Collegare/disconnettere il canale e mostrare il canale autorizzato
- [ ] Conservare refresh token cifrati lato server e associati all'utente
- [ ] Creare schermata Pubblica su YouTube con titolo, descrizione, tag, categoria, miniatura e privacy
- [ ] Implementare upload resumable con avanzamento, retry e ripresa
- [ ] Salvare ID/link YouTube e verificare lo stato di elaborazione
- [ ] Richiedere conferma esplicita prima di ogni pubblicazione pubblica
- [ ] Integrare il flusso con gli asset generati dai provider video reali
- [ ] Testare OAuth, upload, revoca, quote, errori e privacy prima del rilascio

## Regola di prodotto
Non mostrare mai una generazione come completata se il provider non ha restituito un asset reale. Non esporre chiavi API nel frontend. Ogni azione che può consumare crediti deve mostrare il costo e richiedere conferma.

## Stato
L'interfaccia è una base visuale funzionante. I provider esterni e i servizi account/cloud non sono ancora configurati; la funzione server restituisce un errore esplicito finché non viene collegato un adapter reale.
