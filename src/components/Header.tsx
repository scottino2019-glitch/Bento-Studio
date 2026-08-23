import React, { useState } from 'react';
import { BentoTemplate } from '../types';
import { BENTO_TEMPLATES } from '../data/templates';
import { 
  Copy, 
  Check, 
  Download, 
  RotateCcw, 
  LayoutGrid, 
  ChevronDown,
  Sparkles,
  Palette,
  FileCode,
  Layers
} from 'lucide-react';

interface HeaderProps {
  currentTemplate: BentoTemplate;
  onSelectTemplate: (template: BentoTemplate) => void;
  onResetToTemplate: () => void;
  onCopyAll: () => void;
  onDownloadHtml: () => void;
  onOpenSnippets: () => void;
  onOpenBackgrounds: () => void;
  onClearCanvas: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTemplate,
  onSelectTemplate,
  onResetToTemplate,
  onCopyAll,
  onDownloadHtml,
  onOpenSnippets,
  onOpenBackgrounds,
  onClearCanvas
}) => {
  const [copied, setCopied] = useState(false);
  const [isTemplateMenuOpen, setIsTemplateMenuOpen] = useState(false);

  const handleCopy = () => {
    onCopyAll();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="h-14 bg-slate-950 border-b border-slate-800 px-4 flex items-center justify-between z-30 select-none text-slate-100">
      
      {/* Sinistra: Logo & Titolo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-amber-500/20">
          <Layers className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-black text-white leading-none">Bento Builder Studio</h1>
            <span className="text-[10px] bg-amber-400/20 text-amber-300 font-bold px-1.5 py-0.5 rounded border border-amber-400/30">Modular Snippets</span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">Card, Grid, Header, Hero, Media & Widget componibili</p>
        </div>
      </div>

      {/* Centro: Libreria Pezzi & Layout Base */}
      <div className="flex items-center gap-2">
        {/* Pulsante Principale Snippets */}
        <button
          onClick={onOpenSnippets}
          className="flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 rounded-xl text-xs font-black shadow-md shadow-amber-500/20 transition-all active:scale-98"
          title="Apri libreria snippet per inserire pezzi e card"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>🧩 Libreria Pezzi & Card</span>
        </button>

        {/* Foglio Bianco Rapido */}
        <button
          onClick={onClearCanvas}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold border border-slate-700 transition-colors"
          title="Svuota l'editor e parti da un foglio bianco pulito"
        >
          <FileCode className="w-3.5 h-3.5 text-amber-400" />
          <span>Foglio Bianco</span>
        </button>

        {/* Menu Template Base / Griglie Pronte */}
        <div className="relative">
          <button
            onClick={() => setIsTemplateMenuOpen(!isTemplateMenuOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all hover:border-slate-600 shadow-sm"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400">Esempi:</span>
            <span className="font-bold text-white max-w-[110px] truncate">{currentTemplate.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {isTemplateMenuOpen && (
            <>
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setIsTemplateMenuOpen(false)}
              />
              <div className="absolute top-full mt-1.5 left-1/2 -translate-x-1/2 w-80 bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider px-2 py-1.5 border-b border-slate-800 mb-1">
                  Esempi di Griglie Già Assemblate:
                </div>
                <div className="max-h-80 overflow-y-auto space-y-1">
                  {BENTO_TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.id}
                      onClick={() => {
                        onSelectTemplate(tmpl);
                        setIsTemplateMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex flex-col gap-0.5 border ${
                        currentTemplate.id === tmpl.id
                          ? 'bg-amber-500/20 border-amber-500/50 text-white font-bold'
                          : 'border-transparent text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-300">{tmpl.name}</span>
                        {tmpl.badge && (
                          <span className="text-[9px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700">
                            {tmpl.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400 font-normal line-clamp-1 leading-tight">
                        {tmpl.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Pulsante Sfondi */}
        <button
          onClick={onOpenBackgrounds}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-medium border border-slate-700 transition-colors"
          title="Scegli uno sfondo per il canvas"
        >
          <Palette className="w-3.5 h-3.5 text-slate-400" />
          <span>Sfondo</span>
        </button>
      </div>

      {/* Destra: Esportazione & Copia */}
      <div className="flex items-center gap-2">
        
        {/* Reset */}
        <button
          onClick={onResetToTemplate}
          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          title="Ripristina codice iniziale"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* Copia Codice Standalone */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-bold">Copiato!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>Copia HTML</span>
            </>
          )}
        </button>

        {/* Scarica File .HTML */}
        <button
          onClick={onDownloadHtml}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-black shadow-md shadow-amber-500/20 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Esporta .HTML</span>
        </button>
      </div>

    </header>
  );
};
