import { BackgroundPreset } from '../types';

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: 'warm-kraft-dots',
    name: '📜 Warm Kraft & Charcoal Dot (Editoriale Studio)',
    category: 'Minimalista & Studio',
    previewColor: '#f7f4ed',
    description: 'Carta calda studio naturale con micro-puntini antracite, perfetta per post-it, washi tape e card colorate',
    cssSnippet: `body {
  background-color: #f7f4ed;
  background-image: radial-gradient(#292524 1.1px, transparent 1.1px);
  background-size: 22px 22px;
  color: #1c1917;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}`
  },
  {
    id: 'midnight-cyber-glow',
    name: '🌌 Midnight Cyber Glow (Dark Tech & Mesh)',
    category: 'Dark & Modern Tech',
    previewColor: '#0b0f19',
    description: 'Ardesia scura profonda con bagliori mesh indaco, ciano e griglia sottile 28px',
    cssSnippet: `body {
  background-color: #0b0f19;
  background-image: 
    radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.22) 0%, transparent 45%),
    radial-gradient(circle at 85% 75%, rgba(6, 182, 212, 0.18) 0%, transparent 45%),
    radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%),
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 28px 28px, 28px 28px;
  color: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}`
  },
  {
    id: 'blueprint-cad-navy',
    name: '📐 Blueprint CAD Architectural (Blu Tecnico)',
    category: 'Griglie & Architettura',
    previewColor: '#071324',
    description: 'Sfondo blu tecnico ingegneristico con griglia millimetrata a doppio livello e coordinate',
    cssSnippet: `body {
  background-color: #071324;
  background-image: 
    linear-gradient(rgba(56, 189, 248, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.2) 1px, transparent 1px),
    linear-gradient(rgba(56, 189, 248, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.06) 1px, transparent 1px);
  background-size: 80px 80px, 80px 80px, 16px 16px, 16px 16px;
  color: #e0f2fe;
  font-family: "JetBrains Mono", monospace, system-ui;
}`
  },
  {
    id: 'terracotta-sand-editorial',
    name: '🏺 Terracotta & Warm Sand (Studio Creativo)',
    category: 'Minimalista & Studio',
    previewColor: '#fbf8f3',
    description: 'Tonalità sabbia calda naturale con griglia arancio bruciato soffusa per portfolio creativi',
    cssSnippet: `body {
  background-color: #fbf8f3;
  background-image: 
    linear-gradient(rgba(194, 65, 12, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(194, 65, 12, 0.08) 1px, transparent 1px);
  background-size: 26px 26px;
  color: #292524;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}`
  },
  {
    id: 'royal-cobalt-mesh',
    name: '🔷 Royal Cobalt & Electric Indigo',
    category: 'Gradienti & Aura',
    previewColor: '#0f172a',
    description: 'Sfondo blu cobalto profondo con bagliori dinamici per layout tech di grande impatto',
    cssSnippet: `body {
  background-color: #0b1329;
  background-image: 
    radial-gradient(circle at 20% 25%, rgba(59, 130, 246, 0.25) 0%, transparent 45%),
    radial-gradient(circle at 80% 75%, rgba(99, 102, 241, 0.22) 0%, transparent 45%),
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 24px 24px, 24px 24px;
  color: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}`
  },
  {
    id: 'slate-studio-50',
    name: '🏛️ Slate Studio 50 (Neutro Chiaro Professionale)',
    category: 'Minimalista & Studio',
    previewColor: '#f1f5f9',
    description: 'Ardesia chiarissima con micro-griglia 24px ad alto contrasto per visualizzazioni nitide',
    cssSnippet: `body {
  background-color: #f1f5f9;
  background-image: 
    linear-gradient(rgba(100, 116, 139, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(100, 116, 139, 0.12) 1px, transparent 1px);
  background-size: 24px 24px;
  color: #0f172a;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}`
  },
  {
    id: 'deep-sunset-crimson',
    name: '🔥 Dark Crimson & Sunset Amber Mesh',
    category: 'Gradienti & Aura',
    previewColor: '#120b10',
    description: 'Sfondo scuro con luci soffuse color ambra bruciata, rubino e violetto profondo',
    cssSnippet: `body {
  background-color: #120b10;
  background-image: 
    radial-gradient(circle at 10% 15%, rgba(244, 63, 94, 0.22) 0%, transparent 45%),
    radial-gradient(circle at 90% 85%, rgba(245, 158, 11, 0.2) 0%, transparent 45%),
    radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.15) 0%, transparent 50%);
  background-size: 100% 100%;
  color: #fff1f2;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}`
  },
  {
    id: 'stark-white-clean',
    name: '⚪ Stark Minimal White (Zero Distrazioni)',
    category: 'Minimalista & Studio',
    previewColor: '#ffffff',
    description: 'Bianco ottico puro per layout ad alto contrasto e tipografia netta',
    cssSnippet: `body {
  background-color: #ffffff;
  color: #09090b;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}`
  }
];
