import { CodeSnippet } from '../types';

export const MODULAR_SNIPPETS: CodeSnippet[] = [
  // =========================================================================
  // 1. LAYOUT GRID & CONTENITORI BASE
  // =========================================================================
  {
    id: 'grid-4-col-standard',
    title: '🏗️ Griglia 4 Colonne Auto-Fit (Standard Bento)',
    description: 'Contenitore griglia a 4 colonne con auto-rows 160px e gap 20px',
    category: '1. Layout Grid',
    type: 'html',
    code: `<!-- GRIGLIA BENTO 4 COLONNE -->
<div class="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[160px] gap-5">
    
    <!-- Inserisci qui le tue card colorate e sagomate! -->
    
  </div>
</div>`
  },
  {
    id: 'grid-3-col-compact',
    title: '🏗️ Griglia 3 Colonne Bilanciata (Auto-Rows 180px)',
    description: 'Layout griglia a 3 colonne perfetta per portfolio e dashboard',
    category: '1. Layout Grid',
    type: 'html',
    code: `<!-- GRIGLIA BENTO 3 COLONNE -->
<div class="max-w-5xl mx-auto p-4 sm:p-6">
  <div class="grid grid-cols-1 md:grid-cols-3 auto-rows-[180px] gap-4 sm:gap-6">
    
    <!-- Inserisci qui le tue card! -->
    
  </div>
</div>`
  },
  {
    id: 'grid-split-sidebar',
    title: '🏗️ Layout Split: Sidebar Profilo + Griglia Bento',
    description: 'Struttura con colonna laterale fissa e griglia bento affiancata',
    category: '1. Layout Grid',
    type: 'html',
    code: `<!-- LAYOUT SPLIT: SIDEBAR + GRIGLIA -->
<div class="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
  <!-- Colonna Sinistra / Profilo -->
  <aside class="space-y-4">
    <!-- Inserisci card bio / contatti qui -->
  </aside>

  <!-- Griglia Destra -->
  <main class="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-[160px]">
    <!-- Inserisci card bento qui -->
  </main>
</div>`
  },
  {
    id: 'canvas-blank-starter',
    title: '📄 Canvas Starter Vuoto con Header & Footer',
    description: 'Template di base pulito con container centrato e spaziatura equilibrata',
    category: '1. Layout Grid',
    type: 'html',
    code: `<div class="min-h-screen text-slate-900 font-sans p-4 sm:p-8 flex flex-col items-center">
  <div class="w-full max-w-6xl space-y-8">
    
    <!-- 1. Header -->

    <!-- 2. Griglia Bento & Card -->

    <!-- 3. Footer Colorato -->

  </div>
</div>`
  },

  // =========================================================================
  // 2. HEADER & MENU DI NAVIGAZIONE
  // =========================================================================
  {
    id: 'header-washi-tape-retro',
    title: '🧭 Header con Nastro Washi Tape Inclinato & Badge',
    description: 'Header originale con nastro adesivo inclinato, badge di stato e logo vivace',
    category: '2. Header & Menu',
    type: 'html',
    code: `<!-- HEADER CON NASTRO WASHI TAPE & BADGE -->
<header class="w-full max-w-5xl mx-auto mb-8 relative">
  <!-- Nastro Washi Tape in alto a sinistra -->
  <div class="absolute -top-3 left-8 z-20 bg-amber-300/90 text-amber-950 text-[10px] font-mono font-black px-4 py-0.5 -rotate-2 shadow-sm uppercase tracking-widest border-t border-b border-amber-400/80">
    ★ CREATIVE STUDIO 2026
  </div>

  <div class="bg-white border-2 border-slate-900 rounded-3xl p-4 sm:px-6 sm:py-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between">
    <div class="flex items-center gap-3">
      <span class="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-black text-base flex items-center justify-center shadow-md">
        ⚡
      </span>
      <div>
        <h1 class="font-black text-slate-900 text-base leading-tight">Alex Rossi · <span class="text-indigo-600">Studio</span></h1>
        <p class="text-xs text-slate-500 font-medium">Design System & Full-Stack Creative</p>
      </div>
    </div>

    <!-- Nav Links & CTA -->
    <div class="flex items-center gap-3">
      <nav class="hidden md:flex items-center gap-5 text-xs font-black text-slate-700">
        <a href="#" class="hover:text-indigo-600 transition-colors">Opere</a>
        <a href="#" class="hover:text-indigo-600 transition-colors">Stack</a>
        <a href="#" class="hover:text-indigo-600 transition-colors">Diario</a>
      </nav>
      <button class="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-transform hover:scale-105">
        Contattami ✉️
      </button>
    </div>
  </div>
</header>`
  },
  {
    id: 'header-floating-pill-dark',
    title: '🧭 Header Pillola Fluttuante Dark Glass',
    description: 'Barra di navigazione arrotondata fluttuante con logo, link e pulsante d’azione',
    category: '2. Header & Menu',
    type: 'html',
    code: `<!-- HEADER PILLOLA FLUTTUANTE DARK -->
<header class="w-full max-w-4xl mx-auto mb-8 sticky top-4 z-40">
  <div class="bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-full px-5 py-3 shadow-2xl flex items-center justify-between">
    <div class="flex items-center gap-2.5">
      <span class="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black text-xs">
        ⚡
      </span>
      <span class="font-black text-sm text-white tracking-tight">STUDIO<span class="text-cyan-400">.DEV</span></span>
    </div>

    <nav class="hidden md:flex items-center gap-6 text-xs font-bold text-slate-300">
      <a href="#" class="text-white hover:text-cyan-400 transition-colors">Progetti</a>
      <a href="#" class="hover:text-cyan-400 transition-colors">Stack</a>
      <a href="#" class="hover:text-cyan-400 transition-colors">Contatti</a>
    </nav>

    <button class="px-4 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-full text-xs font-black transition-all shadow-md">
      Disponibile ↗
    </button>
  </div>
</header>`
  },
  {
    id: 'menu-dock-floating',
    title: '🧭 Dock Bar Fluttuante Stile macOS',
    description: 'Barra icone fluttuante in basso con animazioni hover e tooltip',
    category: '2. Header & Menu',
    type: 'html',
    code: `<!-- DOCK BAR FLUTTUANTE IN BASSO -->
<div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
  <div class="bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-full px-4 py-2.5 shadow-2xl flex items-center gap-3 text-white">
    <button class="p-2.5 rounded-full bg-slate-800 hover:bg-cyan-400 hover:text-slate-950 transition-all hover:scale-110" title="Home">
      🏠
    </button>
    <button class="p-2.5 rounded-full bg-slate-800 hover:bg-cyan-400 hover:text-slate-950 transition-all hover:scale-110" title="Progetti">
      💼
    </button>
    <button class="p-2.5 rounded-full bg-slate-800 hover:bg-cyan-400 hover:text-slate-950 transition-all hover:scale-110" title="Stack">
      ⚡
    </button>
    <div class="w-px h-6 bg-slate-700"></div>
    <button class="p-2.5 rounded-full bg-slate-800 hover:bg-cyan-400 hover:text-slate-950 transition-all hover:scale-110" title="GitHub">
      🐙
    </button>
    <button class="p-2.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 transition-all hover:scale-110 font-bold text-xs px-3">
      Scrivimi
    </button>
  </div>
</div>`
  },

  // =========================================================================
  // 3. HERO SECTIONS & INTRO
  // =========================================================================
  {
    id: 'hero-washi-tape-cobalt',
    title: '🌟 Hero Cobalto con Nastro Washi & Angoli Asimmetrici (2x2)',
    description: 'Hero vibrante blu cobalto con nastro adesivo giallo ocra, angoli sagomati e badge stamp',
    category: '3. Hero Sections',
    type: 'html',
    code: `<!-- HERO COBALTO CON WASHI TAPE & ANGOLI ASIMMETRICI -->
<div class="relative col-span-1 sm:col-span-2 row-span-2 p-6 sm:p-8 bg-blue-600 text-white rounded-[2.5rem] rounded-tr-lg border-3 border-slate-950 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between overflow-hidden">
  
  <!-- Nastro Washi Tape Inclinato -->
  <div class="absolute -top-3 right-8 bg-amber-300 text-amber-950 text-[10px] font-mono font-black px-4 py-1 rotate-3 shadow-md uppercase tracking-wider border-t border-b border-amber-400">
    ★ CREATIVE DIRECTION
  </div>

  <div class="flex items-center justify-between">
    <span class="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-mono font-black rounded-full border border-white/30">
      01 // PITCH
    </span>
    <span class="w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-white/30 animate-pulse"></span>
  </div>

  <div class="my-4 space-y-2">
    <h2 class="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
      Creo prodotti digitali che uniscono estetica e codice pulito.
    </h2>
    <p class="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed max-w-md">
      Design asimmetrico, griglie bento personalizzate e interfacce interattive per brand che si distinguono.
    </p>
  </div>

  <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-blue-500/60">
    <span class="px-3 py-1 bg-blue-700/80 text-white text-xs font-mono font-bold rounded-xl border border-blue-400/40">React 19</span>
    <span class="px-3 py-1 bg-blue-700/80 text-white text-xs font-mono font-bold rounded-xl border border-blue-400/40">Tailwind</span>
    <span class="px-3 py-1 bg-blue-700/80 text-white text-xs font-mono font-bold rounded-xl border border-blue-400/40">TypeScript</span>
  </div>
</div>`
  },
  {
    id: 'hero-terracotta-editorial',
    title: '🌟 Hero Terracotta & Serif Editoriale (2x2)',
    description: 'Sezione calda in terracotta con contrasto solido, tipografia distintiva e badge fustellato',
    category: '3. Hero Sections',
    type: 'html',
    code: `<!-- HERO TERRACOTTA & SERIF EDITORIALE -->
<div class="col-span-1 sm:col-span-2 row-span-2 p-6 sm:p-8 bg-[#c2410c] text-white rounded-3xl border-3 border-slate-950 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
  <div class="flex items-center justify-between">
    <span class="px-3 py-1 bg-amber-300 text-slate-950 text-xs font-mono font-black uppercase rounded-lg border border-slate-950">
      PORTFOLIO & STUDIO
    </span>
    <span class="text-xs font-mono text-amber-200 font-bold">MILANO, IT</span>
  </div>

  <div class="my-4">
    <h2 class="text-2xl sm:text-4xl font-black tracking-tight leading-tight font-serif">
      “L'eccellenza nasce dalla cura ossessiva dei dettagli.”
    </h2>
    <p class="text-xs sm:text-sm text-orange-100 mt-2 font-sans font-medium">
      Sviluppo di piattaforme web e architetture scalabili con identità visiva marcata.
    </p>
  </div>

  <div class="flex items-center gap-3">
    <button class="px-5 py-2.5 bg-white hover:bg-orange-50 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition-transform hover:scale-105">
      Guarda i Lavori ➔
    </button>
  </div>
</div>`
  },
  {
    id: 'hero-dark-tech-studio',
    title: '🌟 Hero Dark Graphite & Neon Mesh (2x2)',
    description: 'Hero scuro elegante in grafite con bordi ciano neon e statistiche rapide',
    category: '3. Hero Sections',
    type: 'html',
    code: `<!-- HERO DARK GRAPHITE & NEON -->
<div class="col-span-1 sm:col-span-2 row-span-2 p-6 sm:p-8 bg-slate-900 text-white rounded-3xl border-2 border-cyan-500/40 shadow-2xl flex flex-col justify-between group">
  <div class="flex items-center justify-between">
    <span class="px-3 py-1 bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 text-[11px] font-mono font-bold uppercase rounded-full">
      ★ ARCHITECTURE & DESIGN
    </span>
    <span class="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold rounded-md">
      ONLINE
    </span>
  </div>

  <div class="my-3">
    <h2 class="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
      Sistemi frontend reattivi & architetture distribuite.
    </h2>
    <p class="text-xs sm:text-sm text-slate-400 font-medium mt-2 leading-relaxed">
      Combino layout bento modulari, performance estreme e micro-interazioni per esperienze utente fluide.
    </p>
  </div>

  <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
    <span class="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-mono rounded-xl border border-slate-700">TypeScript</span>
    <span class="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-mono rounded-xl border border-slate-700">React 19</span>
    <span class="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-mono rounded-xl border border-slate-700">Tailwind</span>
  </div>
</div>`
  },

  // =========================================================================
  // 4. FRAME & MOCKUP DISPOSITIVI (TUTTE LE DIMENSIONI)
  // =========================================================================
  {
    id: 'frame-polaroid-washi-11',
    title: '🖼️ Frame Polaroid 1:1 con Nastro Adesivo & Foto Raw',
    description: 'Cornice fotografica quadrata con nastro washi tape inclinato e didascalia polaroid',
    category: '4. Frame & Mockup Dispositivi',
    type: 'html',
    code: `<!-- FRAME POLAROID 1:1 CON WASHI TAPE -->
<div class="relative col-span-1 row-span-2 p-3.5 bg-white border-2 border-slate-900 rounded-3xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between rotate-1 hover:rotate-0 transition-transform">
  <!-- Washi tape in alto centrato -->
  <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-300/90 text-amber-950 text-[9px] font-mono font-black px-4 py-0.5 -rotate-2 shadow-xs border-t border-b border-amber-400">
    RAW SHOT · 2026
  </div>

  <!-- Foto Quadrata -->
  <div class="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-300 group mt-1">
    <img 
      src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80" 
      alt="Workstation" 
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <span class="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-950/80 text-[9px] font-mono text-white rounded-md">
      35mm · f/1.8
    </span>
  </div>

  <!-- Didascalia Polaroid -->
  <div class="pt-3 pb-1 text-center font-mono">
    <div class="text-xs font-black text-slate-900">Milano Workstation</div>
    <div class="text-[10px] text-slate-500">Design Studio HQ</div>
  </div>
</div>`
  },
  {
    id: 'frame-browser-desktop',
    title: '💻 Frame Browser Desktop (Safari/Chrome 16:9)',
    description: 'Finestra browser con pulsanti semaforo colorati, barra URL e viewport screenshot',
    category: '4. Frame & Mockup Dispositivi',
    type: 'html',
    code: `<!-- FRAME BROWSER DESKTOP 16:9 -->
<div class="col-span-1 sm:col-span-2 row-span-2 bg-slate-900 border-2 border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
  <!-- Barra Superiore Browser -->
  <div class="bg-slate-950 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between">
    <div class="flex items-center gap-1.5">
      <span class="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
      <span class="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
      <span class="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
    </div>
    <div class="bg-slate-900 border border-slate-800 rounded-lg px-4 py-1 text-[11px] font-mono text-slate-400 flex items-center gap-2 max-w-xs w-full mx-4">
      <span class="text-emerald-400">🔒</span>
      <span class="text-slate-300 truncate">https://app.tuodominio.com/live</span>
    </div>
    <div class="text-slate-500 text-xs">⚡</div>
  </div>

  <!-- Viewport Applicazione -->
  <div class="flex-1 bg-slate-900/70 p-5 flex flex-col justify-between">
    <div>
      <span class="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">LIVE DASHBOARD DEMO</span>
      <h4 class="text-base font-black text-white mt-1">Anteprima Applicazione Cloud</h4>
      <p class="text-xs text-slate-400 mt-1">Interfaccia responsive ad alte prestazioni con sincronizzazione WebSocket.</p>
    </div>
    
    <div class="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex items-center justify-between">
      <span class="text-xs font-mono text-slate-300">Res: 1920x1080 (HD)</span>
      <button class="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-colors">
        Apri Live Demo ↗
      </button>
    </div>
  </div>
</div>`
  },
  {
    id: 'frame-smartphone-mobile',
    title: '📱 Frame Smartphone Mobile Verticale (9:16)',
    description: 'Mockup telefono con Dynamic Island, notch, orario 09:41 e home indicator',
    category: '4. Frame & Mockup Dispositivi',
    type: 'html',
    code: `<!-- FRAME SMARTPHONE MOBILE 9:16 -->
<div class="col-span-1 row-span-2 bg-slate-950 border-4 border-slate-800 rounded-[2.5rem] shadow-2xl p-3 flex flex-col justify-between relative overflow-hidden">
  <!-- Dynamic Island -->
  <div class="w-20 h-4 bg-slate-900 rounded-full mx-auto mb-2 flex items-center justify-center">
    <span class="w-2 h-2 rounded-full bg-slate-950 inline-block mr-1"></span>
  </div>

  <!-- Schermo Smartphone -->
  <div class="flex-1 bg-gradient-to-b from-indigo-950/80 via-slate-900 to-slate-950 rounded-2xl p-3.5 flex flex-col justify-between border border-slate-800 text-center">
    <div class="text-[10px] font-mono text-slate-400">09:41 · 5G 🔋</div>
    
    <div class="my-auto space-y-1.5 py-3">
      <div class="w-12 h-12 rounded-2xl bg-cyan-400 text-slate-950 flex items-center justify-center text-xl font-black mx-auto shadow-lg shadow-cyan-500/20">
        ⚡
      </div>
      <h5 class="text-xs font-black text-white">Mobile Native App</h5>
      <p class="text-[10px] text-slate-400">UI ottimizzata per touch e gesti a 120Hz</p>
    </div>

    <button class="w-full py-1.5 bg-cyan-400 text-slate-950 font-black rounded-xl text-[11px]">
      Installa App
    </button>
  </div>

  <!-- Home Indicator -->
  <div class="w-24 h-1 bg-slate-700 rounded-full mx-auto mt-2"></div>
</div>`
  },
  {
    id: 'frame-tablet-ipad',
    title: '📟 Frame Tablet / iPad (4:3)',
    description: 'Cornice tablet con fotocamera frontale e split view touch',
    category: '4. Frame & Mockup Dispositivi',
    type: 'html',
    code: `<!-- FRAME TABLET / IPAD 4:3 -->
<div class="col-span-1 sm:col-span-2 row-span-2 bg-slate-950 border-4 border-slate-800 rounded-[2rem] shadow-2xl p-3 flex flex-col justify-between">
  <div class="flex justify-center pb-1">
    <span class="w-2 h-2 rounded-full bg-slate-800 inline-block"></span>
  </div>

  <div class="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
    <div class="flex items-center justify-between border-b border-slate-800 pb-2">
      <span class="text-xs font-bold text-white">Tablet Canvas Mode</span>
      <span class="text-[10px] font-mono text-cyan-400">iPad Pro 11"</span>
    </div>

    <div class="my-4 grid grid-cols-2 gap-3">
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 text-left">
        <div class="text-xs font-bold text-white">Layout Touch</div>
        <div class="text-[10px] text-slate-400 mt-1">Interfacce ottimizzate per tocco e stylus.</div>
      </div>
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 text-left">
        <div class="text-xs font-bold text-white">Split View</div>
        <div class="text-[10px] text-slate-400 mt-1">Multitasking a finestre affiancate.</div>
      </div>
    </div>

    <div class="text-right">
      <span class="text-[10px] font-mono text-slate-500">Touch Gestures Ready</span>
    </div>
  </div>
</div>`
  },
  {
    id: 'frame-code-ide-vscode',
    title: '⚡ Frame Editor IDE / VS Code con Schede Colorate',
    description: 'Cornice software IDE con schede file, numeri di riga e codice evidenziato',
    category: '4. Frame & Mockup Dispositivi',
    type: 'html',
    code: `<!-- FRAME IDE / VS CODE CON SCHEDE -->
<div class="col-span-1 sm:col-span-2 row-span-2 bg-slate-950 border-2 border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col font-mono">
  <div class="bg-slate-900 border-b border-slate-800 flex items-center gap-1 px-3 pt-2">
    <div class="flex gap-1.5 mr-3">
      <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
    </div>
    <div class="bg-slate-950 text-cyan-400 text-xs px-3 py-1.5 rounded-t-lg border-t border-x border-slate-800 font-bold flex items-center gap-1.5">
      <span>⚛️</span> App.tsx
    </div>
    <div class="text-slate-500 hover:text-slate-300 text-xs px-3 py-1.5 rounded-t-lg transition-colors flex items-center gap-1.5">
      <span>🎨</span> bento.css
    </div>
  </div>

  <div class="flex-1 p-4 bg-slate-950 text-xs flex gap-3 overflow-x-auto">
    <div class="text-slate-600 select-none text-right pr-2 border-r border-slate-800 space-y-1">
      <div>1</div>
      <div>2</div>
      <div>3</div>
      <div>4</div>
    </div>
    <div class="space-y-1 text-slate-300">
      <div><span class="text-purple-400">export const</span> <span class="text-cyan-400">BentoEngine</span> = {</div>
      <div class="pl-4">version: <span class="text-emerald-400">'2026.4'</span>,</div>
      <div class="pl-4">dynamicCards: <span class="text-amber-400">true</span>,</div>
      <div>};</div>
    </div>
  </div>

  <div class="bg-indigo-950 px-3 py-1 text-[10px] text-indigo-300 flex items-center justify-between border-t border-indigo-800">
    <span>TypeScript React · UTF-8</span>
    <span>Ln 4, Col 1</span>
  </div>
</div>`
  },

  // =========================================================================
  // 5. CARD GENERICHE (FORME, COLORI & SAGOME DIVERSIFICATE)
  // =========================================================================
  {
    id: 'card-postit-yellow-pin',
    title: '📌 Card Post-It Giallo Ocra con Spilla & Nastro Inclinato (1x1)',
    description: 'Post-it giallo con angolo piegato, spilla 📌 e nastro washi tape per appunti veloci',
    category: '5. Card Generiche',
    type: 'html',
    code: `<!-- CARD POST-IT GIALLO CON SPILLA 📌 -->
<div class="relative col-span-1 row-span-1 p-5 bg-[#fef08a] text-slate-900 border-2 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-[-1.5deg] hover:rotate-0 transition-transform flex flex-col justify-between">
  <!-- Spilla 📌 in alto al centro -->
  <div class="absolute -top-3 left-1/2 -translate-x-1/2 text-lg select-none">
    📌
  </div>

  <div class="flex items-center justify-between pt-1">
    <span class="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-300/80 px-2 py-0.5 rounded">
      MEMO / FOCUS
    </span>
    <span class="text-xs font-mono font-bold text-amber-900">#01</span>
  </div>

  <div class="my-1">
    <p class="text-xs sm:text-sm font-black text-slate-900 font-sans leading-snug">
      “La semplicità è la massima sofisticazione.”
    </p>
  </div>

  <div class="text-[10px] font-mono text-amber-900 font-bold flex justify-between border-t border-amber-300 pt-1">
    <span>Priorità: Alta</span>
    <span>✓ Oggi</span>
  </div>
</div>`
  },
  {
    id: 'card-emerald-forest-stats',
    title: '🌿 Card Smeraldo Forest con Statistica & Ticker (1x1)',
    description: 'Card verde smeraldo intenso con angoli arrotondati e metrica positiva +28%',
    category: '5. Card Generiche',
    type: 'html',
    code: `<!-- CARD SMERALDO FOREST STATISTICA -->
<div class="col-span-1 row-span-1 p-5 bg-[#065f46] text-white border-2 border-slate-900 rounded-[2rem] shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
  <div class="flex items-center justify-between">
    <span class="text-[10px] font-mono font-black uppercase text-emerald-200 bg-emerald-800/80 px-2 py-0.5 rounded-full">
      SPEED SCORE
    </span>
    <span class="text-xs font-bold text-emerald-300 bg-emerald-900 px-2 py-0.5 rounded-md">
      +28% ↗
    </span>
  </div>

  <div class="my-1">
    <div class="text-3xl font-black tracking-tight text-white">99.9%</div>
    <p class="text-[11px] text-emerald-100 font-medium mt-0.5">Uptime & Performance Globale</p>
  </div>

  <div class="w-full bg-emerald-800 rounded-full h-1.5 overflow-hidden">
    <div class="bg-emerald-300 h-full w-[94%] rounded-full"></div>
  </div>
</div>`
  },
  {
    id: 'card-neobrutal-amber-3d',
    title: '📐 Card Neobrutalist Ambra con Bordo 3px & Ombra 3D Solida (2x1)',
    description: 'Card orizzontale ambra acceso con ombra nera solida 3D e bottone massiccio',
    category: '5. Card Generiche',
    type: 'html',
    code: `<!-- CARD NEOBRUTALIST AMBRA 3D -->
<div class="col-span-1 sm:col-span-2 row-span-1 p-5 bg-amber-400 text-slate-950 border-3 border-slate-950 rounded-2xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-between gap-4">
  <div>
    <span class="text-[10px] font-black uppercase tracking-widest bg-slate-950 text-amber-400 px-2 py-0.5 rounded">
      HIGH-IMPACT
    </span>
    <h3 class="text-base font-black text-slate-950 mt-1">Design Solido & Audace</h3>
    <p class="text-xs font-bold text-slate-900">Bordi netti, contrasto elevato e personalità decisa.</p>
  </div>
  <button class="px-4 py-2 bg-slate-950 hover:bg-slate-900 text-white font-black text-xs rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] whitespace-nowrap">
    Scopri ➔
  </button>
</div>`
  },
  {
    id: 'card-cobalt-asymmetric-stamp',
    title: '📐 Card Cobalto con Angoli Asimmetrici & Stamp (1x1)',
    description: 'Card blu elettrico con due angoli arrotondati a 2.5rem e due a 0.5rem, stile timbro',
    category: '5. Card Generiche',
    type: 'html',
    code: `<!-- CARD COBALTO ANGOLI ASIMMETRICI -->
<div class="col-span-1 row-span-1 p-5 bg-blue-600 text-white border-2 border-slate-950 rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-lg rounded-bl-lg shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
  <div class="flex items-center justify-between">
    <span class="text-[10px] font-mono font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
      ★ STAMP #84
    </span>
    <span class="text-xs font-bold text-blue-200">2026</span>
  </div>

  <div>
    <h4 class="text-sm font-black text-white">Moduli Dinamici</h4>
    <p class="text-[11px] text-blue-100 mt-0.5">Forme e geometrie che rompono la monotonia.</p>
  </div>

  <div class="text-[10px] font-mono text-blue-200 flex justify-between border-t border-blue-500 pt-1">
    <span>Crafted with pure Tailwind</span>
  </div>
</div>`
  },
  {
    id: 'card-spotify-audio-playing',
    title: '📐 Card Spotify Audio Live con Waveform Equalizzatore (2x1)',
    description: 'Card 2x1 per mostrare la traccia in riproduzione con barre audio animate e copertina',
    category: '5. Card Generiche',
    type: 'html',
    code: `<!-- CARD SPOTIFY AUDIO NOW PLAYING -->
<div class="col-span-1 sm:col-span-2 row-span-1 p-5 bg-gradient-to-r from-slate-900 via-slate-950 to-emerald-950 border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between gap-4">
  <div class="flex items-center gap-3.5">
    <div class="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center text-xl font-black shadow-lg shadow-emerald-500/20 shrink-0">
      🎵
    </div>
    <div>
      <div class="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        NOW PLAYING ON SPOTIFY
      </div>
      <div class="text-xs font-black text-white">Midnight Cyber Synthwave</div>
      <div class="text-[10px] text-slate-400 font-mono">Synth Studio · 03:24</div>
    </div>
  </div>

  <!-- Barre Equalizzatore Audio -->
  <div class="flex items-center gap-1 shrink-0">
    <span class="w-1 h-3 bg-emerald-400 rounded-full animate-bounce"></span>
    <span class="w-1 h-6 bg-emerald-500 rounded-full animate-pulse"></span>
    <span class="w-1 h-8 bg-emerald-400 rounded-full animate-bounce"></span>
    <span class="w-1 h-4 bg-emerald-500 rounded-full animate-pulse"></span>
  </div>
</div>`
  },
  {
    id: 'card-git-commit-heatmap',
    title: '📐 Card GitHub Commit Heatmap con Streak (2x1)',
    description: 'Card con quadratini di commit verdi in stile GitHub per sviluppatori',
    category: '5. Card Generiche',
    type: 'html',
    code: `<!-- CARD GITHUB COMMIT HEATMAP -->
<div class="col-span-1 sm:col-span-2 row-span-1 p-5 bg-slate-950 text-white border-2 border-slate-800 rounded-3xl shadow-xl flex flex-col justify-between font-mono">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <span class="text-slate-400">🐙</span>
      <span class="text-xs font-bold text-white">GitHub Activity</span>
    </div>
    <span class="text-[10px] text-emerald-400 font-bold">1,420 commits / anno</span>
  </div>

  <div class="flex items-center gap-1 my-1 overflow-x-auto py-1">
    <div class="grid grid-rows-3 grid-flow-col gap-1">
      <span class="w-3 h-3 rounded-xs bg-slate-800"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-900"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-500"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-700"></span>
      <span class="w-3 h-3 rounded-xs bg-slate-800"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-400"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-500"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-400"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-300"></span>
      <span class="w-3 h-3 rounded-xs bg-slate-800"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-600"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-500"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-400"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-300"></span>
      <span class="w-3 h-3 rounded-xs bg-emerald-400"></span>
    </div>
  </div>

  <div class="text-[10px] text-slate-400 flex justify-between">
    <span>Streak: 48 giorni</span>
    <span class="text-cyan-400">github.com/tuonome</span>
  </div>
</div>`
  },
  {
    id: 'card-blueprint-cad-note',
    title: '📐 Card Blueprint CAD Tecnico con Coordinate (1x1)',
    description: 'Card tecnica stile blueprint con linee geometriche e coordinate ingegneristiche',
    category: '5. Card Generiche',
    type: 'html',
    code: `<!-- CARD BLUEPRINT CAD TECNICO -->
<div class="col-span-1 row-span-1 p-5 bg-[#0a192f] text-cyan-200 border-2 border-cyan-500/40 rounded-3xl shadow-xl flex flex-col justify-between font-mono">
  <div class="flex items-center justify-between text-[10px]">
    <span class="text-cyan-400 font-bold">SEC-04 // SPEC</span>
    <span class="text-cyan-500">45°27'N 9°11'E</span>
  </div>

  <div class="my-1">
    <div class="text-xs font-bold text-white uppercase tracking-wider">Modular Protocol</div>
    <p class="text-[11px] text-cyan-300/80 mt-0.5">High fault-tolerance & zero exceptions.</p>
  </div>

  <div class="text-[10px] text-cyan-500 flex justify-between border-t border-cyan-900 pt-1">
    <span>BUILD #891</span>
    <span class="text-emerald-400">PASSED ✓</span>
  </div>
</div>`
  },

  // =========================================================================
  // 6. FOTO & VIDEO CONTAINER (FOTOGRAFIE, POLAROID, GALLERIE, REEL & VIDEO)
  // =========================================================================
  {
    id: 'photo-square-badge-1x1',
    title: '📸 Foto Quadrata 1:1 con Didascalia, Badge & Zoom Hover',
    description: 'Card foto 1x1 con overlay gradient, badge di categoria in alto e didascalia con effetto zoom all\'hover',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- FOTO QUADRATA 1:1 CON BADGE & ZOOM -->
<div class="relative col-span-1 row-span-1 rounded-3xl overflow-hidden border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] group flex flex-col justify-between p-4 bg-slate-900">
  <img 
    src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80" 
    alt="Scatto Fotografico" 
    class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
  />
  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>

  <!-- Badge in alto -->
  <div class="relative z-10 flex items-center justify-between">
    <span class="text-[10px] font-mono font-bold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
      ★ ARCHITETTURA
    </span>
    <span class="text-[10px] font-mono text-white/80 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md">
      1:1 RAW
    </span>
  </div>

  <!-- Didascalia in basso -->
  <div class="relative z-10">
    <h4 class="text-xs sm:text-sm font-black text-white leading-snug">Geometrie Urbane Milano</h4>
    <p class="text-[10px] text-slate-300 font-mono mt-0.5">35mm · ISO 100 · f/2.8</p>
  </div>
</div>`
  },
  {
    id: 'photo-landscape-panoramic-2x1',
    title: '📸 Foto Orizzontale Panoramica (2x1) Landscape con Overlay & Credits',
    description: 'Card 2x1 panoramica orizzontale ideale per copertine, viaggi o portfolio fotografici',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- FOTO ORIZZONTALE PANORAMICA 2x1 -->
<div class="relative col-span-1 sm:col-span-2 row-span-1 rounded-3xl overflow-hidden border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] group flex flex-col justify-between p-5 bg-slate-950">
  <img 
    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80" 
    alt="Landscape Panorama" 
    class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
  />
  <div class="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent"></div>

  <div class="relative z-10 flex items-center justify-between">
    <div class="flex items-center gap-2">
      <span class="text-xs">📍</span>
      <span class="text-[10px] font-mono font-bold text-white bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full uppercase tracking-wider">
        Costiera Amalfitana
      </span>
    </div>
    <span class="text-[10px] font-mono text-cyan-300 bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-cyan-500/30">
      GOLDEN HOUR
    </span>
  </div>

  <div class="relative z-10 max-w-sm">
    <span class="text-[10px] font-mono text-amber-300 font-bold uppercase">REPORTAGE #09</span>
    <h3 class="text-sm sm:text-base font-black text-white leading-tight">Luci e Orizzonti Mediterranei</h3>
    <p class="text-[11px] text-slate-200 mt-1 line-clamp-1">Esplorazione visiva tra rocce a strapiombo e sfumature turchesi.</p>
  </div>
</div>`
  },
  {
    id: 'photo-portrait-washitape-1x2',
    title: '📸 Foto Verticale Ritratto (1x2) con Nastro Washi Tape',
    description: 'Card foto verticale 1x2 per scatti a figura intera, ritratti o lookbook con nastro adesivo in cima',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- FOTO VERTICALE RITRATTO 1x2 CON WASHI TAPE -->
<div class="relative col-span-1 row-span-2 rounded-3xl overflow-hidden border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] group flex flex-col justify-between p-4 bg-slate-900">
  <img 
    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
    alt="Ritratto Studio" 
    class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
  />
  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-black/30"></div>

  <!-- Nastro Adesivo Washi Tape in cima -->
  <div class="relative z-10 -mt-2 -mx-2 flex justify-center">
    <div class="bg-amber-300 text-slate-950 font-mono text-[9px] font-black px-4 py-0.5 rotate-1 border border-dashed border-amber-600 shadow-sm uppercase tracking-widest">
      PORTRAIT // 2026
    </div>
  </div>

  <!-- Dettagli in basso -->
  <div class="relative z-10 bg-slate-950/85 backdrop-blur-md p-3 rounded-2xl border border-white/10">
    <div class="flex items-center justify-between text-[10px] font-mono text-rose-400 font-bold mb-1">
      <span>EDITORIAL</span>
      <span>★ 85mm f/1.4</span>
    </div>
    <h4 class="text-xs font-black text-white">Elena Rossi</h4>
    <p class="text-[10px] text-slate-300 mt-0.5">Creative Director & Stylist</p>
  </div>
</div>`
  },
  {
    id: 'photo-gallery-mosaic-2x2',
    title: '📸 Mini Galleria Fotografica 4 Scatti (2x2 Mosaico)',
    description: 'Card 2x2 contenente una griglia con 4 foto ad alta risoluzione e contatore scatti totali',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- MINI GALLERIA FOTOGRAFICA 2x2 MOSAICO -->
<div class="col-span-1 sm:col-span-2 row-span-2 p-5 bg-white border-2 border-slate-900 rounded-3xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
  <!-- Header Galleria -->
  <div class="flex items-center justify-between mb-3">
    <div class="flex items-center gap-2">
      <span class="text-sm">🖼️</span>
      <h3 class="text-xs sm:text-sm font-black text-slate-900">Portfolio Scatti Recenti</h3>
    </div>
    <span class="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full border border-slate-200">
      4 FOTO SELEZIONATE
    </span>
  </div>

  <!-- Griglia 2x2 di immagini -->
  <div class="grid grid-cols-2 gap-2.5 flex-1 my-1">
    <div class="relative rounded-2xl overflow-hidden group border border-slate-200">
      <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" alt="Scatto 1" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      <span class="absolute bottom-1 left-1 bg-black/60 backdrop-blur-xs text-white text-[9px] font-mono px-1.5 py-0.5 rounded">01. Alpi</span>
    </div>
    <div class="relative rounded-2xl overflow-hidden group border border-slate-200">
      <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80" alt="Scatto 2" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      <span class="absolute bottom-1 left-1 bg-black/60 backdrop-blur-xs text-white text-[9px] font-mono px-1.5 py-0.5 rounded">02. Notte</span>
    </div>
    <div class="relative rounded-2xl overflow-hidden group border border-slate-200">
      <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80" alt="Scatto 3" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      <span class="absolute bottom-1 left-1 bg-black/60 backdrop-blur-xs text-white text-[9px] font-mono px-1.5 py-0.5 rounded">03. Nebbia</span>
    </div>
    <div class="relative rounded-2xl overflow-hidden group border border-slate-200">
      <img src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=400&q=80" alt="Scatto 4" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      <span class="absolute bottom-1 left-1 bg-black/60 backdrop-blur-xs text-white text-[9px] font-mono px-1.5 py-0.5 rounded">04. Foresta</span>
    </div>
  </div>

  <!-- Footer con link -->
  <div class="flex items-center justify-between text-[11px] font-bold text-slate-500 pt-2 border-t border-slate-100">
    <span>Canon EOS R5 · RAW</span>
    <span class="text-indigo-600 hover:text-indigo-800 cursor-pointer">Apri Gallery Completa (24) →</span>
  </div>
</div>`
  },
  {
    id: 'photo-polaroid-vintage-frame',
    title: '📸 Polaroid Vintage Fotografica con Spilla & Scritta a Mano (1x1)',
    description: 'Scatto in stile Polaroid vintage con spilla metallica rossa in cima, bordo bianco e didascalia corsiva',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- POLAROID VINTAGE CON BORDO BIANCO E SPILLA -->
<div class="col-span-1 row-span-1 p-3.5 bg-white border-2 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between -rotate-1 hover:rotate-0 transition-transform duration-300">
  <div class="flex justify-between items-center mb-1.5">
    <span class="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">POLAROID #600</span>
    <span class="text-sm">📍</span>
  </div>

  <!-- Riquadro Immagine Polaroid -->
  <div class="relative aspect-square w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100 group">
    <img 
      src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=500&q=80" 
      alt="Scatto Polaroid" 
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
    />
  </div>

  <!-- Scritta a mano in basso -->
  <div class="pt-2 text-center">
    <p class="font-serif italic font-bold text-slate-800 text-xs">Ricordi d'Estate · Luglio 2026</p>
  </div>
</div>`
  },
  {
    id: 'photo-profile-creative-avatar-1x1',
    title: '📸 Foto Profilo & Bio Creativa con Tag Disponibile (1x1)',
    description: 'Card con foto profilo circolare/squadrata, badge di stato online e link social',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- FOTO PROFILO & BIO CREATIVA -->
<div class="col-span-1 row-span-1 p-5 bg-gradient-to-br from-indigo-900 to-slate-950 text-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
  <div class="flex items-start justify-between">
    <!-- Avatar con indicatore online -->
    <div class="relative">
      <img 
        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80" 
        alt="Foto Profilo" 
        class="w-12 h-12 rounded-2xl object-cover border-2 border-indigo-400 shadow-md"
      />
      <span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full"></span>
    </div>
    
    <span class="text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
      DISPONIBILE
    </span>
  </div>

  <div class="my-1">
    <h4 class="text-sm font-black text-white">Marco De Luca</h4>
    <p class="text-[11px] text-indigo-200">UI Engineer & Motion Designer</p>
  </div>

  <div class="flex items-center gap-2 pt-1 border-t border-indigo-900/60 text-[10px] font-mono text-indigo-300">
    <span>✦ @marcodeluca</span>
    <span class="ml-auto text-white font-bold">Invia DM ↗</span>
  </div>
</div>`
  },
  {
    id: 'photo-showcase-product-card-1x1',
    title: '📸 Foto Prodotto E-Commerce / Showcase con Prezzo (1x1)',
    description: 'Card per presentare un prodotto, un oggetto di design o un merchandising con prezzo e pulsante rapido',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- FOTO PRODOTTO SHOWCASE CON PREZZO -->
<div class="col-span-1 row-span-1 p-4 bg-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between group">
  <!-- Immagine Prodotto -->
  <div class="relative w-full h-24 rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center border border-slate-200">
    <img 
      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" 
      alt="Prodotto Design" 
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
    />
    <span class="absolute top-1.5 left-1.5 bg-rose-500 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded-full">
      NUOVO
    </span>
  </div>

  <!-- Info & CTA -->
  <div class="mt-2 flex items-center justify-between">
    <div>
      <h4 class="text-xs font-black text-slate-900 truncate">Minimal Chrono Watch</h4>
      <div class="text-xs font-black text-emerald-600">€ 149,00</div>
    </div>
    <button class="w-8 h-8 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white flex items-center justify-center text-xs font-bold transition-colors">
      +
    </button>
  </div>
</div>`
  },
  {
    id: 'video-mini-bubble-1x1',
    title: '🎬 Mini Video Bubble 1x1 (Quadrato Compatto per Loop)',
    description: 'Slot video compatto 1x1 per micro-clip, reel preview o animazioni UI in loop',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- MINI VIDEO BUBBLE 1x1 (QUADRATO COMPATTO) -->
<div class="relative col-span-1 row-span-1 rounded-3xl overflow-hidden bg-slate-950 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] group flex flex-col justify-between p-4">
  <div class="absolute inset-0 bg-gradient-to-tr from-indigo-950 via-slate-900 to-cyan-950 opacity-90"></div>

  <div class="relative z-10 flex items-center justify-between">
    <span class="text-[10px] font-mono font-bold bg-cyan-400 text-slate-950 px-2 py-0.5 rounded-full flex items-center gap-1">
      <span class="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping"></span> 0:15
    </span>
    <span class="text-[10px] text-slate-400 font-mono">LOOP</span>
  </div>

  <div class="relative z-10 mx-auto my-auto">
    <button class="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center text-sm shadow-xl transition-transform group-hover:scale-110">
      ▶
    </button>
  </div>

  <div class="relative z-10 text-[11px] font-bold text-white truncate text-center">
    Micro-Interazione UI.mp4
  </div>
</div>`
  },
  {
    id: 'video-horizontal-compact-2x1',
    title: '🎬 Video Preview 2x1 Compatta Orizzontale',
    description: 'Card 2x1 con thumbnail video a sinistra e dettagli/play a destra',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- VIDEO PREVIEW 2x1 COMPATTA -->
<div class="col-span-1 sm:col-span-2 row-span-1 p-4 bg-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between gap-4 group">
  <!-- Mini Thumbnail con Play -->
  <div class="relative w-32 h-20 rounded-2xl overflow-hidden bg-slate-950 shrink-0 border border-slate-800 flex items-center justify-center">
    <img 
      src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=300&q=80" 
      alt="Video Thumbnail" 
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
    />
    <div class="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
      <span class="w-8 h-8 rounded-full bg-white text-slate-950 flex items-center justify-center text-xs shadow-md">▶</span>
    </div>
    <span class="absolute bottom-1 right-1 px-1.5 py-0.5 bg-slate-950/90 text-[9px] font-mono text-white rounded">02:40</span>
  </div>

  <!-- Info Video & CTA -->
  <div class="flex-1 min-w-0">
    <span class="text-[10px] font-mono text-indigo-600 font-bold uppercase">WALKTHROUGH DEMO</span>
    <h4 class="text-xs sm:text-sm font-black text-slate-900 truncate mt-0.5">Come strutturare layout bento in Tailwind</h4>
    <p class="text-[11px] text-slate-500 truncate">Guida pratica alla composizione asimmetrica.</p>
  </div>

  <button class="hidden sm:block px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold whitespace-nowrap transition-colors">
    Guarda ↗
  </button>
</div>`
  },
  {
    id: 'video-reel-vertical-shorts',
    title: '🎬 Reel & Shorts 9:16 Video Player Verticale',
    description: 'Mockup video verticale per Instagram Reels o TikTok con reazioni ❤️ e commenti 💬',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- REEL & SHORTS VIDEO VERTICALE 9:16 -->
<div class="relative col-span-1 row-span-2 rounded-3xl overflow-hidden bg-slate-950 border-2 border-slate-800 shadow-2xl group flex flex-col justify-between p-4 text-white">
  <img 
    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" 
    alt="Reel Preview" 
    class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
  />

  <div class="relative z-10 flex items-center justify-between">
    <span class="px-2.5 py-0.5 bg-rose-600 text-white text-[10px] font-bold rounded-full">
      REELS
    </span>
    <span class="text-xs font-mono">🔊</span>
  </div>

  <div class="relative z-10 ml-auto space-y-3 text-right">
    <div class="flex flex-col items-center">
      <button class="w-8 h-8 rounded-full bg-slate-900/80 hover:bg-rose-600 flex items-center justify-center text-sm shadow-md transition-colors">
        ❤️
      </button>
      <span class="text-[9px] font-bold mt-0.5">2.4k</span>
    </div>
    <div class="flex flex-col items-center">
      <button class="w-8 h-8 rounded-full bg-slate-900/80 hover:bg-indigo-600 flex items-center justify-center text-sm shadow-md transition-colors">
        💬
      </button>
      <span class="text-[9px] font-bold mt-0.5">184</span>
    </div>
  </div>

  <div class="relative z-10 bg-slate-950/80 backdrop-blur-md p-2.5 rounded-xl border border-slate-800">
    <div class="text-[11px] font-bold">@design.studio · Speedrun</div>
    <p class="text-[10px] text-slate-300 truncate">Nuovo template rilasciato in anteprima!</p>
  </div>
</div>`
  },
  {
    id: 'video-player-standard-169',
    title: '🎬 Player Video Panoramico 16:9 Standard Pro',
    description: 'Contenitore video responsive 16:9 con controlli player completi',
    category: '6. Foto & Video',
    type: 'html',
    code: `<!-- PLAYER VIDEO PANORAMICO 16:9 -->
<div class="col-span-1 sm:col-span-2 row-span-2 relative overflow-hidden bg-slate-950 border-2 border-slate-800 rounded-3xl shadow-2xl group flex flex-col justify-between p-5">
  <div class="absolute inset-0 bg-gradient-to-tr from-indigo-950 via-slate-900 to-cyan-950 opacity-90"></div>
  
  <div class="relative z-10 flex items-center justify-between">
    <span class="text-[10px] font-mono font-bold bg-indigo-600 text-white px-3 py-1 rounded-full flex items-center gap-1.5">
      <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> FULL HD 1080P
    </span>
    <span class="text-xs text-slate-300 font-mono">08:24</span>
  </div>

  <div class="relative z-10 mx-auto my-auto">
    <button class="w-14 h-14 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 flex items-center justify-center text-xl shadow-2xl transition-transform group-hover:scale-110">
      ▶
    </button>
  </div>

  <div class="relative z-10 space-y-2">
    <div class="text-xs font-bold text-white">Full Product Overview & Keynote</div>
    <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
      <div class="bg-cyan-400 h-full w-3/5 rounded-full"></div>
    </div>
  </div>
</div>`
  },

  // =========================================================================
  // 7. DATI, STATISTICHE & WIDGET INTERATTIVI
  // =========================================================================
  {
    id: 'stat-metric-150',
    title: '📊 Contatore Statistica con Numero Gigante & Trend',
    description: 'Card 1x1 per statistiche, commit o performance con trend positivo',
    category: '7. Dati & Interattivi',
    type: 'html',
    code: `<!-- CONTATORE METRICA NUMERO GIGANTE -->
<div class="col-span-1 row-span-1 p-5 bg-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
  <div class="flex items-center justify-between">
    <span class="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">LIGHTHOUSE</span>
    <span class="text-xs font-mono font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-md">+18% ↗</span>
  </div>
  <div class="my-1">
    <div class="text-3xl font-black text-slate-900 tracking-tight">99.8%</div>
    <p class="text-[11px] text-slate-500 font-medium">Punteggio SEO & Performance</p>
  </div>
</div>`
  },
  {
    id: 'progress-bar-slot',
    title: '📊 Barra di Progresso con Percentuale & Target Q3',
    description: 'Card con barra colorata, target e stato di completamento roadmap',
    category: '7. Dati & Interattivi',
    type: 'html',
    code: `<!-- BARRA DI PROGRESSO CON TARGET -->
<div class="col-span-1 row-span-1 p-5 bg-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
  <div class="flex items-center justify-between">
    <span class="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-wider">ROADMAP Q3</span>
    <span class="text-xs font-mono font-black text-slate-900">85%</span>
  </div>

  <div class="w-full bg-slate-100 rounded-full h-3 overflow-hidden my-2 border border-slate-300">
    <div class="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full w-[85%]"></div>
  </div>

  <p class="text-[10px] text-slate-500 font-mono">18 / 21 funzionalità completate</p>
</div>`
  },

  // =========================================================================
  // 8. FOOTER & BANNER FINALI (COLORATI, RICCHI E MODERNI)
  // =========================================================================
  {
    id: 'footer-bento-modular-colored',
    title: '📦 Footer Bento Modulare Colorato (4 Blocchi Indipendenti)',
    description: 'Footer a griglia con 4 blocchi vivaci: Smeraldo, Arancio, Ciano e Grafite',
    category: '8. Footer & Banner',
    type: 'html',
    code: `<!-- FOOTER BENTO MODULARE COLORATO (4 BLOCCHI) -->
<footer class="w-full max-w-6xl mx-auto my-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-slate-950 font-sans">
  
  <!-- Blocco 1: Status Smeraldo -->
  <div class="p-5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
    <span class="text-[10px] font-black uppercase tracking-widest text-emerald-950">STATUS ATTUALE</span>
    <div class="my-2">
      <div class="text-base font-black text-slate-950">Disponibile Q3/Q4</div>
      <p class="text-xs text-emerald-950/80 font-medium mt-0.5">Accetto consulenze & progetti.</p>
    </div>
    <div class="text-xs font-black text-slate-950">● 100% Operativo</div>
  </div>

  <!-- Blocco 2: Newsletter Arancio -->
  <div class="p-5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
    <span class="text-[10px] font-black uppercase tracking-widest text-amber-950">NEWSLETTER</span>
    <div class="my-2">
      <div class="text-base font-black text-slate-950">Aggiornamenti Dev</div>
      <p class="text-xs text-amber-950/80 font-medium mt-0.5">Un'email al mese, zero spam.</p>
    </div>
    <button class="w-full py-1.5 bg-slate-950 text-white font-black text-xs rounded-xl">
      Iscriviti Ora
    </button>
  </div>

  <!-- Blocco 3: Social Ciano & Indaco -->
  <div class="p-5 bg-gradient-to-br from-cyan-400 to-indigo-400 rounded-3xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
    <span class="text-[10px] font-black uppercase tracking-widest text-cyan-950">RETI SOCIAL</span>
    <div class="space-y-1 my-2 text-xs font-black text-slate-950">
      <div>🐙 github.com/alex</div>
      <div>💼 linkedin.com/in/alex</div>
    </div>
    <span class="text-xs font-bold text-cyan-950">Seguimi per update ↗</span>
  </div>

  <!-- Blocco 4: Copyright Ardesia -->
  <div class="p-5 bg-slate-900 text-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
    <span class="text-[10px] font-mono text-slate-400">COPYRIGHT</span>
    <div class="my-2">
      <div class="text-sm font-black text-white">Studio 2026</div>
      <p class="text-xs text-slate-400 mt-0.5">Crafted with precision.</p>
    </div>
    <div class="text-[10px] text-slate-500 font-mono">All rights reserved.</div>
  </div>

</footer>`
  },
  {
    id: 'footer-neobrutal-amber-black',
    title: '📦 Footer Neobrutal Ambra & Grafite High-Impact',
    description: 'Footer audace con sfondo ambra acceso, bordi 3px neri e pulsanti massicci',
    category: '8. Footer & Banner',
    type: 'html',
    code: `<!-- FOOTER NEOBRUTAL AMBRA & GRAFITE -->
<footer class="w-full max-w-6xl mx-auto my-12 p-6 sm:p-8 bg-amber-400 border-3 border-slate-950 rounded-3xl shadow-[6px_6px_0px_0px_rgba(2,6,23,1)] text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6">
  <div class="space-y-1 text-center md:text-left">
    <span class="px-3 py-1 bg-slate-950 text-amber-400 text-xs font-black uppercase rounded-lg">
      PRONTO A COLLABORARE?
    </span>
    <h3 class="text-2xl font-black tracking-tight text-slate-950 mt-2">
      Portiamo il tuo progetto al livello successivo.
    </h3>
    <p class="text-xs font-bold text-slate-900">Scrivimi per concordare una call esplorativa o richiedere un preventivo.</p>
  </div>

  <div class="flex items-center gap-3">
    <button class="px-6 py-3 bg-slate-950 hover:bg-slate-900 text-white font-black text-xs rounded-2xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-transform hover:scale-105">
      Parla con Me ☕
    </button>
  </div>
</footer>`
  },
  {
    id: 'footer-cyber-neon-gradient',
    title: '📦 Footer Dark Cyber Gradient (Viola, Ciano & Smeraldo)',
    description: 'Footer elegante su sfondo scuro con bordo a gradiente neon e badge social',
    category: '8. Footer & Banner',
    type: 'html',
    code: `<!-- FOOTER DARK CYBER GRADIENT -->
<footer class="w-full mt-12 mb-6">
  <div class="max-w-6xl mx-auto p-[2px] rounded-3xl bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 shadow-2xl">
    <div class="bg-slate-950 rounded-[calc(1.5rem-2px)] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
      
      <div class="space-y-1.5 text-center md:text-left">
        <div class="flex items-center justify-center md:justify-start gap-2.5">
          <span class="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black text-sm">
            ⚡
          </span>
          <span class="text-base font-black text-white tracking-tight">Studio.lab · 2026</span>
        </div>
        <p class="text-xs text-slate-400">Design modulare, ingegneria frontend e componenti bento.</p>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        <a href="#" class="px-3 py-1.5 bg-slate-900 hover:bg-cyan-400 hover:text-slate-950 text-cyan-300 rounded-xl border border-cyan-500/30 transition-all">
          GitHub ↗
        </a>
        <a href="#" class="px-3 py-1.5 bg-slate-900 hover:bg-indigo-400 hover:text-slate-950 text-indigo-300 rounded-xl border border-indigo-500/30 transition-all">
          LinkedIn ↗
        </a>
        <a href="#" class="px-3 py-1.5 bg-slate-900 hover:bg-emerald-400 hover:text-slate-950 text-emerald-300 rounded-xl border border-emerald-500/30 transition-all">
          Twitter / X ↗
        </a>
      </div>

    </div>
  </div>
</footer>`
  }
];
