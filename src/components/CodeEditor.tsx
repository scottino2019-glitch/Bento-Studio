import React, { useRef, useState } from 'react';
import { EditorTab } from '../types';
import { 
  Code2, 
  WrapText, 
  Sparkles, 
  FileCode, 
  Trash2, 
  LayoutGrid, 
  Plus, 
  Copy, 
  Check 
} from 'lucide-react';

interface CodeEditorProps {
  activeTab: EditorTab;
  setActiveTab: (tab: EditorTab) => void;
  htmlCode: string;
  cssCode: string;
  onUpdateHtml: (newHtml: string) => void;
  onUpdateCss: (newCss: string) => void;
  onOpenSnippets: () => void;
  onClearCanvas: () => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  activeTab,
  setActiveTab,
  htmlCode,
  cssCode,
  onUpdateHtml,
  onUpdateCss,
  onOpenSnippets,
  onClearCanvas
}) => {
  const [wordWrap, setWordWrap] = useState(true);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentCode = activeTab === 'html' ? htmlCode : cssCode;
  const currentHandler = activeTab === 'html' ? onUpdateHtml : onUpdateCss;
  const lineCount = currentCode.split('\n').length;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      const newValue = currentCode.substring(0, start) + '  ' + currentCode.substring(end);
      currentHandler(newValue);

      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 border-r border-slate-800">
      
      {/* Barra superiore schede Editor */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-950 border-b border-slate-800 select-none">
        
        {/* Switch Schede HTML / CSS */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab('html')}
            className={`px-3 py-1 text-xs font-bold rounded-md flex items-center gap-1.5 transition-all ${
              activeTab === 'html' 
                ? 'bg-amber-500 text-slate-950 shadow-sm font-black' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-900"></span>
            <span>HTML</span>
          </button>

          <button
            onClick={() => setActiveTab('css')}
            className={`px-3 py-1 text-xs font-bold rounded-md flex items-center gap-1.5 transition-all ${
              activeTab === 'css' 
                ? 'bg-amber-500 text-slate-950 shadow-sm font-black' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-sky-400"></span>
            <span>CSS</span>
          </button>
        </div>

        {/* Pulsanti Rapidi Costruttore Snippet */}
        <div className="flex items-center gap-1.5">
          {/* Apri Libreria Pezzi */}
          <button
            onClick={onOpenSnippets}
            className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 rounded-lg text-xs font-black shadow-sm transition-all"
            title="Apri catalogo dei pezzi (Card, Grid, Hero, Media, Header)"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Scegli Pezzi & Snippet</span>
          </button>

          {/* Svuota / Foglio Bianco */}
          <button
            onClick={onClearCanvas}
            className="flex items-center gap-1 px-2 py-1 bg-slate-900 hover:bg-rose-950/40 hover:border-rose-700/50 text-slate-400 hover:text-rose-300 rounded-lg text-xs font-semibold border border-slate-800 transition-colors"
            title="Inizia da foglio bianco / griglia vuota"
          >
            <FileCode className="w-3.5 h-3.5 text-slate-400 hover:text-rose-300" />
            <span className="hidden sm:inline">Foglio Bianco</span>
          </button>

          {/* Wrap */}
          <button
            onClick={() => setWordWrap(!wordWrap)}
            className={`p-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 transition-colors ${
              wordWrap 
                ? 'bg-slate-800 border-slate-700 text-amber-300' 
                : 'bg-transparent border-transparent text-slate-400 hover:text-white'
            }`}
            title="A capo automatico (Word Wrap)"
          >
            <WrapText className="w-3.5 h-3.5" />
          </button>

          {/* Copia */}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Copia codice negli appunti"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

      </div>

      {/* Area di Testo Editor con Numeri di Riga */}
      <div className="flex-1 relative flex overflow-hidden font-mono text-[13px] leading-[1.6]">
        
        {/* Numeri di riga */}
        <div className="w-10 bg-slate-950 text-slate-600 select-none py-3 text-right pr-2 font-mono text-[12px] border-r border-slate-800/80 overflow-hidden shrink-0">
          {Array.from({ length: Math.min(lineCount, 600) }).map((_, idx) => (
            <div key={idx} className="h-[20.8px] leading-[20.8px]">
              {idx + 1}
            </div>
          ))}
        </div>

        {/* Textarea del Codice */}
        <div className="flex-1 relative h-full bg-slate-900">
          <textarea
            ref={textareaRef}
            value={currentCode}
            onChange={(e) => currentHandler(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className={`w-full h-full bg-slate-900 text-slate-100 p-3 outline-none resize-none font-mono text-[13px] leading-[20.8px] selection:bg-amber-500/40 ${
              wordWrap ? 'whitespace-pre-wrap' : 'whitespace-pre overflow-x-auto'
            }`}
            placeholder={`Incolla o inserisci i tuoi pezzi ${activeTab.toUpperCase()} qui...`}
          />
        </div>
      </div>

      {/* Footer Stato Editor */}
      <div className="px-4 py-1.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono select-none">
        <span className="flex items-center gap-1.5">
          <Code2 className="w-3.5 h-3.5 text-amber-400" />
          <span>Editor {activeTab.toUpperCase()} · Monta i pezzi e guarda il risultato a destra</span>
        </span>
        <span>{currentCode.length} caratteri · {lineCount} righe</span>
      </div>

    </div>
  );
};
