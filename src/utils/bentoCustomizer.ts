/**
 * Bento Customizer Engine - Helper utilities to parse, update and transform Bento HTML & CSS
 */

export interface CardSlotData {
  id: string;
  slotIndex: number;
  title: string;
  description: string;
  emoji: string;
  badge: string;
  highlightText?: string;
  categoryTag?: string;
  tags: string[];
  colorTheme: string;
  colSpan: number;
  rowSpan: number;
  rotation: string; // e.g. '-rotate-1', 'rotate-2', 'rotate-0'
  hasWashiTape: boolean;
  hasPin: boolean;
  hasFoldedCorner: boolean;
  buttonText?: string;
  statValue?: string;
  statLabel?: string;
  progressPercent?: number;
  rawHtml?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  role: string;
  bio: string;
  emoji: string;
  tagOne: string;
  tagTwo: string;
  tagThree: string;
  githubUrl?: string;
  emailUrl?: string;
  websiteUrl?: string;
}

export interface GridConfig {
  columns: number; // 2, 3, 4, 5, 6
  rowHeight: string; // '120px' | '140px' | '160px' | '180px' | '200px' | 'auto'
  gap: string; // 'gap-3' | 'gap-4' | 'gap-5' | 'gap-6' | 'gap-8'
  borderRadius: 'sharp' | 'medium' | 'organic' | 'asymmetric';
  borderStyle: 'none' | 'thin' | 'solid2' | 'neobrutal' | 'dashed';
  chaosLevel: 'none' | 'subtle' | 'vibrant' | 'max';
  fontFamily: 'sans' | 'serif' | 'mono' | 'rounded';
}

export interface ColorPalette {
  id: string;
  name: string;
  description: string;
  previewColors: string[];
  cardThemes: {
    hero: string;
    tower: string;
    stat: string;
    chip: string;
    memo: string;
    progress: string;
    tool: string;
  };
}

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'sunset-terracotta',
    name: '🌅 Sunset Terracotta & Pesca',
    description: 'Gradienti caldi albicocca, corallo, ambra e crema taccuino',
    previewColors: ['#fb7185', '#f59e0b', '#fed7aa', '#fef3c7'],
    cardThemes: {
      hero: 'bg-gradient-to-br from-rose-100 via-rose-50 to-orange-100 border-2 border-rose-300/80',
      tower: 'bg-gradient-to-b from-orange-100 via-amber-50 to-yellow-100 border-2 border-orange-300/80',
      stat: 'bg-gradient-to-br from-amber-100 to-amber-50 border-2 border-amber-300/80',
      chip: 'bg-gradient-to-br from-rose-100 to-rose-50 border-2 border-rose-300/80',
      memo: 'bg-yellow-200 border-2 border-yellow-400 text-yellow-950',
      progress: 'bg-gradient-to-br from-amber-100 to-yellow-50 border-2 border-amber-300',
      tool: 'bg-gradient-to-br from-orange-100 to-rose-50 border-2 border-orange-300'
    }
  },
  {
    id: 'sakura-matcha',
    name: '🌸 Sakura & Matcha Zen',
    description: 'Rosa fiore di ciliegio, verde matcha delicato, salvia e menta',
    previewColors: ['#f472b6', '#34d399', '#fbcfe8', '#d1fae5'],
    cardThemes: {
      hero: 'bg-gradient-to-br from-pink-100 via-rose-50 to-emerald-100 border-2 border-pink-300/80',
      tower: 'bg-gradient-to-b from-emerald-100 via-teal-50 to-emerald-50 border-2 border-emerald-300/80',
      stat: 'bg-gradient-to-br from-pink-100 to-pink-50 border-2 border-pink-300/80',
      chip: 'bg-gradient-to-br from-teal-100 to-teal-50 border-2 border-teal-300/80',
      memo: 'bg-emerald-100 border-2 border-emerald-300 text-emerald-950',
      progress: 'bg-gradient-to-br from-emerald-100 to-teal-50 border-2 border-emerald-300',
      tool: 'bg-gradient-to-br from-pink-100 to-rose-50 border-2 border-pink-300'
    }
  },
  {
    id: 'cyber-dark-studio',
    name: '⚡ Cyber Neon & Studio Dark',
    description: 'Ardesia notturna, viola neon, ciano elettrico e smeraldo brillante',
    previewColors: ['#0f172a', '#a855f7', '#06b6d4', '#10b981'],
    cardThemes: {
      hero: 'bg-slate-900 text-slate-100 border-2 border-purple-500/60 shadow-purple-950/40',
      tower: 'bg-slate-900 text-slate-100 border-2 border-cyan-500/60 shadow-cyan-950/40',
      stat: 'bg-slate-900 text-slate-100 border-2 border-amber-500/60 shadow-amber-950/40',
      chip: 'bg-slate-900 text-slate-100 border-2 border-emerald-500/60 shadow-emerald-950/40',
      memo: 'bg-slate-800 text-amber-300 border-2 border-amber-400',
      progress: 'bg-slate-900 text-slate-100 border-2 border-emerald-500/60',
      tool: 'bg-slate-950 text-slate-100 border-2 border-slate-700'
    }
  },
  {
    id: 'cobalt-lemon-sunshine',
    name: '🌊 Cobalt & Lemon Sunshine',
    description: 'Blu cobalto oceanico ad alto contrasto, giallo limone e bianco',
    previewColors: ['#2563eb', '#eab308', '#dbeafe', '#fef9c3'],
    cardThemes: {
      hero: 'bg-gradient-to-br from-blue-100 via-sky-50 to-yellow-100 border-2 border-blue-300/80',
      tower: 'bg-gradient-to-b from-blue-100 via-blue-50 to-indigo-100 border-2 border-blue-300/80',
      stat: 'bg-gradient-to-br from-yellow-100 to-amber-50 border-2 border-yellow-300/80',
      chip: 'bg-gradient-to-br from-sky-100 to-sky-50 border-2 border-sky-300/80',
      memo: 'bg-yellow-200 border-2 border-yellow-400 text-yellow-950',
      progress: 'bg-gradient-to-br from-blue-100 to-sky-50 border-2 border-blue-300',
      tool: 'bg-gradient-to-br from-yellow-100 to-amber-50 border-2 border-yellow-300'
    }
  },
  {
    id: 'lavender-dream',
    name: '🔮 Dreamy Lavender & Lilla',
    description: 'Violetto pastello, ametista, pervinca e rosa cipria etereo',
    previewColors: ['#a855f7', '#818cf8', '#e9d5ff', '#ede9fe'],
    cardThemes: {
      hero: 'bg-gradient-to-br from-purple-100 via-violet-50 to-indigo-100 border-2 border-purple-300/80',
      tower: 'bg-gradient-to-b from-violet-100 via-purple-50 to-pink-100 border-2 border-violet-300/80',
      stat: 'bg-gradient-to-br from-purple-100 to-violet-50 border-2 border-purple-300/80',
      chip: 'bg-gradient-to-br from-indigo-100 to-indigo-50 border-2 border-indigo-300/80',
      memo: 'bg-purple-200 border-2 border-purple-400 text-purple-950',
      progress: 'bg-gradient-to-br from-violet-100 to-purple-50 border-2 border-violet-300',
      tool: 'bg-gradient-to-br from-pink-100 to-purple-50 border-2 border-pink-300'
    }
  },
  {
    id: 'kraft-editorial',
    name: '📜 Editorial Kraft & Taccuino',
    description: 'Carta da pacco kraft, avorio caldo, inchiostro ebano e accenti ruggine',
    previewColors: ['#78350f', '#d97706', '#fef3c7', '#f5ebe0'],
    cardThemes: {
      hero: 'bg-[#f6eee3] border-2 border-[#d5c3aa] text-[#2c221a]',
      tower: 'bg-[#faf4ec] border-2 border-[#dfd2be] text-[#2c221a]',
      stat: 'bg-[#f4ebd9] border-2 border-[#cbb698] text-[#2c221a]',
      chip: 'bg-[#faf3e8] border-2 border-[#dfd1bd] text-[#2c221a]',
      memo: 'bg-[#fef9c3] border-2 border-[#eab308] text-amber-950',
      progress: 'bg-[#f2e7d5] border-2 border-[#cbb698] text-[#2c221a]',
      tool: 'bg-[#ede0ce] border-2 border-[#c0aa8e] text-[#2c221a]'
    }
  }
];

/**
 * Applica i dati del profilo e del personal branding all'HTML
 */
export function applyProfileToHtml(html: string, profile: ProfileData): string {
  let updated = html;

  // 1. Aggiorna Titolo Principale nell'Hero Slot
  const heroTitleRegex = /<h2[^>]*class="[^"]*font-black[^"]*"[^>]*>[\s\S]*?<\/h2>/i;
  if (heroTitleRegex.test(updated)) {
    updated = updated.replace(heroTitleRegex, `<h2 class="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">\n          ${profile.emoji} ${profile.title}\n        </h2>`);
  }

  // 2. Aggiorna Nome & Badge Superiore
  const badgeRegex = /(<span[^>]*class="[^"]*bg-purple-700[^"]*"[^>]*>).*?(<\/span>)/i;
  if (badgeRegex.test(updated)) {
    updated = updated.replace(badgeRegex, `$1★ ${profile.name.toUpperCase()} · ${profile.role.toUpperCase()}$2`);
  }

  // 3. Aggiorna Bio / Descrizione
  const bioRegex = /(<p[^>]*class="[^"]*text-slate-600[^"]*"[^>]*>).*?(<\/p>)/i;
  if (bioRegex.test(updated)) {
    updated = updated.replace(bioRegex, `$1${profile.bio}$2`);
  }

  // 4. Aggiorna Tag
  if (profile.tagOne) {
    updated = updated.replace(/#Tag Uno|#SviluppoWeb|#FrontendDev/gi, profile.tagOne.startsWith('#') ? profile.tagOne : `#${profile.tagOne}`);
  }
  if (profile.tagTwo) {
    updated = updated.replace(/#Tag Due|#DesignSystem|#BentoUI/gi, profile.tagTwo.startsWith('#') ? profile.tagTwo : `#${profile.tagTwo}`);
  }
  if (profile.tagThree) {
    updated = updated.replace(/#Tag Tre|#TailwindCSS|#ReactJS/gi, profile.tagThree.startsWith('#') ? profile.tagThree : `#${profile.tagThree}`);
  }

  return updated;
}

/**
 * Applica la configurazione della griglia (colonne, gap, rowHeight, bordi, raggio)
 */
export function applyGridConfigToHtml(html: string, config: GridConfig): string {
  let updated = html;

  // 1. Colonne Desktop
  const gridColClass = `lg:grid-cols-${config.columns}`;
  updated = updated.replace(/lg:grid-cols-[23456]/g, gridColClass);
  if (!updated.includes(`lg:grid-cols-${config.columns}`)) {
    updated = updated.replace(/grid-cols-1\s+sm:grid-cols-2(\s+lg:grid-cols-\d)?/g, `grid-cols-1 sm:grid-cols-2 ${gridColClass}`);
  }

  // 2. Altezza Righe
  if (config.rowHeight !== 'auto') {
    updated = updated.replace(/auto-rows-\[[^\]]+\]/g, `auto-rows-[${config.rowHeight}]`);
  } else {
    updated = updated.replace(/auto-rows-\[[^\]]+\]/g, 'auto-rows-auto');
  }

  // 3. Gap
  updated = updated
    .replace(/gap-2\b/g, config.gap)
    .replace(/gap-3\b/g, config.gap)
    .replace(/gap-4\b/g, config.gap)
    .replace(/gap-5\b/g, config.gap)
    .replace(/gap-6\b/g, config.gap)
    .replace(/gap-7\b/g, config.gap)
    .replace(/gap-8\b/g, config.gap)
    .replace(/gap-\d+\s+sm:gap-\d+/g, config.gap);

  // 4. Border Radius
  if (config.borderRadius === 'sharp') {
    updated = updated
      .replace(/rounded-\[2rem\]/g, 'rounded-lg')
      .replace(/rounded-3xl/g, 'rounded-lg')
      .replace(/rounded-2xl/g, 'rounded-lg')
      .replace(/rounded-tr-lg/g, '')
      .replace(/rounded-tl-sm/g, '')
      .replace(/rounded-br-lg/g, '')
      .replace(/rounded-bl-lg/g, '');
  } else if (config.borderRadius === 'medium') {
    updated = updated
      .replace(/rounded-\[2rem\]/g, 'rounded-2xl')
      .replace(/rounded-3xl/g, 'rounded-2xl')
      .replace(/rounded-lg/g, 'rounded-2xl');
  } else if (config.borderRadius === 'organic') {
    updated = updated
      .replace(/rounded-lg/g, 'rounded-3xl')
      .replace(/rounded-2xl/g, 'rounded-3xl')
      .replace(/rounded-\[2rem\]/g, 'rounded-3xl');
  } else if (config.borderRadius === 'asymmetric') {
    updated = updated
      .replace(/rounded-lg/g, 'rounded-[2rem] rounded-tr-lg')
      .replace(/rounded-2xl/g, 'rounded-[2rem] rounded-tl-lg')
      .replace(/rounded-3xl/g, 'rounded-[2rem] rounded-br-lg');
  }

  // 5. Border Style
  if (config.borderStyle === 'none') {
    updated = updated.replace(/border-2\b|border-3\b|border\b/g, 'border-0');
  } else if (config.borderStyle === 'thin') {
    updated = updated.replace(/border-2\b|border-3\b|border-0\b/g, 'border');
  } else if (config.borderStyle === 'solid2') {
    updated = updated.replace(/border\b|border-3\b|border-0\b/g, 'border-2');
  } else if (config.borderStyle === 'neobrutal') {
    updated = updated
      .replace(/border-2\b|border\b|border-0\b/g, 'border-3 border-slate-900')
      .replace(/shadow-lg|shadow-md/g, 'shadow-[4px_4px_0px_rgba(0,0,0,1)]');
  } else if (config.borderStyle === 'dashed') {
    updated = updated.replace(/border-2\b|border\b/g, 'border-2 border-dashed');
  }

  // 6. Inclinazione Caos
  if (config.chaosLevel === 'none') {
    updated = updated
      .replace(/-rotate-1\b|-rotate-2\b|-rotate-3\b|rotate-1\b|rotate-2\b|rotate-3\b/g, 'rotate-0');
  } else if (config.chaosLevel === 'subtle') {
    updated = updated
      .replace(/-rotate-3\b/g, '-rotate-1')
      .replace(/rotate-3\b/g, 'rotate-1')
      .replace(/-rotate-2\b/g, '-rotate-1')
      .replace(/rotate-2\b/g, 'rotate-1');
  } else if (config.chaosLevel === 'vibrant') {
    updated = updated
      .replace(/rotate-0\b/g, '-rotate-1')
      .replace(/-rotate-1\b/g, '-rotate-2')
      .replace(/rotate-1\b/g, 'rotate-2');
  } else if (config.chaosLevel === 'max') {
    updated = updated
      .replace(/rotate-0\b/g, 'rotate-2')
      .replace(/-rotate-1\b/g, '-rotate-3')
      .replace(/rotate-1\b/g, 'rotate-3');
  }

  return updated;
}

/**
 * Applica una palette di colori globale a tutto il Bento
 */
export function applyPaletteToHtml(html: string, paletteId: string): string {
  const palette = COLOR_PALETTES.find(p => p.id === paletteId);
  if (!palette) return html;

  let updated = html;

  // Sostituisce i gradienti principali dei blocchi
  // Hero
  updated = updated.replace(/bg-gradient-to-br\s+from-rose-100\s+via-rose-50\s+to-orange-100\s+border-2\s+border-rose-300\/80/g, palette.cardThemes.hero);
  // Tower
  updated = updated.replace(/bg-gradient-to-b\s+from-sky-100\s+via-sky-50\s+to-indigo-100\s+border-2\s+border-sky-300\/80/g, palette.cardThemes.tower);
  // Stat
  updated = updated.replace(/bg-gradient-to-br\s+from-amber-100\s+to-amber-50\s+border-2\s+border-amber-300\/80/g, palette.cardThemes.stat);
  // Chip
  updated = updated.replace(/bg-gradient-to-br\s+from-purple-100\s+to-purple-50\s+border-2\s+border-purple-300\/80/g, palette.cardThemes.chip);

  return updated;
}

/**
 * Aggiunge un nuovo blocco / card al Bento
 */
export function addNewCardToBento(html: string, cardType: string, customTitle?: string): string {
  let newCardHtml = '';

  switch (cardType) {
    case 'sticky-memo':
      newCardHtml = `
    <!-- NUOVA CARD: MEMO STICKY NOTE -->
    <div class="relative col-span-1 sm:col-span-2 row-span-1 p-5 bg-yellow-200 border-2 border-yellow-400 rounded-3xl rounded-tl-sm shadow-md shadow-yellow-900/10 -rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div class="absolute -top-3 left-6 text-xl filter drop-shadow-sm select-none">📌</div>
      <div class="flex items-center justify-between pl-6">
        <span class="text-[10px] font-black text-yellow-900 tracking-wider uppercase">NUOVO MEMO</span>
        <span class="text-[10px] bg-yellow-300 text-yellow-900 font-bold px-2 py-0.5 rounded">Nota Personale</span>
      </div>
      <div class="mt-2">
        <h4 class="text-sm sm:text-base font-black text-yellow-950">${customTitle || 'Appunto da Ricordare'}</h4>
        <p class="text-xs text-yellow-900 font-medium mt-0.5">Scrivi qui un appunto veloce, una regola o una lista di cose da fare.</p>
      </div>
    </div>`;
      break;

    case 'stat-counter':
      newCardHtml = `
    <!-- NUOVA CARD: STAT RAPIDA -->
    <div class="relative col-span-1 row-span-1 p-5 bg-gradient-to-br from-amber-100 to-amber-50 border-2 border-amber-300/80 rounded-3xl rounded-br-lg shadow-md shadow-amber-900/5 rotate-2 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black text-amber-800 uppercase tracking-wider">STATISTICA</span>
        <span class="text-lg">🔥</span>
      </div>
      <div class="my-1">
        <div class="text-3xl font-black text-amber-950 tracking-tight">100%</div>
        <p class="text-[11px] text-amber-800 font-semibold">${customTitle || 'Obiettivo Raggiunto'}</p>
      </div>
    </div>`;
      break;

    case 'terminal-box':
      newCardHtml = `
    <!-- NUOVA CARD: TERMINALE CODER -->
    <div class="relative col-span-1 sm:col-span-2 row-span-1 p-5 bg-slate-900 text-slate-100 border-2 border-slate-700 rounded-3xl shadow-lg -rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between font-mono">
      <div class="flex items-center justify-between border-b border-slate-800 pb-2">
        <div class="flex gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
        </div>
        <span class="text-[9px] text-slate-400 font-bold uppercase">TERMINAL · ${customTitle || 'DEV BOX'}</span>
      </div>
      <div class="text-[11px] my-2 text-emerald-400">
        <span class="text-rose-400 font-bold">$</span> npm run build --personal
      </div>
      <div class="text-[10px] text-slate-400 flex items-center justify-between">
        <span>Status: Ready</span>
        <span class="animate-pulse">█</span>
      </div>
    </div>`;
      break;

    case 'progress-goal':
      newCardHtml = `
    <!-- NUOVA CARD: PROGRESS BAR -->
    <div class="relative col-span-1 row-span-1 p-5 bg-gradient-to-br from-emerald-100 to-teal-50 border-2 border-emerald-300 rounded-3xl shadow-md rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black text-emerald-800 uppercase tracking-wider">PROGRESSO</span>
        <span class="text-xs font-black text-emerald-900">80%</span>
      </div>
      <div class="w-full bg-emerald-200 rounded-full h-3 overflow-hidden my-2">
        <div class="bg-emerald-600 h-full rounded-full w-[80%]"></div>
      </div>
      <p class="text-[10px] text-emerald-800 font-bold">${customTitle || 'Avanzamento Progetto'}</p>
    </div>`;
      break;

    case 'quote-card':
      newCardHtml = `
    <!-- NUOVA CARD: CITAZIONE & MOTTO -->
    <div class="relative col-span-1 sm:col-span-2 row-span-1 p-6 bg-gradient-to-r from-violet-100 via-purple-50 to-pink-100 border-2 border-purple-300 rounded-3xl shadow-md rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <span class="text-[10px] font-black text-purple-800 uppercase tracking-wider">💭 MOTTO PERSONALE</span>
      <blockquote class="text-sm sm:text-base font-black text-purple-950 italic my-1">
        "${customTitle || 'Costruisci con passione e cura ogni singolo pixel.'}"
      </blockquote>
      <span class="text-xs text-purple-700 font-bold self-end">— Manifesto Personale</span>
    </div>`;
      break;

    default:
      newCardHtml = `
    <!-- NUOVA CARD GENERICA -->
    <div class="relative col-span-1 row-span-1 p-5 bg-gradient-to-br from-rose-100 to-orange-50 border-2 border-rose-300 rounded-3xl shadow-md rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black text-rose-800 uppercase tracking-wider">NUOVO SLOT</span>
        <span class="text-lg">✨</span>
      </div>
      <h4 class="text-sm font-black text-slate-900">${customTitle || 'Nuova Risorsa'}</h4>
      <p class="text-xs text-slate-600 font-medium">Contenuto personalizzato</p>
    </div>`;
  }

  // Trova l'ultimo </div> della griglia (prima della chiusura del container)
  const lastGridDivIndex = html.lastIndexOf('</div>\n\n</div>') !== -1 
    ? html.lastIndexOf('</div>\n\n</div>')
    : html.lastIndexOf('</div>');

  if (lastGridDivIndex !== -1) {
    return html.slice(0, lastGridDivIndex) + '\n' + newCardHtml + '\n  ' + html.slice(lastGridDivIndex);
  }

  return html + '\n' + newCardHtml;
}

/**
 * Aggiorna il font di base nel CSS
 */
export function applyFontToCss(css: string, font: 'sans' | 'serif' | 'mono' | 'rounded'): string {
  let fontSnippet = '';
  switch (font) {
    case 'serif':
      fontSnippet = `font-family: 'Playfair Display', Georgia, Cambria, serif;`;
      break;
    case 'mono':
      fontSnippet = `font-family: 'JetBrains Mono', 'Fira Code', Menlo, monospace;`;
      break;
    case 'rounded':
      fontSnippet = `font-family: 'Plus Jakarta Sans', 'Nunito', system-ui, sans-serif;`;
      break;
    case 'sans':
    default:
      fontSnippet = `font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;`;
  }

  let updated = css;
  if (/font-family:\s*[^;]+;/i.test(updated)) {
    updated = updated.replace(/font-family:\s*[^;]+;/i, fontSnippet);
  } else {
    updated = `body {\n  ${fontSnippet}\n}\n\n` + updated;
  }
  return updated;
}
