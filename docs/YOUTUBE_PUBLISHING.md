# YouTube Studio — integrazione prevista

## Obiettivo
Consentire a Pace Studio AI di generare un video, rifinirlo e pubblicarlo sul canale YouTube autorizzato dall'utente, senza uscire da Pace.

## Flusso utente
1. L'utente collega il proprio canale tramite Google OAuth 2.0.
2. Pace mostra il canale autorizzato e consente di revocare il collegamento.
3. L'utente crea il video con un provider video configurato e attende che l'asset sia realmente disponibile.
4. Nella schermata Pubblica su YouTube, Pace propone titolo, descrizione, tag, categoria, lingua, miniatura e visibilità.
5. L'utente visualizza l'anteprima e conferma esplicitamente il caricamento.
6. Pace carica il file con il protocollo resumable upload, mostra l'avanzamento e gestisce retry/interruzioni.
7. Al completamento, Pace salva l'ID e il link del video e mostra lo stato di elaborazione YouTube.

## API ufficiali
- OAuth 2.0 con scope minimo: `https://www.googleapis.com/auth/youtube.upload`.
- Recupero del canale autenticato con YouTube Data API.
- Upload tramite `videos.insert` e protocollo resumable.
- Metadati: titolo, descrizione, tag, categoria e privacy status.
- Visibilità iniziale consigliata: `private` o `unlisted`; mai pubblicare pubblicamente senza conferma esplicita.
- Conservare refresh token solo lato server, cifrato e associato all'utente autenticato.
- Non inserire client secret, refresh token o service credentials nel frontend, in localStorage o nel repository.

## Requisiti infrastrutturali
- Progetto Google Cloud con YouTube Data API v3 abilitata.
- OAuth Client ID di tipo Web application e URI di redirect HTTPS autorizzato.
- Variabili Netlify server-side: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, `TOKEN_ENCRYPTION_KEY`.
- Autenticazione utenti e database sicuro (Supabase consigliato) per associare il canale e conservare token cifrati.
- Storage cloud per gli asset video e le miniature.
- Funzioni server per OAuth start/callback/disconnect, creazione upload session, verifica stato e revoca.
- Upload resumable con retry/backoff, controllo MIME/dimensione e gestione dei limiti API.

## Regole di sicurezza e prodotto
- L'utente autorizza il proprio account Google: Pace non chiede mai password Google.
- Chiedere solo lo scope necessario all'upload.
- Non pubblicare automaticamente senza una conferma finale dell'utente.
- Rendere visibile la privacy selezionata prima dell'invio.
- Non dichiarare un video caricato finché YouTube non restituisce un ID video.
- Gestire errori OAuth, token revocati, quota esaurita, upload interrotto e video ancora in elaborazione.
- Rispettare policy, copyright e linee guida YouTube; l'utente resta responsabile del contenuto e dei diritti.
- Non simulare collegamenti o upload quando mancano credenziali o backend.

## Stato
Specifica tecnica e piano di prodotto. L'integrazione non è ancora attiva: mancano credenziali Google OAuth, storage/database sicuro, funzioni OAuth/upload e provider video reale.
