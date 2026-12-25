import { useEffect, useMemo, useState } from "react";
import {
  Aperture, AudioLines, ArrowLeft, ArrowRight, Bell, Check, ChevronDown, Clapperboard,
  Compass, Film, FolderOpen, Grid2X2, Home, Image as ImageIcon, Layers3, Mic2,
  MoreHorizontal, Plus, Search, Settings, Sparkles, Upload, UserRound, WandSparkles,
  X, Zap, Scissors, Languages, Captions, Expand, RefreshCw, MapPin, Megaphone, Download, MessageCircle
} from "lucide-react";

type Mode = "image" | "video" | "audio";
type Tab = "Home" | "Esplora" | "Crea" | "Libreria" | "Profilo";
type Job = { id: string; mode: Mode; prompt: string; model: string; createdAt: string; status: "waiting-provider" };
type Project = { id: string; title: string; kind: string; updatedAt: string };
type Tool = { id: string; title: string; subtitle: string; category: string; icon: typeof ImageIcon; mode: Mode; tone: string };

const models: Record<Mode, { id: string; name: string; vendor: string; note: string }[]> = {
  image: [
    { id: "flux-pro", name: "Flux Pro", vendor: "Fal / Replicate", note: "Fotorealismo e dettaglio" },
    { id: "flux-schnell", name: "Flux Schnell", vendor: "Open models", note: "Veloce e versatile" },
    { id: "sdxl", name: "Stable Diffusion XL", vendor: "Open models", note: "Stili e controllo" }
  ],
  video: [
    { id: "kling", name: "Kling Video", vendor: "Provider esterno", note: "Movimento cinematografico" },
    { id: "runway", name: "Runway", vendor: "Provider esterno", note: "Video generativo" },
    { id: "wan", name: "Wan Video", vendor: "Open models", note: "Modello open source" }
  ],
  audio: [
    { id: "elevenlabs", name: "ElevenLabs", vendor: "Provider esterno", note: "Voce e narrazione" },
    { id: "openai-audio", name: "OpenAI Audio", vendor: "Provider esterno", note: "Audio e parlato" },
    { id: "whisper", name: "Whisper", vendor: "Open models", note: "Trascrizione" }
  ]
};

const tools: Tool[] = [
  { id: "video", title: "Crea video", subtitle: "Da testo o immagine", category: "VIDEO", icon: Film, mode: "video", tone: "violet" },
  { id: "image", title: "Image Studio", subtitle: "Crea e modifica immagini", category: "IMMAGINI", icon: ImageIcon, mode: "image", tone: "blue" },
  { id: "edit", title: "Edit Studio", subtitle: "Modifica video con un prompt", category: "VIDEO", icon: Scissors, mode: "video", tone: "orange" },
  { id: "swap", title: "Swap Studio", subtitle: "Cambia soggetti e mantieni il movimento", category: "VIDEO", icon: RefreshCw, mode: "video", tone: "pink" },
  { id: "anime", title: "Anime Studio", subtitle: "Crea scene in stile anime", category: "STILI", icon: Sparkles, mode: "image", tone: "purple" },
  { id: "upscale", title: "Upscale", subtitle: "Migliora immagini e video", category: "MIGLIORA", icon: Expand, mode: "image", tone: "cyan" },
  { id: "dubbing", title: "Dubbing Studio", subtitle: "Doppiaggio e nuove voci", category: "AUDIO", icon: AudioLines, mode: "audio", tone: "green" },
  { id: "tts", title: "Text to Speech", subtitle: "Trasforma testo in voce", category: "AUDIO", icon: Mic2, mode: "audio", tone: "gold" },
  { id: "translate", title: "Traduci e lip-sync", subtitle: "Traduzione con sincronizzazione labiale", category: "AUDIO", icon: Languages, mode: "audio", tone: "blue" },
  { id: "captions", title: "Sottotitoli", subtitle: "Aggiungi sottotitoli ai video", category: "VIDEO", icon: Captions, mode: "video", tone: "pink" },
  { id: "town", title: "In This Town", subtitle: "Crea brevi storie in stile game world", category: "VIDEO", icon: MapPin, mode: "video", tone: "violet" },
  { id: "explainer", title: "Explainer Studio", subtitle: "Video narrati e contenuti didattici", category: "VIDEO", icon: MessageCircle, mode: "video", tone: "blue" },
  { id: "marketing", title: "Marketing Studio", subtitle: "Spot e video prodotto", category: "VIDEO", icon: Megaphone, mode: "video", tone: "orange" },
  { id: "download", title: "Importa da URL", subtitle: "Prepara link e contenuti da importare", category: "UTILITY", icon: Download, mode: "video", tone: "cyan" }
];

const samples = [
  { title: "Cinematic journey", type: "VIDEO", tone: "sample-one", length: "VIDEO PREVIEW", media: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=900&q=85" },
  { title: "Mondi immaginari", type: "IMMAGINE", tone: "sample-two", length: "", media: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900&q=85" },
  { title: "Creative motion", type: "VIDEO", tone: "sample-three", length: "VIDEO PREVIEW", media: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", poster: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=900&q=85" },
  { title: "Ritratti creativi", type: "IMMAGINE", tone: "sample-four", length: "", media: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=85" },
  { title: "Future worlds", type: "IMMAGINE", tone: "sample-five", length: "", media: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1100&q=88" },
  { title: "Action stories", type: "VIDEO", tone: "sample-six", length: "VIDEO PREVIEW", media: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", poster: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85" },
  { title: "Design in movimento", type: "VIDEO", tone: "sample-seven", length: "VIDEO PREVIEW", media: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4", poster: "https://images.unsplash.com/photo-1550744769-7d2c7a6a7c7a?w=900&q=85" },
  { title: "Visual inspiration", type: "IMMAGINE", tone: "sample-eight", length: "", media: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1100&q=88" }
];

const initialProjects: Project[] = [
  { id: "p1", title: "Neon city — concept", kind: "Immagini", updatedAt: "Oggi" },
  { id: "p2", title: "Sicilia Shadows — teaser", kind: "Video", updatedAt: "Ieri" },
  { id: "p3", title: "Brand identity", kind: "Immagini", updatedAt: "23 dic" }
];

function readStorage<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; }
  catch { return fallback; }
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const [mode, setMode] = useState<Mode>("image");
  const [activeTool, setActiveTool] = useState("image");
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState(models.image[0].id);
  const [ratio, setRatio] = useState("16:9");
  const [quality, setQuality] = useState("Alta");
  const [duration, setDuration] = useState("5");
  const [projects, setProjects] = useState<Project[]>(() => readStorage("pace-studio-projects", initialProjects));
  const [jobs, setJobs] = useState<Job[]>(() => readStorage("pace-studio-jobs", []));
  const [notice, setNotice] = useState("");
  const [showModels, setShowModels] = useState(false);
  const [referenceName, setReferenceName] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tutti");
  const [improvingPrompt, setImprovingPrompt] = useState(false);

  useEffect(() => { localStorage.setItem("pace-studio-projects", JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem("pace-studio-jobs", JSON.stringify(jobs)); }, [jobs]);

  const selectedModel = useMemo(() => models[mode].find((item) => item.id === model) ?? models[mode][0], [mode, model]);
  const filteredProjects = projects.filter((project) => project.title.toLowerCase().includes(search.toLowerCase()));

  function openTool(tool: Tool) {
    setActiveTool(tool.id);
    setMode(tool.mode);
    setModel(models[tool.mode][0].id);
    setTab("Crea");
  }

  function createProject() {
    const title = window.prompt("Nome del nuovo progetto", "Nuovo progetto Pace");
    if (!title?.trim()) return;
    setProjects((current) => [{ id: crypto.randomUUID(), title: title.trim(), kind: "Progetto", updatedAt: "Adesso" }, ...current]);
    setNotice("Progetto creato nel workspace.");
  }

  async function improvePrompt() {
    if (!prompt.trim()) { setNotice("Scrivi prima un prompt da migliorare."); return; }
    setImprovingPrompt(true);
    try {
      const response = await fetch("/.netlify/functions/pace-ai", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ task: "improve-prompt", prompt: prompt.trim(), mode })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Pace AI Engine non disponibile.");
      if (typeof data.text !== "string" || !data.text.trim()) throw new Error("Il provider non ha restituito un testo valido.");
      setPrompt(data.text.trim());
      setNotice("Prompt migliorato con " + (data.provider || "Pace AI Engine") + ".");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Errore durante il miglioramento del prompt.");
    } finally { setImprovingPrompt(false); }
  }

  function queueDraft() {
    if (!prompt.trim()) { setNotice("Scrivi prima una descrizione."); return; }
    const job: Job = { id: crypto.randomUUID(), mode, prompt: prompt.trim(), model, createdAt: new Date().toISOString(), status: "waiting-provider" };
    setJobs((current) => [job, ...current]);
    setNotice("Bozza salvata. Collegheremo il provider per avviare la generazione reale.");
  }

  function handleUpload(file?: File) {
    if (!file) return;
    setReferenceName(file.name);
    setNotice("File selezionato: " + file.name);
  }

  const nav: { label: Tab; icon: typeof Home }[] = [
    { label: "Home", icon: Home },
    { label: "Esplora", icon: Compass },
    { label: "Crea", icon: Plus },
    { label: "Libreria", icon: Grid2X2 },
    { label: "Profilo", icon: UserRound }
  ];

  return <div className="studio-app">
    <header className="app-header">
      <button className="wordmark" onClick={() => setTab("Home")}><span className="logo-symbol"><Aperture size={21}/></span><span>pace<span className="wordmark-accent">studio</span><small>AI CREATIVE SPACE</small></span></button>
      <div className="header-center"><span className="online-indicator"/> Il tuo spazio creativo</div>
      <div className="header-actions"><button className="header-icon" aria-label="Cerca" onClick={() => setTab("Libreria")}><Search size={18}/></button><button className="header-icon" aria-label="Notifiche" onClick={() => setNotice("Non ci sono nuove notifiche.")}><Bell size={18}/></button><button className="account-chip" onClick={() => setTab("Profilo")}><span>VP</span><b>Vittorio</b><ChevronDown size={14}/></button></div>
    </header>

    <main className="page-content">
      {tab === "Home" && <div className="home-page">
        <section className="hero-banner">
          <div className="hero-copy"><div className="hero-kicker"><Sparkles size={13}/> PACE STUDIO AI</div><h1>Le tue idee.<br/><span>La tua creatività.</span></h1><p>Immagini, video e audio AI. Tutti gli strumenti creativi in un unico spazio.</p><button className="hero-button" onClick={() => setTab("Crea")}>Inizia a creare <ArrowRight size={16}/></button></div>
          <div className="hero-visual"><div className="hero-glow"/><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-orbit orbit-c"/><div className="hero-logo"><Aperture size={66}/></div><span className="floating-tag tag-image"><ImageIcon size={14}/> IMAGE AI</span><span className="floating-tag tag-video"><Film size={14}/> VIDEO AI</span><span className="floating-tag tag-audio"><AudioLines size={14}/> AUDIO AI</span></div>
        </section>

        <section className="section-block tools-block">
          <div className="section-title-row"><div><span className="eyebrow">CREA CON L'AI</span><h2>I tuoi strumenti creativi</h2><p>Scegli uno studio e dai vita alla tua prossima idea.</p></div><button className="view-all" onClick={() => setTab("Esplora")}>Tutti gli strumenti <ArrowRight size={15}/></button></div>
          <div className="tool-grid">{tools.slice(0,6).map((tool) => <button className="tool-card" key={tool.id} onClick={() => openTool(tool)}><span className={"tool-art " + tool.tone}><tool.icon size={25}/><span className="art-spark">✦</span></span><span className="tool-text"><small>{tool.category}</small><b>{tool.title}</b><span>{tool.subtitle}</span></span><ArrowRight className="tool-arrow" size={16}/></button>)}</div>
        </section>

        <section className="section-block explore-block">
          <div className="section-title-row"><div><span className="eyebrow">ISPIRAZIONE</span><h2>Esplora le creazioni</h2><p>Scopri video, immagini e workflow da cui partire.</p></div><button className="view-all" onClick={() => setTab("Esplora")}>Esplora tutto <ArrowRight size={15}/></button></div>
          <div className="sample-grid">{samples.slice(0,4).map((sample) => <button className="sample-card" key={sample.title} onClick={() => { setMode(sample.type === "VIDEO" ? "video" : "image"); setActiveTool(sample.type === "VIDEO" ? "video" : "image"); setTab("Crea"); }}><div className="sample-art sample-media">
        {sample.type === "VIDEO" ? <video src={sample.media} poster={sample.poster} muted loop playsInline autoPlay preload="none"/> : <img src={sample.media} alt={sample.title} loading="lazy"/>}
        {sample.type === "VIDEO" && <span className="sample-play"><Film size={15}/> VIDEO</span>}
        <span className="sample-type">{sample.type}</span>
      </div><b>{sample.title}</b></button>)}</div>
        </section>

        <section className="section-block projects-block"><div className="section-title-row"><div><span className="eyebrow">IL TUO LAVORO</span><h2>Progetti recenti</h2></div><button className="view-all" onClick={() => setTab("Libreria")}>Apri libreria <ArrowRight size={15}/></button></div><div className="recent-projects">{projects.slice(0,3).map((project,index) => <button className="recent-project" key={project.id} onClick={() => { setTab("Libreria"); setNotice("Progetto: " + project.title); }}><span className={"project-thumb project-" + index}>{index === 0 ? <Aperture size={23}/> : index === 1 ? <Clapperboard size={23}/> : <Layers3 size={23}/>}</span><span><b>{project.title}</b><small>{project.kind} · {project.updatedAt}</small></span><MoreHorizontal size={18}/></button>)}<button className="add-project" onClick={createProject}><Plus size={19}/><span>Nuovo progetto</span></button></div></section>
      </div>}

      {tab === "Esplora" && <div className="subpage"><div className="page-heading"><span className="eyebrow">SCOPRI E ISPIRATI</span><h1>Esplora</h1><p>Strumenti creativi, modelli e idee per i tuoi prossimi contenuti.</p></div><div className="explore-feature"><div><span className="eyebrow">PACE CREATIVE TOOLS</span><h2>Un mondo di possibilità.</h2><p>Dal primo prompt al contenuto finale: scegli lo strumento giusto per ogni progetto.</p><button className="hero-button" onClick={() => setTab("Crea")}>Crea qualcosa <ArrowRight size={15}/></button></div><div className="feature-symbol"><Aperture size={82}/></div></div><div className="section-title-row explore-tools-heading"><div><h2>Tutti gli strumenti</h2><p>Seleziona uno studio per iniziare.</p></div></div><div className="tool-grid all-tools">{tools.map((tool) => <button className="tool-card" key={tool.id} onClick={() => openTool(tool)}><span className={"tool-art " + tool.tone}><tool.icon size={25}/></span><span className="tool-text"><small>{tool.category}</small><b>{tool.title}</b><span>{tool.subtitle}</span></span><ArrowRight className="tool-arrow" size={16}/></button>)}</div><div className="section-title-row gallery-heading"><div><h2>Idee dalla community</h2><p>Anteprime video e immagini: seleziona un esempio e apri lo studio creativo.</p></div></div><div className="sample-grid">{samples.map((sample) => <button className="sample-card" key={sample.title} onClick={() => { setMode(sample.type === "VIDEO" ? "video" : "image"); setActiveTool(sample.type === "VIDEO" ? "video" : "image"); setTab("Crea"); }}><div className="sample-art sample-media">
        {sample.type === "VIDEO" ? <video src={sample.media} poster={sample.poster} muted loop playsInline autoPlay preload="none"/> : <img src={sample.media} alt={sample.title} loading="lazy"/>}
        {sample.type === "VIDEO" && <span className="sample-play"><Film size={15}/> VIDEO</span>}
        <span className="sample-type">{sample.type}</span>
      </div><b>{sample.title}</b></button>)}</div></div>}

      {tab === "Crea" && <div className="subpage create-page"><button className="back-link" onClick={() => setTab("Home")}><ArrowLeft size={15}/> Torna alla Home</button><div className="page-heading"><span className="eyebrow">CREATIVE STUDIO</span><h1>{tools.find((item) => item.id === activeTool)?.title ?? "Crea contenuto"}</h1><p>Descrivi quello che immagini. Scegli il modello e prepara la tua creazione.</p></div><div className="creator-layout"><section className="creator-panel"><div className="mode-switch"><button className={mode === "image" ? "selected" : ""} onClick={() => {setMode("image");setModel(models.image[0].id);setActiveTool("image");}}><ImageIcon size={16}/> Immagine</button><button className={mode === "video" ? "selected" : ""} onClick={() => {setMode("video");setModel(models.video[0].id);setActiveTool("video");}}><Film size={16}/> Video</button><button className={mode === "audio" ? "selected" : ""} onClick={() => {setMode("audio");setModel(models.audio[0].id);setActiveTool("tts");}}><AudioLines size={16}/> Audio</button></div><label className="field-label">DESCRIVI LA TUA IDEA</label><textarea className="main-prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={mode === "image" ? "Descrivi l'immagine che vuoi creare..." : mode === "video" ? "Descrivi la scena, il movimento e lo stile del video..." : "Scrivi il testo o descrivi la voce che vuoi ottenere..."}/><div className="prompt-bottom"><span>{prompt.length} caratteri</span><button onClick={improvePrompt} disabled={improvingPrompt}><Sparkles size={14}/> {improvingPrompt ? "Pace AI sta lavorando..." : "Migliora prompt"}</button></div><div className="creator-settings"><div className="field-group model-group"><label className="field-label">MODELLO AI</label><button className="model-picker" onClick={() => setShowModels(!showModels)}><span><Sparkles size={16}/></span><b>{selectedModel.name}<small>{selectedModel.vendor}</small></b><ChevronDown size={15}/></button>{showModels && <div className="model-options">{models[mode].map((item) => <button key={item.id} onClick={() => {setModel(item.id);setShowModels(false);}}><span><b>{item.name}</b><small>{item.note} · {item.vendor}</small></span>{model === item.id && <Check size={16}/>}</button>)}</div>}</div><div className="field-group"><label className="field-label">FORMATO</label><select value={ratio} onChange={(e) => setRatio(e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option><option>4:5</option><option>3:2</option></select></div><div className="field-group"><label className="field-label">QUALITÀ</label><select value={quality} onChange={(e) => setQuality(e.target.value)}><option>Standard</option><option>Alta</option><option>Ultra</option></select></div>{mode === "video" && <div className="field-group"><label className="field-label">DURATA</label><select value={duration} onChange={(e) => setDuration(e.target.value)}><option value="5">5 secondi</option><option value="10">10 secondi</option><option value="15">15 secondi</option></select></div>}</div><label className="reference-upload"><Upload size={16}/><span>{referenceName || "Carica un file di riferimento"}</span><input type="file" accept="image/*,video/*,audio/*" onChange={(e) => handleUpload(e.target.files?.[0])}/></label><div className="creator-submit"><span><Zap size={14}/> Il costo sarà mostrato prima dell'invio</span><button className="hero-button" onClick={queueDraft}><WandSparkles size={16}/> Genera contenuto</button></div></section><aside className="creator-aside"><div className="aside-preview"><div className="preview-orbit"><Aperture size={54}/></div><span>IL TUO PROSSIMO PROGETTO</span><p>La creatività inizia da una semplice idea.</p></div><div className="aside-note"><Sparkles size={17}/><div><b>Un solo spazio, tanti modelli</b><small>Potrai scegliere tra diversi motori AI e strumenti specializzati.</small></div></div></aside></div>{jobs.length > 0 && <section className="section-block"><div className="section-title-row"><div><h2>Le tue richieste</h2></div></div>{jobs.slice(0,4).map((job) => <div className="job-item" key={job.id}><span>{job.mode === "image" ? <ImageIcon size={16}/> : job.mode === "video" ? <Film size={16}/> : <Mic2 size={16}/>}</span><div><b>{job.prompt}</b><small>{models[job.mode].find((item) => item.id === job.model)?.name} · {new Date(job.createdAt).toLocaleString("it-IT")}</small></div><em>Provider da configurare</em></div>)}</section>}</div>}

      {tab === "Libreria" && <div className="subpage"><div className="page-heading"><span className="eyebrow">IL TUO SPAZIO</span><h1>Libreria</h1><p>Progetti, contenuti e creazioni salvate.</p></div><div className="library-toolbar"><div className="library-search"><Search size={16}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cerca nella libreria..."/></div><button className="new-library-button" onClick={createProject}><Plus size={16}/> Nuovo progetto</button></div><div className="filter-pills">{["Tutti","Immagini","Video","Progetto"].map((item) => <button className={filter === item ? "active" : ""} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="library-grid">{filteredProjects.filter((item) => filter === "Tutti" || item.kind === filter).map((project,index) => <button className="library-card" key={project.id}><div className={"library-art project-" + (index % 3)}><FolderOpen size={29}/><span>{project.kind}</span></div><b>{project.title}</b><small>{project.updatedAt}</small></button>)}{filteredProjects.length === 0 && <div className="empty-library">Nessun progetto trovato.</div>}</div><div className="library-info"><FolderOpen size={18}/><span>I tuoi progetti vengono salvati in questo browser. La sincronizzazione cloud sarà aggiunta in una fase successiva.</span></div></div>}

      {tab === "Profilo" && <div className="subpage profile-page"><div className="page-heading"><span className="eyebrow">IL TUO ACCOUNT</span><h1>Profilo</h1><p>Gestisci il tuo spazio creativo Pace.</p></div><div className="profile-card"><div className="profile-avatar-large">VP</div><div><h2>Vittorio Pace</h2><p>Account personale</p><span className="profile-status"><span/> Workspace attivo</span></div><button className="profile-edit" onClick={() => setNotice("Le impostazioni account saranno disponibili con il sistema di autenticazione.")}>Modifica profilo</button></div><div className="profile-menu"><button onClick={() => setNotice("Le impostazioni saranno attivate nella prossima fase.")}><Settings size={18}/><span><b>Impostazioni</b><small>Preferenze e account</small></span><ArrowRight size={16}/></button><button onClick={() => setTab("Libreria")}><FolderOpen size={18}/><span><b>I miei progetti</b><small>{projects.length} progetti salvati</small></span><ArrowRight size={16}/></button><button onClick={() => setNotice("Crediti AI: provider non ancora collegato.")}><Zap size={18}/><span><b>Crediti AI</b><small>Provider non collegato</small></span><ArrowRight size={16}/></button></div><div className="profile-footer">Pace Studio AI · Creative workspace</div></div>}
    </main>

    <nav className="bottom-nav">{nav.map((item) => <button key={item.label} className={tab === item.label ? "active" : ""} onClick={() => {setTab(item.label);setShowModels(false);}}><span className={item.label === "Crea" ? "nav-create-icon" : ""}><item.icon size={item.label === "Crea" ? 22 : 19}/></span><small>{item.label}</small></button>)}</nav>
    {notice && <div className="toast"><span className="toast-dot"/>{notice}<button onClick={() => setNotice("")} aria-label="Chiudi"><X size={14}/></button></div>}
  </div>;
}