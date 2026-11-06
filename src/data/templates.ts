import { BentoTemplate } from '../types';

export const BENTO_TEMPLATES: BentoTemplate[] = [
  {
    id: 'creative-multicolor-bento',
    name: '🎨 Creative Multi-Color Studio (Vibrante & Tattile)',
    category: 'Creativo & Portfolio',
    description: 'Composizione bento ricca e dinamica: Cobalto con nastro washi tape, Post-it giallo con spilla 📌, Smeraldo metrica, Polaroid 1:1 con foto raw, mini video bubble e footer colorato a 4 blocchi.',
    thumbnailGradient: 'from-blue-600 via-amber-400 to-emerald-500',
    css: `body {
  background-color: #f7f4ed;
  background-image: radial-gradient(#292524 1.1px, transparent 1.1px);
  background-size: 22px 22px;
  color: #1c1917;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  margin: 0;
  padding: 0;
}`,
    html: `<!-- CANVAS BENTO: CREATIVE MULTI-COLOR STUDIO -->
<div class="min-h-screen font-sans p-4 sm:p-8 flex flex-col items-center">
  <div class="w-full max-w-6xl space-y-8">
    
    <!-- 1. HEADER CON WASHI TAPE, BADGE & MENU VISIBILE -->
    <header class="w-full relative">
      <!-- Nastro Washi Tape Inclinato -->
      <div class="absolute -top-3 left-6 sm:left-8 z-20 bg-amber-300 text-amber-950 text-[10px] font-mono font-black px-3.5 py-0.5 -rotate-2 shadow-xs uppercase tracking-widest border-t border-b border-amber-400">
        ★ CREATIVE STUDIO 2026
      </div>

      <div class="bg-white border-2 border-slate-900 rounded-3xl p-3.5 sm:px-6 sm:py-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-max">
          <span class="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-indigo-600 text-white font-black text-base flex items-center justify-center shadow-md">
            ⚡
          </span>
          <div>
            <h1 class="font-black text-slate-900 text-sm sm:text-base leading-tight">Alex Rossi · <span class="text-indigo-600">Studio</span></h1>
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium">Design System & Full-Stack Creative</p>
          </div>
        </div>

        <!-- Menu di Navigazione Sempre Visibile con Link Chiari -->
        <div class="flex items-center gap-2 sm:gap-3 flex-wrap">
          <nav class="flex items-center gap-1 sm:gap-2 text-xs font-black text-slate-700 bg-slate-100/90 p-1 rounded-2xl border border-slate-200">
            <a href="#opere" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-indigo-600 transition-all">Opere</a>
            <a href="#stack" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-indigo-600 transition-all">Stack</a>
            <a href="#lingue" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-indigo-600 transition-all flex items-center gap-1">
              <span>Lingue</span>
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </a>
            <a href="#contatti" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-indigo-600 transition-all">Contatti</a>
          </nav>

          <!-- Selettore Lingua Rapido -->
          <div class="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200 text-[11px] font-bold">
            <button class="px-2 py-1 bg-white text-slate-900 rounded-lg shadow-xs font-black">IT</button>
            <button class="px-2 py-1 text-slate-500 hover:text-slate-900 transition-colors">EN</button>
          </div>

          <button class="px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-transform hover:scale-105 shrink-0">
            Contattami ✉️
          </button>
        </div>
      </div>
    </header>

    <!-- 2. GRIGLIA BENTO AD ALTO CONTRASTO CROMATICO & SAGOME ASIMMETRICHE -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[160px] gap-5">
      
      <!-- A. HERO COBALTO 2x2 CON WASHI TAPE & ANGOLI ASIMMETRICI -->
      <div class="relative col-span-1 sm:col-span-2 row-span-2 p-6 sm:p-8 bg-blue-600 text-white rounded-[2.5rem] rounded-tr-lg border-3 border-slate-950 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between overflow-hidden">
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
      </div>

      <!-- B. FRAME POLAROID 1:1 CON FOTO E NASTRO ADESIVO (1x2) -->
      <div class="relative col-span-1 row-span-2 p-3.5 bg-white border-2 border-slate-900 rounded-3xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between rotate-1 hover:rotate-0 transition-transform">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-300/90 text-amber-950 text-[9px] font-mono font-black px-4 py-0.5 -rotate-2 shadow-xs border-t border-b border-amber-400">
          RAW SHOT · 2026
        </div>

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

        <div class="pt-3 pb-1 text-center font-mono">
          <div class="text-xs font-black text-slate-900">Milano Workstation</div>
          <div class="text-[10px] text-slate-500">Design Studio HQ</div>
        </div>
      </div>

      <!-- C. POST-IT GIALLO CON SPILLA 📌 (1x1) -->
      <div class="relative col-span-1 row-span-1 p-5 bg-[#fef08a] text-slate-900 border-2 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-[-1.5deg] hover:rotate-0 transition-transform flex flex-col justify-between">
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
          <p class="text-xs font-black text-slate-900 font-sans leading-snug">
            “La semplicità è la massima sofisticazione.”
          </p>
        </div>

        <div class="text-[10px] font-mono text-amber-900 font-bold flex justify-between border-t border-amber-300 pt-1">
          <span>Priorità: Alta</span>
          <span>✓ Oggi</span>
        </div>
      </div>

      <!-- D. CARD SMERALDO FOREST STATISTICA +28% (1x1) -->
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
      </div>

      <!-- E. CARD SPOTIFY AUDIO NOW PLAYING (2x1) -->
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

        <div class="flex items-center gap-1 shrink-0">
          <span class="w-1 h-3 bg-emerald-400 rounded-full animate-bounce"></span>
          <span class="w-1 h-6 bg-emerald-500 rounded-full animate-pulse"></span>
          <span class="w-1 h-8 bg-emerald-400 rounded-full animate-bounce"></span>
          <span class="w-1 h-4 bg-emerald-500 rounded-full animate-pulse"></span>
        </div>
      </div>

      <!-- F. MINI VIDEO BUBBLE 1x1 (1x1) -->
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
      </div>

      <!-- G. CARD COBALTO SAGOMA ASIMMETRICA (1x1) -->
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
          <span>Tailwind 4.0</span>
          <span>Responsive</span>
        </div>
      </div>

    </div>

    <!-- 3. FOOTER BENTO MODULARE COLORATO (4 BLOCCHI VIVI) -->
    <footer class="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-slate-950 font-sans mt-8">
      
      <div class="p-5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
        <span class="text-[10px] font-black uppercase tracking-widest text-emerald-950">STATUS ATTUALE</span>
        <div class="my-2">
          <div class="text-base font-black text-slate-950">Disponibile Q3/Q4</div>
          <p class="text-xs text-emerald-950/80 font-medium mt-0.5">Accetto consulenze & progetti.</p>
        </div>
        <div class="text-xs font-black text-slate-950">● 100% Operativo</div>
      </div>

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

      <div class="p-5 bg-gradient-to-br from-cyan-400 to-indigo-400 rounded-3xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
        <span class="text-[10px] font-black uppercase tracking-widest text-cyan-950">RETI SOCIAL</span>
        <div class="space-y-1 my-2 text-xs font-black text-slate-950">
          <div>🐙 github.com/alex</div>
          <div>💼 linkedin.com/in/alex</div>
        </div>
        <span class="text-xs font-bold text-cyan-950">Seguimi per update ↗</span>
      </div>

      <div class="p-5 bg-slate-900 text-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
        <span class="text-[10px] font-mono text-slate-400">COPYRIGHT</span>
        <div class="my-2">
          <div class="text-sm font-black text-white">Studio 2026</div>
          <p class="text-xs text-slate-400 mt-0.5">Crafted with precision.</p>
        </div>
        <div class="text-[10px] text-slate-500 font-mono">All rights reserved.</div>
      </div>

    </footer>

  </div>
</div>`
  },
  {
    id: 'cyber-dark-mesh-tech',
    name: '⚡ Cyber & Tech Radar (Dark Graphite & Neon)',
    category: 'Dark & Modern Tech',
    description: 'Layout futuristico e raffinato per sviluppatori con mockup IDE, commit GitHub, audio Spotify e contrasti ciano/smeraldo su ardesia scura.',
    thumbnailGradient: 'from-slate-950 via-cyan-900 to-indigo-900',
    css: `body {
  background-color: #0b0f19;
  background-image: 
    radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.22) 0%, transparent 45%),
    radial-gradient(circle at 85% 75%, rgba(6, 182, 212, 0.18) 0%, transparent 45%),
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 28px 28px, 28px 28px;
  color: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  margin: 0;
  padding: 0;
}`,
    html: `<!-- CANVAS BENTO: CYBER & TECH RADAR -->
<div class="min-h-screen font-sans p-4 sm:p-8 flex flex-col items-center">
  <div class="w-full max-w-6xl space-y-8">
    
    <!-- 1. HEADER PILLOLA DARK FLUTTUANTE -->
    <header class="w-full max-w-4xl mx-auto">
      <div class="bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-full px-5 py-3 shadow-2xl flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black text-xs">
            ⚡
          </span>
          <span class="font-black text-sm text-white tracking-tight">TECH<span class="text-cyan-400">.RADAR</span></span>
        </div>

        <nav class="hidden md:flex items-center gap-6 text-xs font-bold text-slate-300">
          <a href="#" class="text-white hover:text-cyan-400 transition-colors">Stack</a>
          <a href="#" class="hover:text-cyan-400 transition-colors">Heatmap</a>
          <a href="#" class="hover:text-cyan-400 transition-colors">Codice</a>
        </nav>

        <button class="px-4 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-full text-xs font-black transition-all shadow-md">
          Disponibile ↗
        </button>
      </div>
    </header>

    <!-- 2. GRIGLIA BENTO CYBER TECH -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[160px] gap-5">
      
      <!-- A. HERO DARK 2x2 -->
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
      </div>

      <!-- B. FRAME IDE VS CODE (2x2) -->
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
      </div>

      <!-- C. CARD GITHUB COMMIT HEATMAP (2x1) -->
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
          <span class="text-cyan-400">github.com/alex</span>
        </div>
      </div>

      <!-- D. CARD SPOTIFY (2x1) -->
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

        <div class="flex items-center gap-1 shrink-0">
          <span class="w-1 h-3 bg-emerald-400 rounded-full animate-bounce"></span>
          <span class="w-1 h-6 bg-emerald-500 rounded-full animate-pulse"></span>
          <span class="w-1 h-8 bg-emerald-400 rounded-full animate-bounce"></span>
          <span class="w-1 h-4 bg-emerald-500 rounded-full animate-pulse"></span>
        </div>
      </div>

    </div>

    <!-- 3. FOOTER DARK CYBER GRADIENT -->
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
    </footer>

  </div>
</div>`
  },
  {
    id: 'terracotta-sand-editorial',
    name: '🏺 Terracotta & Warm Sand (Studio Creativo)',
    category: 'Creativo & Portfolio',
    description: 'Tonalità terracotta calde e accoglienti con citazione d’autore in Serif, polaroid artistica e footer massiccio.',
    thumbnailGradient: 'from-orange-700 via-amber-500 to-stone-200',
    css: `body {
  background-color: #fbf8f3;
  background-image: 
    linear-gradient(rgba(194, 65, 12, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(194, 65, 12, 0.08) 1px, transparent 1px);
  background-size: 26px 26px;
  color: #292524;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  margin: 0;
  padding: 0;
}`,
    html: `<!-- CANVAS BENTO: TERRACOTTA & WARM SAND -->
<div class="min-h-screen font-sans p-4 sm:p-8 flex flex-col items-center">
  <div class="w-full max-w-6xl space-y-8">
    
    <!-- GRIGLIA BENTO TERRACOTTA -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[160px] gap-5">
      
      <!-- HERO TERRACOTTA 2x2 -->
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
      </div>

      <!-- POLAROID 1:1 CON FOTO RAW (1x2) -->
      <div class="relative col-span-1 row-span-2 p-3.5 bg-white border-2 border-slate-900 rounded-3xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between rotate-1 hover:rotate-0 transition-transform">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-300/90 text-amber-950 text-[9px] font-mono font-black px-4 py-0.5 -rotate-2 shadow-xs border-t border-b border-amber-400">
          RAW SHOT · 2026
        </div>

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

        <div class="pt-3 pb-1 text-center font-mono">
          <div class="text-xs font-black text-slate-900">Milano Workstation</div>
          <div class="text-[10px] text-slate-500">Design Studio HQ</div>
        </div>
      </div>

      <!-- CARD METRICA GIGANTE (1x1) -->
      <div class="col-span-1 row-span-1 p-5 bg-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">PROGETTI</span>
          <span class="text-xs font-mono font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-md">100% SUCCESS</span>
        </div>
        <div class="my-1">
          <div class="text-3xl font-black text-slate-900 tracking-tight">42+</div>
          <p class="text-[11px] text-slate-500 font-medium">Lanciati con successo</p>
        </div>
      </div>

      <!-- POST-IT GIALLO (1x1) -->
      <div class="relative col-span-1 row-span-1 p-5 bg-[#fef08a] text-slate-900 border-2 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-[-1.5deg] flex flex-col justify-between">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 text-lg select-none">
          📌
        </div>
        <div class="text-xs font-black text-slate-900 pt-2">
          Design pulito, tipografia nitida e palette calda.
        </div>
        <div class="text-[10px] font-mono text-amber-950 font-bold border-t border-amber-300 pt-1">
          Alex Studio
        </div>
      </div>

    </div>

    <!-- FOOTER NEOBRUTAL AMBRA -->
    <footer class="w-full my-8 p-6 sm:p-8 bg-amber-400 border-3 border-slate-950 rounded-3xl shadow-[6px_6px_0px_0px_rgba(2,6,23,1)] text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="space-y-1 text-center md:text-left">
        <span class="px-3 py-1 bg-slate-950 text-amber-400 text-xs font-black uppercase rounded-lg">
          PRONTO A COLLABORARE?
        </span>
        <h3 class="text-2xl font-black tracking-tight text-slate-950 mt-2">
          Portiamo il tuo progetto al livello successivo.
        </h3>
      </div>
      <button class="px-6 py-3 bg-slate-950 hover:bg-slate-900 text-white font-black text-xs rounded-2xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-transform hover:scale-105">
        Parla con Me ☕
      </button>
    </footer>

  </div>
</div>`
  },
  {
    id: 'polyglot-language-learner-bento',
    name: '🌍 Polyglot & Language Learner Studio (QCER & Lingue)',
    category: 'Lingue & Studio',
    description: 'Bento layout interattivo per studio delle lingue: Hero Interattivo con switcher lingue e streak, Quiz spazioso a risposta multipla 2x2, Cloze test (completa la frase 2x2), Dialogo situazionale reale 2x2, Cartolina fotografica di viaggio con audio, Radar Falsi Amici e Flashcard fonetica.',
    thumbnailGradient: 'from-emerald-600 via-teal-500 to-amber-400',
    css: `body {
  background-color: #f6f8f7;
  background-image: 
    radial-gradient(#10b981 1.1px, transparent 1.1px),
    linear-gradient(rgba(16, 185, 129, 0.04) 1px, transparent 1px);
  background-size: 24px 24px, 100% 100%;
  color: #0f172a;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  margin: 0;
  padding: 0;
}`,
    html: `<!-- CANVAS BENTO: POLYGLOT & LANGUAGE LEARNER STUDIO -->
<div class="min-h-screen font-sans p-4 sm:p-8 flex flex-col items-center">
  <div class="w-full max-w-6xl space-y-8">
    
    <!-- 1. HEADER MULTILINGUA CON SWITCHER E MENU SEMPRE VISIBILE -->
    <header class="w-full relative">
      <div class="absolute -top-3 left-6 sm:left-8 z-20 bg-emerald-400 text-emerald-950 text-[10px] font-mono font-black px-3.5 py-0.5 -rotate-2 shadow-xs uppercase tracking-widest border-t border-b border-emerald-500">
        ★ POLYGLOT HUB 2026
      </div>

      <div class="bg-white border-2 border-slate-900 rounded-3xl p-3.5 sm:px-6 sm:py-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-max">
          <span class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white font-black text-lg flex items-center justify-center shadow-md">
            🌍
          </span>
          <div>
            <h1 class="font-black text-slate-900 text-sm sm:text-base leading-tight">Elena Moretti · <span class="text-emerald-600">Polyglot</span></h1>
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium">Interprete & Language Coach (4 Lingue)</p>
          </div>
        </div>

        <div class="flex items-center gap-2 sm:gap-3 flex-wrap">
          <nav class="flex items-center gap-1 sm:gap-2 text-xs font-black text-slate-700 bg-slate-100/90 p-1 rounded-2xl border border-slate-200">
            <a href="#hero-lab" class="px-2.5 py-1 rounded-xl bg-white text-emerald-700 shadow-xs">Studio</a>
            <a href="#quiz" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-emerald-600 transition-all">Quiz</a>
            <a href="#esercizi" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-emerald-600 transition-all">Esercizi</a>
            <a href="#dialogo" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-emerald-600 transition-all">Dialogo</a>
            <a href="#foto" class="px-2.5 py-1 rounded-xl hover:bg-white hover:text-emerald-600 transition-all">Cultura</a>
          </nav>

          <!-- Selettore Lingua Pillola -->
          <div class="flex items-center bg-slate-100 p-0.5 rounded-2xl border border-slate-300 text-[11px] font-black">
            <button class="px-2 py-1 bg-emerald-500 text-white rounded-xl shadow-xs">🇮🇹 IT</button>
            <button class="px-2 py-1 text-slate-600 hover:text-slate-900 transition-colors">EN</button>
            <button class="px-2 py-1 text-slate-600 hover:text-slate-900 transition-colors">ES</button>
            <button class="px-2 py-1 text-slate-600 hover:text-slate-900 transition-colors">JA</button>
          </div>

          <button class="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-black rounded-xl text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-transform hover:scale-105 shrink-0">
            Prenota Coach ✉️
          </button>
        </div>
      </div>
    </header>

    <!-- 2. GRIGLIA BENTO LINGUE & POLYGLOT -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[160px] gap-5">
      
      <!-- A. HERO INTERATTIVO STUDIO LINGUE (2x2) -->
      <div id="hero-lab" class="relative col-span-1 sm:col-span-2 row-span-2 min-h-[340px] p-6 sm:p-8 bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 text-white rounded-[2.5rem] rounded-tr-lg border-3 border-slate-950 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between overflow-hidden">
        <div class="absolute -top-3 right-8 bg-amber-300 text-amber-950 text-[10px] font-mono font-black px-4 py-1 rotate-3 shadow-md uppercase tracking-wider border-t border-b border-amber-400">
          ★ INTERACTIVE LANGUAGE LAB
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-mono font-black rounded-full border border-white/30 flex items-center gap-1.5">
              <span>🌍</span> POLYGLOT STUDIO
            </span>
            <span class="text-[11px] font-mono bg-emerald-950/80 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-400/40 font-bold flex items-center gap-1">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              42.8k studenti attivi
            </span>
          </div>

          <div class="flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full font-black text-xs shadow-md border-2 border-slate-900">
            <span>🔥</span>
            <span>18 GIORNI DI FILA</span>
            <span class="text-[10px] bg-amber-500/80 px-1.5 rounded text-amber-950">+120 XP</span>
          </div>
        </div>

        <div class="my-3 space-y-2.5">
          <div class="flex flex-wrap items-center gap-1.5 bg-black/30 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 w-fit">
            <button class="px-3 py-1 rounded-xl bg-white text-emerald-950 font-black text-xs shadow-md transition-all">
              🇮🇹 Ciao!
            </button>
            <button class="px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all">
              🇬🇧 Hello!
            </button>
            <button class="px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all">
              🇪🇸 ¡Hola!
            </button>
            <button class="px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all">
              🇫🇷 Bonjour!
            </button>
            <button class="px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all">
              🇯🇵 こんにちは!
            </button>
          </div>

          <h2 class="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Padroneggia ogni sfumatura, dal primo saluto al livello madrelingua.
          </h2>

          <p class="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed max-w-xl">
            Esercizi contestuali, pronunce fonetiche autentiche e schede di grammatica viva per pensare direttamente nella lingua che studi.
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/20">
          <div class="flex items-center gap-1.5 text-xs font-mono">
            <span class="text-emerald-200 text-[11px] font-bold">LIVELLO:</span>
            <span class="px-2 py-0.5 bg-white/10 rounded text-white font-bold">A1-A2</span>
            <span class="px-2 py-0.5 bg-amber-400 text-slate-950 rounded font-black">B1-B2 ✓</span>
            <span class="px-2 py-0.5 bg-white/10 rounded text-white font-bold">C1-C2</span>
          </div>

          <div class="flex items-center gap-2">
            <button class="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/80 text-emerald-200 rounded-xl text-xs font-black border border-emerald-400/40 shadow-xs">
              <span>🔊</span> Pronuncia
            </button>
            <button class="px-3.5 py-1.5 bg-white text-slate-950 font-black rounded-xl text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              Inizia Pratica ➔
            </button>
          </div>
        </div>
      </div>

      <!-- B. CARTOLINA FOTOGRAFICA & VOCABOLARIO DA VIAGGIO (1x1) -->
      <div id="foto" class="relative col-span-1 row-span-1 p-3.5 bg-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between group rotate-[-1deg] hover:rotate-0 transition-all overflow-hidden">
        <div class="absolute -top-2.5 left-6 z-10 bg-amber-300 text-amber-950 text-[9px] font-mono font-black px-2.5 py-0.5 -rotate-3 border-t border-b border-amber-400">
          KYOTO · 2026 ⛩️
        </div>

        <div class="relative w-full h-24 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mt-1">
          <img 
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80" 
            alt="Kyoto Street View" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span class="absolute bottom-1.5 right-1.5 bg-slate-950/80 backdrop-blur-xs text-white font-mono text-[9px] px-2 py-0.5 rounded-md">
            📍 Gion District
          </span>
        </div>

        <div class="mt-1.5 flex items-center justify-between">
          <div>
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-black text-slate-900">路地</span>
              <span class="text-[10px] font-mono text-indigo-600 font-bold">/ro·ji/</span>
            </div>
            <p class="text-[10px] text-slate-500 font-medium">Vicolo tradizionale giapponese</p>
          </div>
          <button class="w-7 h-7 rounded-xl bg-slate-100 hover:bg-amber-400 hover:text-slate-950 text-slate-700 flex items-center justify-center text-xs transition-colors" title="Ascolta Audio">
            🔊
          </button>
        </div>
      </div>

      <!-- C. FLASHCARD PAROLA DEL GIORNO (1x1) -->
      <div id="flashcard" class="relative col-span-1 row-span-1 p-5 bg-[#fffbeb] text-slate-900 border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-1 hover:rotate-0 transition-transform flex flex-col justify-between overflow-hidden">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-300 text-amber-950 text-[9px] font-mono font-black px-3 py-0.5 -rotate-2 border-t border-b border-amber-400">
          PAROLA DEL GIORNO 📖
        </div>

        <div class="flex items-center justify-between pt-1">
          <span class="text-[10px] font-mono font-bold text-amber-800 uppercase">Giapponese</span>
          <button class="w-6 h-6 rounded-full bg-amber-200 hover:bg-amber-300 text-amber-950 flex items-center justify-center text-xs">🔊</button>
        </div>

        <div class="my-1">
          <div class="flex items-baseline gap-2">
            <span class="text-xl font-black text-slate-900">木漏れ日</span>
            <span class="text-xs font-mono text-slate-500">Komorebi</span>
          </div>
          <p class="text-[11px] text-slate-700 font-medium leading-tight mt-0.5">
            Luce del sole filtrata dalle foglie degli alberi.
          </p>
        </div>

        <div class="text-[9px] text-amber-900 font-mono font-bold flex justify-between border-t border-amber-200 pt-1">
          <span>Fonetica: /ko.mo.ɾe.bi/</span>
          <span>JLPT N3</span>
        </div>
      </div>

      <!-- D. QUIZ VOCABOLARIO & GRAMMATICA INTERATTIVO (2x2 - SPAZIOSO SENZA OVERFLOW) -->
      <div id="quiz" class="col-span-1 sm:col-span-2 row-span-2 min-h-[340px] p-5 sm:p-6 bg-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between overflow-hidden">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-sm shadow-xs">
              🎯
            </span>
            <div>
              <h3 class="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">Quiz Vocabolario Rapido</h3>
              <p class="text-[10px] sm:text-[11px] text-slate-500 font-medium">Trova il sinonimo più accurato · Livello B2 / C1</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] sm:text-xs font-mono font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full border border-amber-300">
              Quesito 03 / 10
            </span>
            <span class="text-[10px] sm:text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              +50 XP
            </span>
          </div>
        </div>

        <div class="my-3 space-y-3">
          <div class="text-sm sm:text-base font-black text-slate-900 leading-snug">
            Cosa significa la parola inglese <span class="bg-amber-200 px-2 py-0.5 rounded font-mono text-amber-950">“Ubiquitous”</span>?
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            <button class="p-3 rounded-2xl border-2 border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all text-left flex items-center justify-between group active:scale-98">
              <span class="font-medium text-slate-700">A. Molto raro e prezioso</span>
              <span class="text-xs font-mono text-slate-400 group-hover:text-slate-900">○</span>
            </button>

            <button class="p-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50 text-left flex items-center justify-between font-bold text-emerald-950 shadow-xs">
              <span>B. Presente ovunque / Onnipresente</span>
              <span class="text-xs text-emerald-600 font-black">✓ Esatto!</span>
            </button>

            <button class="p-3 rounded-2xl border-2 border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all text-left flex items-center justify-between group active:scale-98">
              <span class="font-medium text-slate-700">C. Antico e fuori uso</span>
              <span class="text-xs font-mono text-slate-400 group-hover:text-slate-900">○</span>
            </button>

            <button class="p-3 rounded-2xl border-2 border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all text-left flex items-center justify-between group active:scale-98">
              <span class="font-medium text-slate-700">D. Rapido e imprevedibile</span>
              <span class="text-xs font-mono text-slate-400 group-hover:text-slate-900">○</span>
            </button>
          </div>
        </div>

        <div class="text-xs text-slate-700 bg-amber-50/80 rounded-2xl p-3 border border-amber-200 leading-relaxed font-sans">
          <div class="flex items-center gap-1.5 font-black text-amber-950 text-xs mb-1">
            <span>💡</span> Spiegazione & Contesto:
          </div>
          <div>
            Deriva dal latino <em>ubique</em> ("dappertutto"). Esempio: <em>“Smartphones have become ubiquitous in modern society.”</em>
          </div>
        </div>
      </div>

      <!-- E. ESERCIZIO: COMPLETA LA FRASE (CLOZE TEST 2x2 - SPAZIOSO SENZA OVERFLOW) -->
      <div id="esercizi" class="col-span-1 sm:col-span-2 row-span-2 min-h-[320px] p-5 sm:p-6 bg-[#f0fdf4] text-slate-900 border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between overflow-hidden">
        <div class="flex items-center justify-between pb-3 border-b border-emerald-200">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-sm shadow-xs">
              ✏️
            </span>
            <div>
              <h3 class="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">Completa la Frase (Cloze Test)</h3>
              <p class="text-[10px] sm:text-[11px] text-emerald-800 font-medium">Grammatica Avanzata · Livello C1</p>
            </div>
          </div>
          <span class="text-[10px] sm:text-xs font-mono font-bold bg-emerald-100 text-emerald-950 px-2.5 py-1 rounded-full border border-emerald-300">
            Condizionali Irreali
          </span>
        </div>

        <div class="my-3 space-y-3">
          <div class="text-sm sm:text-base font-black text-slate-900 leading-relaxed bg-white/70 p-3.5 rounded-2xl border border-emerald-200">
            “If I <span class="border-b-2 border-dashed border-emerald-600 font-mono text-emerald-700 px-2 py-0.5 bg-emerald-100 rounded">_______</span> earlier this morning, I wouldn't have missed the flight.”
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <button class="p-3 text-xs sm:text-sm font-bold bg-white border-2 border-slate-200 rounded-xl text-slate-700 hover:border-slate-900 transition-colors text-center">
              left
            </button>
            <button class="p-3 text-xs sm:text-sm font-black bg-emerald-600 text-white rounded-xl shadow-xs border-2 border-emerald-700 text-center">
              had left ✓
            </button>
            <button class="p-3 text-xs sm:text-sm font-bold bg-white border-2 border-slate-200 rounded-xl text-slate-700 hover:border-slate-900 transition-colors text-center">
              would leave
            </button>
          </div>
        </div>

        <div class="space-y-1.5 text-xs text-emerald-950 bg-white/90 p-3 rounded-2xl border border-emerald-300">
          <div class="font-bold flex items-center justify-between">
            <span>💡 Regola: <strong>Third Conditional</strong></span>
            <span class="font-mono text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">Formula: If + Past Perfect</span>
          </div>
          <p class="text-[11px] text-emerald-900 leading-snug">
            Si usa <em>had left</em> perché l'azione si riferisce a una situazione passata non verificatasi e alle sue conseguenze immaginarie.
          </p>
        </div>
      </div>

      <!-- F. DIALOGO SITUAZIONALE AL BAR A PARIGI (2x2 - SPAZIOSO SENZA OVERFLOW) -->
      <div id="dialogo" class="col-span-1 sm:col-span-2 row-span-2 min-h-[340px] p-5 sm:p-6 bg-[#f8fafc] border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between overflow-hidden">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-sm shadow-xs">
              ☕
            </span>
            <div>
              <h3 class="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">Dialogo Reale: Al Bar a Parigi</h3>
              <p class="text-[10px] sm:text-[11px] text-slate-500 font-medium">Francese pratico · Ordinare con scioltezza naturale</p>
            </div>
          </div>
          <span class="text-[10px] sm:text-xs font-mono font-bold bg-indigo-100 text-indigo-950 px-2.5 py-1 rounded-full border border-indigo-200">
            🇫🇷 Situational French
          </span>
        </div>

        <div class="space-y-2.5 my-3 text-xs sm:text-sm">
          <div class="flex items-start gap-3">
            <span class="w-8 h-8 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">Tu</span>
            <div class="bg-white p-3 rounded-2xl border-2 border-slate-200 shadow-2xs flex-1">
              <p class="font-bold text-slate-900 text-xs sm:text-sm leading-snug">
                “Bonjour ! Un café allongé et un croissant au beurre, s'il vous plaît.”
              </p>
              <span class="text-[11px] text-slate-500 font-medium mt-0.5 block">
                “Buongiorno! Un caffè lungo e un cornetto al burro, per favore.”
              </span>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <span class="w-8 h-8 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">Bar</span>
            <div class="bg-indigo-50/90 p-3 rounded-2xl border-2 border-indigo-200 shadow-2xs flex-1">
              <p class="font-bold text-indigo-950 text-xs sm:text-sm leading-snug">
                “Avec grand plaisir ! Sur place ou à emporter ?”
              </p>
              <span class="text-[11px] text-indigo-700 font-medium mt-0.5 block">
                “Con molto piacere! Da consumare qui o da asporto?”
              </span>
            </div>
          </div>
        </div>

        <div class="bg-amber-50/90 p-3 rounded-2xl border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="text-amber-950 font-medium text-[11px] sm:text-xs">
            💡 Galateo linguistico: in Francia saluta sempre con <strong>“Bonjour”</strong> prima di ordinare!
          </div>
          <button class="px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-[11px] border border-slate-900 flex items-center gap-1 shrink-0 transition-transform active:scale-95 shadow-xs">
            <span>🔊</span> Ascolta Audio
          </button>
        </div>
      </div>

      <!-- G. AUDIO LISTENING & PRONUNCIA IPA (1x1) -->
      <div id="audio" class="col-span-1 row-span-1 p-5 bg-[#0f172a] text-white border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between overflow-hidden">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-mono text-cyan-400 font-bold uppercase flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span>PRONUNCIA LAB</span>
          </span>
          <span class="text-[9px] font-mono bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">98% Match</span>
        </div>

        <div class="my-1">
          <div class="text-sm font-black text-white">“Thoroughly”</div>
          <div class="text-[11px] font-mono text-cyan-300">/ˈθʌr.ə.li/ · UK RP</div>
          <div class="flex items-center gap-1 h-3.5 my-1.5 bg-slate-900 p-1 rounded-lg">
            <span class="w-1 bg-cyan-400 h-2 rounded-full"></span>
            <span class="w-1 bg-cyan-400 h-3 rounded-full"></span>
            <span class="w-1 bg-cyan-300 h-3.5 rounded-full"></span>
            <span class="w-1 bg-cyan-400 h-2 rounded-full"></span>
            <span class="w-1 bg-cyan-400 h-3 rounded-full"></span>
            <span class="w-1 bg-cyan-300 h-3 rounded-full"></span>
          </div>
        </div>

        <div class="flex justify-between items-center text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-1">
          <span class="text-cyan-400 font-bold cursor-pointer">▶ Ascolta Audio</span>
          <span>1.0x Normal</span>
        </div>
      </div>

      <!-- H. TRAPPOLA DEI FALSI AMICI (FALSE FRIENDS ALERT) (1x1) -->
      <div id="falsi-amici" class="relative col-span-1 row-span-1 p-5 bg-[#fff1f2] text-slate-900 border-2 border-slate-900 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-1 hover:rotate-0 transition-transform flex flex-col justify-between overflow-hidden">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose-500 text-white text-[9px] font-mono font-black px-3 py-0.5 -rotate-1 border-t border-b border-rose-700 uppercase tracking-widest shadow-xs">
          ⚠️ FALSE FRIEND ALERT
        </div>

        <div class="flex items-center justify-between pt-1">
          <span class="text-xs font-black text-rose-950">Inglese ⇄ Italiano</span>
          <span class="text-[10px] bg-rose-200 text-rose-900 font-mono font-bold px-1.5 rounded">Frequenza: Alta</span>
        </div>

        <div class="my-1 space-y-1 text-xs">
          <div class="font-mono text-sm font-black text-slate-950 flex items-center justify-between">
            <span>“Actually”</span>
            <span class="text-rose-600 text-xs font-bold font-sans">≠ Attualmente</span>
          </div>

          <div class="space-y-1 bg-white p-2 rounded-xl border border-rose-200">
            <div class="flex items-start gap-1.5 text-[11px]">
              <span class="text-rose-600 font-bold shrink-0">❌ NON:</span>
              <span class="text-slate-600">Adesso / In questo periodo</span>
            </div>
            <div class="flex items-start gap-1.5 text-[11px]">
              <span class="text-emerald-700 font-black shrink-0">✅ MA:</span>
              <span class="text-slate-900 font-bold">In realtà / A dire il vero</span>
            </div>
          </div>
        </div>

        <div class="text-[10px] text-rose-900 font-medium border-t border-rose-200 pt-1">
          💡 Per "attualmente" usa: <strong>Currently</strong> o <strong>Nowadays</strong>.
        </div>
      </div>

    </div>

    <!-- 3. FOOTER MULTILINGUA COLORATO -->
    <footer class="w-full mt-10 p-6 sm:p-8 bg-emerald-500 border-3 border-slate-950 rounded-3xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="space-y-1 text-center md:text-left">
        <span class="px-3 py-1 bg-slate-950 text-emerald-300 text-xs font-black uppercase rounded-lg">
          WORLDWIDE COMMUNICATOR
        </span>
        <h3 class="text-2xl font-black tracking-tight text-slate-950 mt-1">
          Parliamo la stessa lingua, ovunque tu sia.
        </h3>
        <p class="text-xs text-emerald-950 font-bold">Traduzioni tecniche, localizzazione UI/UX e percorsi bento personalizzati.</p>
      </div>
      <button class="px-6 py-3 bg-slate-950 hover:bg-slate-900 text-white font-black text-xs rounded-2xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-transform hover:scale-105 shrink-0">
        Richiedi Preventivo 🌐
      </button>
    </footer>

  </div>
</div>`
  }
];
