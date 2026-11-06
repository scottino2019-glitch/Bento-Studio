import React, { useState } from 'react';
import { BentoTemplate, EditorTab, ViewportMode, CodeSnippet, BackgroundPreset } from './types';
import { BENTO_TEMPLATES } from './data/templates';
import { Header } from './components/Header';
import { CodeEditor } from './components/CodeEditor';
import { LivePreview } from './components/LivePreview';
import { SnippetDrawer } from './components/SnippetDrawer';
import { BackgroundsModal } from './components/BackgroundsModal';
import { generateStandaloneHtml, downloadFile } from './utils/htmlGenerator';

const BLANK_CANVAS_HTML = `<!-- CANVAS BENTO MODULARE -->
<div class="min-h-screen font-sans p-4 sm:p-8 flex flex-col items-center">
  <div class="w-full max-w-6xl space-y-6">
    
    <!-- 🏗️ GRIGLIA BENTO (Inserisci i tuoi pezzi qui dentro!) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[160px] gap-5">
      
      <!-- Inserisci qui le tue Card, Hero, Frame o Video dal pulsante '+ Scegli Pezzi & Snippet'! -->
      
    </div>

  </div>
</div>`;

const BLANK_CANVAS_CSS = `/* Stile Base */
body {
  margin: 0;
  padding: 0;
  background-color: #f7f4ed;
  background-image: radial-gradient(#292524 1.1px, transparent 1.1px);
  background-size: 22px 22px;
  color: #1c1917;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Transizioni fluide */
* {
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}`;

export default function App() {
  // Template iniziale
  const [currentTemplate, setCurrentTemplate] = useState<BentoTemplate>(BENTO_TEMPLATES[0]);

  // Stato codice HTML e CSS
  const [activeTab, setActiveTab] = useState<EditorTab>('html');
  const [htmlCode, setHtmlCode] = useState<string>(BENTO_TEMPLATES[0].html);
  const [cssCode, setCssCode] = useState<string>(BENTO_TEMPLATES[0].css);

  // Modalità di visualizzazione
  const [viewportMode, setViewportMode] = useState<ViewportMode>('responsive');

  // Modali Snippet e Sfondi
  const [isSnippetsOpen, setIsSnippetsOpen] = useState(false);
  const [isBackgroundsOpen, setIsBackgroundsOpen] = useState(false);

  // Selezione nuovo template di esempio
  const handleSelectTemplate = (template: BentoTemplate) => {
    setCurrentTemplate(template);
    setHtmlCode(template.html);
    setCssCode(template.css);
  };

  // Reset al template corrente
  const handleResetToTemplate = () => {
    setHtmlCode(currentTemplate.html);
    setCssCode(currentTemplate.css);
  };

  // Svuota e inizia da Foglio Bianco
  const handleClearCanvas = () => {
    setHtmlCode(BLANK_CANVAS_HTML);
    setCssCode(BLANK_CANVAS_CSS);
    setActiveTab('html');
  };

  // Inserimento Snippet nell'Editor in modo intelligente
  const handleInsertSnippet = (snippet: CodeSnippet) => {
    if (snippet.type === 'html') {
      setActiveTab('html');
      let updated = htmlCode;

      // 1. Se è un Header, sostituisci l'header esistente o inseriscilo prima della griglia
      if (snippet.category.includes('Header') || snippet.title.includes('Header') || snippet.id.includes('header')) {
        if (updated.includes('<header') && updated.includes('</header>')) {
          const headerRegex = /<!--[\s\S]*?HEADER[\s\S]*?-->\s*<header[\s\S]*?<\/header>|<header[\s\S]*?<\/header>/i;
          updated = updated.replace(headerRegex, snippet.code);
        } else if (updated.includes('<div class="grid')) {
          const gridIdx = updated.indexOf('<div class="grid');
          updated = updated.substring(0, gridIdx) + `${snippet.code}\n\n    ` + updated.substring(gridIdx);
        } else {
          updated = snippet.code + '\n\n' + updated;
        }
      }
      // 2. Se è un Footer, inseriscilo prima dell'ultimo </div> del container o sostituisci il footer esistente
      else if (snippet.category.includes('Footer')) {
        if (updated.includes('<footer') && updated.includes('</footer>')) {
          const footerRegex = /<!--[\s\S]*?FOOTER[\s\S]*?-->\s*<footer[\s\S]*?<\/footer>|<footer[\s\S]*?<\/footer>/i;
          updated = updated.replace(footerRegex, snippet.code);
        } else if (updated.includes('</div>\n</div>')) {
          const lastIdx = updated.lastIndexOf('</div>');
          updated = updated.substring(0, lastIdx) + `\n  ${snippet.code}\n` + updated.substring(lastIdx);
        } else {
          updated = updated + '\n\n' + snippet.code;
        }
      }
      // 3. Se è una Card o elemento griglia, inseriscilo dentro al placeholder della griglia se presente
      else if (updated.includes('<!-- Inserisci qui le tue Card') || updated.includes('<!-- Inserisci qui le tue card')) {
        const placeholderRegex = /<!--\s*Inserisci qui le tue [^>]*-->/i;
        updated = updated.replace(placeholderRegex, `${snippet.code}\n      <!-- Inserisci qui un altro pezzo -->`);
      }
      // 4. Oppure inseriscilo prima della chiusura della griglia
      else if (updated.includes('auto-rows-')) {
        if (updated.includes('</div>\n\n    <!-- 3. FOOTER') || updated.includes('</div>\n\n    <!-- FOOTER')) {
          const marker = updated.includes('</div>\n\n    <!-- 3. FOOTER') ? '</div>\n\n    <!-- 3. FOOTER' : '</div>\n\n    <!-- FOOTER';
          const idx = updated.indexOf(marker);
          updated = updated.substring(0, idx) + `\n      ${snippet.code}\n    ` + updated.substring(idx);
        } else if (updated.includes('</div>\n\n  </div>')) {
          const gridCloseIdx = updated.indexOf('</div>\n\n  </div>');
          updated = updated.substring(0, gridCloseIdx) + `  ${snippet.code}\n    ` + updated.substring(gridCloseIdx);
        } else {
          updated = updated + '\n\n' + snippet.code;
        }
      }
      // 5. Fallback: accoda in modo pulito
      else {
        updated = updated + '\n\n' + snippet.code;
      }

      setHtmlCode(updated);
    } else {
      setActiveTab('css');
      setCssCode(prev => prev + '\n\n' + snippet.code);
    }
  };

  // Applicazione Sfondo pulita nel CSS
  const handleApplyBackground = (preset: BackgroundPreset) => {
    setActiveTab('css');
    let updated = cssCode;
    const bodyRegex = /body\s*\{[^}]*\}/gi;
    if (bodyRegex.test(updated)) {
      updated = updated.replace(bodyRegex, preset.cssSnippet);
    } else {
      updated = preset.cssSnippet + '\n\n' + updated;
    }
    setCssCode(updated);
  };

  // Copia codice HTML standalone con CSS incluso
  const handleCopyAll = () => {
    const fullHtml = generateStandaloneHtml(htmlCode, cssCode, `${currentTemplate.name}`);
    navigator.clipboard.writeText(fullHtml).catch(() => {});
  };

  // Download file .html
  const handleDownloadHtml = () => {
    const fullHtml = generateStandaloneHtml(htmlCode, cssCode, `${currentTemplate.name}`);
    downloadFile(fullHtml, `${currentTemplate.id}.html`);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 antialiased font-sans">
      
      {/* Header con Selettore Pezzi, Template ed Esportazione */}
      <Header
        currentTemplate={currentTemplate}
        onSelectTemplate={handleSelectTemplate}
        onResetToTemplate={handleResetToTemplate}
        onCopyAll={handleCopyAll}
        onDownloadHtml={handleDownloadHtml}
        onOpenSnippets={() => setIsSnippetsOpen(true)}
        onOpenBackgrounds={() => setIsBackgroundsOpen(true)}
        onClearCanvas={handleClearCanvas}
      />

      {/* Layout Principale a 2 Colonne: Editor a sinistra, Anteprima Live a destra */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* Editor Codice (HTML & CSS) */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full overflow-hidden">
          <CodeEditor
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            htmlCode={htmlCode}
            cssCode={cssCode}
            onUpdateHtml={setHtmlCode}
            onUpdateCss={setCssCode}
            onOpenSnippets={() => setIsSnippetsOpen(true)}
            onClearCanvas={handleClearCanvas}
          />
        </div>

        {/* Anteprima Live in Tempo Reale */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full overflow-hidden">
          <LivePreview
            htmlCode={htmlCode}
            cssCode={cssCode}
            viewportMode={viewportMode}
            onSetViewportMode={setViewportMode}
          />
        </div>

      </main>

      {/* Cassetto / Drawer Libreria Snippet & Pezzi LEGO */}
      <SnippetDrawer
        isOpen={isSnippetsOpen}
        onClose={() => setIsSnippetsOpen(false)}
        onInsertSnippet={handleInsertSnippet}
      />

      {/* Modale Galleria Sfondi */}
      <BackgroundsModal
        isOpen={isBackgroundsOpen}
        onClose={() => setIsBackgroundsOpen(false)}
        onApplyBackground={handleApplyBackground}
      />

    </div>
  );
}
