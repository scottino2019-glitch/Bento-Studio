import React, { useState } from 'react';
import { Download, Copy, Check, X, FileCode, CheckCircle, Code2, Globe } from 'lucide-react';
import { generateStandaloneHtml, downloadFile } from '../utils/htmlGenerator';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  htmlCode: string;
  cssCode: string;
  templateName: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  htmlCode,
  cssCode,
  templateName
}) => {
  const [copiedType, setCopiedType] = useState<'all' | 'html' | 'css' | null>(null);

  if (!isOpen) return null;

  const standaloneHtml = generateStandaloneHtml(htmlCode, cssCode, `${templateName} - Bento Studio`);

  const handleCopy = (type: 'all' | 'html' | 'css') => {
    let contentToCopy = standaloneHtml;
    if (type === 'html') contentToCopy = htmlCode;
    if (type === 'css') contentToCopy = cssCode;

    navigator.clipboard.writeText(contentToCopy);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleDownload = () => {
    const filename = `${templateName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-bento.html`;
    downloadFile(standaloneHtml, filename);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white border-2 border-black w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b-2 border-black bg-[#F2F2F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black border border-black flex items-center justify-center shadow-[2px_2px_0px_0px_#000]">
              <Download className="w-4 h-4 text-[#BCF144]" />
            </div>
            <div>
              <h2 className="text-base font-black text-black uppercase tracking-tight flex items-center gap-2">
                <span>Esporta Bento HTML Standalone</span>
                <span className="text-[9px] px-2 py-0.5 bg-[#BCF144] text-black border border-black font-mono font-black uppercase">
                  Zero Dipendenze
                </span>
              </h2>
              <p className="text-xs font-medium text-zinc-600">File HTML completo, portatile e pronto all'uso con CSS integrato</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-white hover:bg-black hover:text-white border-2 border-black text-black transition-all shadow-[2px_2px_0px_0px_#000]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 bg-[#FAFAFA]">
          
          {/* Quick Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white border-2 border-black shadow-[3px_3px_0px_0px_#000]">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-black mb-0.5">Scarica file .html pronto per il browser</div>
              <div className="text-[11px] font-medium text-zinc-600">Include struttura semantica, meta viewport e stili CSS in un unico file.</div>
            </div>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#BCF144] hover:bg-black hover:text-white text-black font-black text-xs uppercase tracking-widest border-2 border-black transition-all shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              <Download className="w-4 h-4" />
              <span>Scarica .HTML Standalone</span>
            </button>
          </div>

          {/* Copy Buttons Row */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleCopy('all')}
              className="flex-1 min-w-[160px] py-2 px-3 bg-black hover:bg-zinc-800 text-white border-2 border-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
            >
              {copiedType === 'all' ? (
                <>
                  <Check className="w-4 h-4 text-[#BCF144]" />
                  <span className="text-[#BCF144]">HTML Completo Copiato!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#BCF144]" />
                  <span>Copia HTML Standalone</span>
                </>
              )}
            </button>

            <button
              onClick={() => handleCopy('css')}
              className="py-2 px-3 bg-white hover:bg-black hover:text-white text-black border-2 border-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
            >
              {copiedType === 'css' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-black" />
                  <span className="font-black">CSS Copiato!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-black" />
                  <span>Copia Solo CSS</span>
                </>
              )}
            </button>

            <button
              onClick={() => handleCopy('html')}
              className="py-2 px-3 bg-white hover:bg-black hover:text-white text-black border-2 border-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
            >
              {copiedType === 'html' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-black" />
                  <span className="font-black">HTML Copiato!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-black" />
                  <span>Copia Solo HTML Body</span>
                </>
              )}
            </button>
          </div>

          {/* Standalone Code Preview Box */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-black font-black uppercase tracking-wider px-1">
              <span className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-[#FF5F00]" />
                <span>Anteprima Codice Sorgente Standalone</span>
              </span>
              <span className="font-mono text-[11px] text-zinc-600 font-bold">
                {standaloneHtml.length} CHARS
              </span>
            </div>
            
            <div className="relative">
              <pre className="bg-[#141414] border-2 border-black p-4 text-[12px] font-mono text-[#F2F2F2] overflow-auto max-h-72 leading-relaxed selection:bg-[#BCF144] selection:text-black">
                {standaloneHtml}
              </pre>
            </div>
          </div>

          {/* Usage Instructions Card */}
          <div className="p-4 bg-white border-2 border-black text-xs space-y-2 text-zinc-700 shadow-[2px_2px_0px_0px_#000]">
            <div className="font-black uppercase tracking-wider text-black flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#FF5F00]" />
              <span>Come utilizzare questo file:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-[11px] leading-relaxed font-sans">
              <li><strong>Doppio click sul file .html:</strong> si apre immediatamente in qualsiasi browser (Chrome, Safari, Edge, Firefox) anche offline.</li>
              <li><strong>Nel tuo sito o CMS:</strong> incolla il tag <code className="bg-zinc-100 text-black px-1 border border-black font-mono font-bold">&lt;style&gt;</code> nell'header e il markup Bento nel corpo della pagina.</li>
              <li><strong>In React / Next.js / Astro:</strong> puoi convertire le classi o importare il CSS direttamente nel tuo componente.</li>
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t-2 border-black bg-white flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-black hover:bg-zinc-800 text-white font-black uppercase tracking-widest text-xs border-2 border-black transition-all shadow-[2px_2px_0px_0px_#000]"
          >
            Chiudi
          </button>
        </div>

      </div>
    </div>
  );
};
