# Pace Studio AI — roadmap

## Workspace web
- [x] Shell responsive e navigazione Home / Explore / Create / Library / Profile
- [x] Catalogo multi-studio ispirato ai workflow creator
- [x] Gallery Explore con anteprime video e immagini
- [x] Composer per immagini, video e audio
- [x] Selezione modello, aspect ratio, qualità, durata e upload reference UI
- [x] Progetti e richieste salvati localmente
- [x] Netlify Functions proxy foundation
- [x] Pace AI Engine gateway predisposto per GPT-OSS 20B su Groq
- [x] Gateway server-side compatibile con uso da PC, tablet e smartphone
- [x] Connect prompt improvement UI to Pace AI Engine

## Pace AI Engine — prossimi step
- [ ] Aggiungere GROQ_API_KEY alle variabili Netlify e verificare una risposta reale
- [ ] Aggiungere autenticazione Supabase, rate limit per utente e protezione anti-abuso prima dell'apertura pubblica
- [ ] Monitorare la quota gratuita condivisa Groq e mostrare un messaggio chiaro quando è esaurita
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
Non mostrare mai una generazione come completata se il provider non ha restituito un asset reale. Non esporre chiavi API nel frontend. Ogni azione che può consumare quote deve mostrare limiti, monitoraggio e protezione prima del rilascio pubblico.

## Stato
L'interfaccia è una base visuale funzionante. Il gateway testuale è predisposto per GPT-OSS 20B su Groq ma necessita della chiave segreta Netlify e di test end-to-end. Le funzioni media, account e cloud non sono ancora operative.
