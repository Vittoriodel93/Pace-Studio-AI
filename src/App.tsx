import { useEffect, useMemo, useState } from "react";
import {
  Aperture, AudioLines, Bell, ChevronDown, ChevronRight, CircleHelp, Clapperboard,
  Clock3, Command, Compass, Download, Film, FolderOpen, Grid2X2, Image as ImageIcon,
  Layers3, Menu, Mic2, MoreHorizontal, Plus, Search, Settings2, Sparkles, Upload,
  WandSparkles, X, Zap
} from "lucide-react";

type Mode = "image" | "video" | "audio";
type Job = { id: string; mode: Mode; prompt: string; model: string; createdAt: string; status: "draft" | "waiting-provider" };
type Project = { id: string; title: string; kind: string; updatedAt: string };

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
  const [mode, setMode] = useState<Mode>("image");
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState(models.image[0].id);
  const [ratio, setRatio] = useState("16:9");
  const [quality, setQuality] = useState("Alta");
  const [duration, setDuration] = useState("5");
  const [activeNav, setActiveNav] = useState("Crea");
  const [projects, setProjects] = useState<Project[]>(() => readStorage("pace-studio-projects", initialProjects));
  const [jobs, setJobs] = useState<Job[]>(() => readStorage("pace-studio-jobs", []));
  const [notice, setNotice] = useState("Workspace pronto. Collega un provider per avviare le generazioni reali.");
  const [showModels, setShowModels] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [search, setSearch] = useState("");
  const [referenceName, setReferenceName] = useState("");

  useEffect(() => { localStorage.setItem("pace-studio-projects", JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem("pace-studio-jobs", JSON.stringify(jobs)); }, [jobs]);

  const selectedModel = useMemo(() => models[mode].find((item) => item.id === model) ?? models[mode][0], [mode, model]);
  const filteredProjects = projects.filter((project) => project.title.toLowerCase().includes(search.toLowerCase()));

  function changeMode(next: Mode) {
    setMode(next);
    setModel(models[next][0].id);
    setNotice("Modalità " + (next === "image" ? "immagine" : next === "video" ? "video" : "audio") + " selezionata.");
  }

  function createProject() {
    const title = window.prompt("Nome del nuovo progetto", "Nuovo progetto Pace");
    if (!title?.trim()) return;
    setProjects((current) => [{ id: crypto.randomUUID(), title: title.trim(), kind: "Progetto", updatedAt: "Adesso" }, ...current]);
    setNotice("Progetto creato nel workspace locale.");
  }

  function queueDraft() {
    if (!prompt.trim()) { setNotice("Scrivi prima una descrizione per la creazione."); return; }
    const job: Job = { id: crypto.randomUUID(), mode, prompt: prompt.trim(), model, createdAt: new Date().toISOString(), status: "waiting-provider" };
    setJobs((current) => [job, ...current]);
    setNotice("Richiesta salvata. La generazione reale sarà disponibile dopo la configurazione del provider.");
  }

  function handleUpload(file?: File) {
    if (!file) return;
    setReferenceName(file.name);
    setNotice("File selezionato: " + file.name + ". Il caricamento cloud sarà attivato con lo storage.");
  }

  const nav = [
    { label: "Crea", icon: WandSparkles },
    { label: "Esplora", icon: Compass },
    { label: "Progetti", icon: FolderOpen },
    { label: "Libreria", icon: Grid2X2 }
  ];

  return <div className="app-shell">
    <aside className={"sidebar " + (showMobileNav ? "sidebar-open" : "")}>
      <div className="brand-row">
        <div className="brand-mark"><Aperture size={23} strokeWidth={2.2} /></div>
        <div className="brand-name">pace<span>studio</span><small>AI CREATIVE WORKSPACE</small></div>
        <button className="icon-btn mobile-close" onClick={() => setShowMobileNav(false)} aria-label="Chiudi menu"><X size={18}/></button>
      </div>
      <button className="workspace-switch"><div className="workspace-avatar">P</div><span><b>Personal workspace</b><small>Piano di lavoro</small></span><ChevronDown size={15}/></button>
      <div className="side-label">WORKSPACE</div>
      <nav className="main-nav">{nav.map((item) => <button key={item.label} className={activeNav === item.label ? "nav-item active" : "nav-item"} onClick={() => { setActiveNav(item.label); setShowMobileNav(false); }}><item.icon size={18}/>{item.label}{item.label === "Progetti" && <span className="nav-count">{projects.length}</span>}</button>)}</nav>
      <div className="side-label recent-label">RECENTI <button className="tiny-icon" onClick={createProject}><Plus size={14}/></button></div>
      <div className="recent-list">{projects.slice(0, 4).map((project) => <button key={project.id} className="recent-item" onClick={() => { setActiveNav("Progetti"); setNotice("Progetto selezionato: " + project.title); }}><span className="recent-dot"/><span>{project.title}</span></button>)}</div>
      <div className="sidebar-bottom">
        <div className="credits-card"><div className="credits-top"><Zap size={15}/><b>Crediti AI</b><span>—</span></div><div className="credits-value">Provider non collegato</div><div className="credits-track"><span/></div><small>Configura un motore AI per iniziare</small></div>
        <button className="nav-item"><Settings2 size={18}/>Impostazioni</button>
        <button className="profile-row"><div className="profile-avatar">VP</div><span><b>Vittorio Pace</b><small>Account personale</small></span><MoreHorizontal size={18}/></button>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="top-left"><button className="icon-btn mobile-menu" onClick={() => setShowMobileNav(true)} aria-label="Apri menu"><Menu size={19}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{activeNav}</b></div></div>
        <div className="top-actions"><div className="search-box"><Search size={16}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cerca progetti..." /><kbd>⌘ K</kbd></div><button className="icon-btn" aria-label="Aiuto"><CircleHelp size={18}/></button><button className="icon-btn notification" aria-label="Notifiche"><Bell size={18}/><i/></button><div className="top-avatar">VP</div></div>
      </header>

      {activeNav === "Crea" ? <div className="content-wrap">
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> IL TUO LABORATORIO CREATIVO</div><h1>Immagina. Crea. <span>Realizza.</span></h1><p>Un solo spazio per trasformare le tue idee in immagini, video e storie.</p></div><button className="outline-btn" onClick={createProject}><Plus size={16}/> Nuovo progetto</button></section>
        <section className="studio-grid">
          <div className="create-panel">
            <div className="panel-heading"><div><span className="panel-kicker">CREATIVE STUDIO</span><h2>Cosa vuoi creare oggi?</h2></div><div className="live-pill"><span/> WORKSPACE</div></div>
            <div className="mode-tabs">
              <button className={mode === "image" ? "mode-tab selected" : "mode-tab"} onClick={() => changeMode("image")}><ImageIcon size={17}/> Immagine</button>
              <button className={mode === "video" ? "mode-tab selected" : "mode-tab"} onClick={() => changeMode("video")}><Film size={17}/> Video</button>
              <button className={mode === "audio" ? "mode-tab selected" : "mode-tab"} onClick={() => changeMode("audio")}><AudioLines size={17}/> Audio</button>
            </div>
            <div className="prompt-label"><span>DESCRIVI LA TUA IDEA</span><span className="optional">Sii creativo, i dettagli fanno la differenza</span></div>
            <div className="prompt-wrap"><textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={mode === "image" ? "Un paesaggio siciliano al tramonto, luce cinematografica, dettagli realistici..." : mode === "video" ? "Una ripresa aerea cinematografica sopra la costa siciliana, mare turchese..." : "Una voce narrante calda e coinvolgente, in italiano..."} /><div className="prompt-footer"><span>{prompt.length} caratteri</span><button className="enhance-btn" onClick={() => setNotice("L'assistente prompt sarà collegato a un modello linguistico nella prossima fase.")}><Sparkles size={14}/> Migliora prompt</button></div></div>
            <div className="settings-grid">
              <div className="setting-field model-field"><label>MODELLO AI</label><button className="select-control model-select" onClick={() => setShowModels(!showModels)}><span className="model-glyph"><Sparkles size={15}/></span><span className="select-copy"><b>{selectedModel.name}</b><small>{selectedModel.vendor}</small></span><ChevronDown size={16}/></button>{showModels && <div className="model-menu">{models[mode].map((item) => <button key={item.id} onClick={() => { setModel(item.id); setShowModels(false); }}><span><b>{item.name}</b><small>{item.note} · {item.vendor}</small></span>{model === item.id && <span className="check-mark">✓</span>}</button>)}</div>}</div>
              <div className="setting-field"><label>FORMATO</label><div className="select-wrap"><select value={ratio} onChange={(e) => setRatio(e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option><option>4:5</option><option>3:2</option></select><ChevronDown size={14}/></div></div>
              <div className="setting-field"><label>QUALITÀ</label><div className="select-wrap"><select value={quality} onChange={(e) => setQuality(e.target.value)}><option>Standard</option><option>Alta</option><option>Ultra</option></select><ChevronDown size={14}/></div></div>
              {mode === "video" && <div className="setting-field"><label>DURATA</label><div className="select-wrap"><select value={duration} onChange={(e) => setDuration(e.target.value)}><option value="5">5 secondi</option><option value="10">10 secondi</option><option value="15">15 secondi</option></select><ChevronDown size={14}/></div></div>}
            </div>
            <div className="reference-row"><label className="upload-reference"><Upload size={15}/><span>{referenceName || "Aggiungi immagine di riferimento"}</span><input type="file" accept="image/*,video/*,audio/*" onChange={(e) => handleUpload(e.target.files?.[0])}/></label><span className="reference-hint">Opzionale · JPG, PNG, MP4</span></div>
            <div className="generate-row"><div className="cost-hint"><Zap size={14}/><span>Il costo sarà mostrato prima dell'invio</span></div><button className="generate-btn" onClick={queueDraft}><WandSparkles size={17}/> Crea contenuto <span>→</span></button></div>
          </div>
          <aside className="right-rail">
            <div className="rail-card inspiration-card"><div className="rail-title"><div><span className="panel-kicker">ISPIRAZIONE</span><h3>Esplora possibilità</h3></div><button className="tiny-icon"><MoreHorizontal size={17}/></button></div><div className="inspiration-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><Aperture size={38}/></div><span className="art-star star-one">✦</span><span className="art-star star-two">✧</span><span className="art-star star-three">✦</span><div className="art-caption">YOUR IDEAS, REIMAGINED</div></div><p>Combina modelli e strumenti creativi per dare forma a nuove idee.</p><button className="text-link" onClick={() => { setActiveNav("Esplora"); setNotice("La galleria pubblica di ispirazione sarà aggiunta in una prossima fase."); }}>Scopri gli strumenti <ChevronRight size={15}/></button></div>
            <div className="rail-card quick-card"><div className="rail-title"><div><span className="panel-kicker">IL TUO FLUSSO</span><h3>Un processo, tante possibilità</h3></div><Layers3 size={18} className="muted-icon"/></div><div className="workflow-steps"><div className="workflow-step"><span className="step-number">01</span><div><b>Scegli un modello</b><small>Trova il motore più adatto</small></div></div><div className="workflow-step"><span className="step-number">02</span><div><b>Descrivi la tua idea</b><small>Prompt, stile e riferimenti</small></div></div><div className="workflow-step"><span className="step-number">03</span><div><b>Genera e perfeziona</b><small>Organizza i risultati nel progetto</small></div></div></div></div>
            <div className="status-card"><span className="status-icon"><Command size={16}/></span><div><b>Il tuo spazio creativo</b><small>Progetti e bozze vengono salvati in questo browser.</small></div></div>
          </aside>
        </section>

        <section className="bottom-section"><div className="section-heading"><div><span className="panel-kicker">CONTINUA DA DOVE ERI</span><h2>Progetti recenti</h2></div><button className="text-link" onClick={() => setActiveNav("Progetti")}>Tutti i progetti <ChevronRight size={15}/></button></div><div className="project-grid">{filteredProjects.slice(0,3).map((project, index) => <button className="project-card" key={project.id} onClick={() => setNotice("Hai selezionato: " + project.title)}><div className={"project-art art-" + index}><span className="project-art-icon">{index === 0 ? <Aperture size={30}/> : index === 1 ? <Clapperboard size={30}/> : <Layers3 size={30}/>}</span><span className="project-kind">{project.kind}</span></div><div className="project-meta"><div><b>{project.title}</b><small><Clock3 size={12}/> {project.updatedAt}</small></div><MoreHorizontal size={18}/></div></button>)}</div></section>
        {jobs.length > 0 && <section className="jobs-section"><div className="section-heading"><div><span className="panel-kicker">ATTIVITÀ</span><h2>Richieste salvate</h2></div><span className="job-count">{jobs.length} bozze</span></div><div className="job-list">{jobs.slice(0,3).map((job) => <div className="job-row" key={job.id}><span className="job-mode">{job.mode === "image" ? <ImageIcon size={16}/> : job.mode === "video" ? <Film size={16}/> : <Mic2 size={16}/>}</span><div><b>{job.prompt}</b><small>{models[job.mode].find((item) => item.id === job.model)?.name} · {new Date(job.createdAt).toLocaleString("it-IT")}</small></div><span className="job-status">Provider da configurare</span></div>)}</div></section>}
      </div> : <div className="content-wrap secondary-view"><div className="eyebrow"><span className="eyebrow-line"/> PACE STUDIO AI</div><h1>{activeNav}</h1><p className="secondary-intro">{activeNav === "Esplora" ? "Scopri strumenti, modelli e flussi creativi." : activeNav === "Progetti" ? "Tutti i tuoi progetti, raccolti in un unico spazio." : "I tuoi contenuti e file creativi."}</p>{activeNav === "Progetti" ? <div className="project-grid expanded">{projects.map((project, index) => <button className="project-card" key={project.id}><div className={"project-art art-" + (index % 3)}><span className="project-art-icon"><FolderOpen size={30}/></span><span className="project-kind">{project.kind}</span></div><div className="project-meta"><div><b>{project.title}</b><small><Clock3 size={12}/> {project.updatedAt}</small></div><MoreHorizontal size={18}/></div></button>)}<button className="new-project-card" onClick={createProject}><Plus size={24}/><b>Crea un progetto</b></button></div> : <div className="empty-state"><div className="empty-icon"><Aperture size={30}/></div><h2>In arrivo nel tuo studio</h2><p>Questa sezione sarà collegata alla libreria cloud e al catalogo dinamico dei modelli.</p><button className="outline-btn" onClick={() => setActiveNav("Crea")}>Torna a creare</button></div>}</div>}

      <footer className="footer"><span>© 2026 Pace Studio AI <i>•</i> Made for creators</span><span>Versione 0.1 · Foundation</span></footer>
    </main>
    {notice && <div className="toast"><span className="toast-dot"/>{notice}<button onClick={() => setNotice("")} aria-label="Chiudi"><X size={14}/></button></div>}
  </div>;
}