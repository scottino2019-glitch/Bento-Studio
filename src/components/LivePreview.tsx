import React, { useRef, useEffect, useState, useMemo } from 'react';
import { ViewportMode } from '../types';
import { Monitor, Tablet, Smartphone, Maximize2, RotateCw, ExternalLink } from 'lucide-react';

interface LivePreviewProps {
  htmlCode: string;
  cssCode: string;
  viewportMode: ViewportMode;
  onSetViewportMode: (mode: ViewportMode) => void;
}

export const LivePreview: React.FC<LivePreviewProps> = ({
  htmlCode,
  cssCode,
  viewportMode,
  onSetViewportMode,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [key, setKey] = useState(0);
  const [debouncedHtml, setDebouncedHtml] = useState(htmlCode);
  const [debouncedCss, setDebouncedCss] = useState(cssCode);

  // Debounce per evitare ricaricamenti pesanti ad ogni singolo tasto
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedHtml(htmlCode);
      setDebouncedCss(cssCode);
    }, 120);

    return () => clearTimeout(timer);
  }, [htmlCode, cssCode]);

  // Generazione del documento completo isolato e sicuro
  const srcDoc = useMemo(() => {
    return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    /* CSS Personalizzato */
    ${debouncedCss || ''}
  </style>
</head>
<body class="min-h-screen antialiased">
  ${debouncedHtml || '<div class="p-8 text-center text-slate-400">Canvas vuoto</div>'}
</body>
</html>`;
  }, [debouncedHtml, debouncedCss]);

  const handleReload = () => {
    setKey(prev => prev + 1);
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleOpenNewTab = () => {
    const blob = new Blob([srcDoc], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  const getViewportWidth = () => {
    switch (viewportMode) {
      case 'desktop': return '1100px';
      case 'tablet': return '768px';
      case 'mobile': return '390px';
      default: return '100%';
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`flex flex-col h-full bg-slate-100 border-l border-slate-200 ${
        isFullscreen ? 'fixed inset-0 z-50 p-0' : ''
      }`}
    >
      {/* Barra superiore dell'anteprima */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-200 select-none">
        
        {/* Titolo e indicatore Live */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wide">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Anteprima Live</span>
          </span>
          <span className="hidden sm:inline text-[11px] text-slate-400 font-medium">
            (Interattiva)
          </span>
        </div>

        {/* Controlli Responsive & Azioni */}
        <div className="flex items-center gap-2">
          
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              onClick={() => onSetViewportMode('responsive')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                viewportMode === 'responsive' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Larghezza Fluida (100%)"
            >
              100%
            </button>
            <button
              onClick={() => onSetViewportMode('desktop')}
              className={`p-1.5 rounded-md transition-all ${
                viewportMode === 'desktop' 
                  ? 'bg-white text-blue-600 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Desktop (1100px)"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onSetViewportMode('tablet')}
              className={`p-1.5 rounded-md transition-all ${
                viewportMode === 'tablet' 
                  ? 'bg-white text-blue-600 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Tablet (768px)"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onSetViewportMode('mobile')}
              className={`p-1.5 rounded-md transition-all ${
                viewportMode === 'mobile' 
                  ? 'bg-white text-blue-600 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Mobile (390px)"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleReload}
            className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
            title="Ricarica Anteprima"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleOpenNewTab}
            className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors hidden sm:block"
            title="Apri in nuova scheda"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleToggleFullscreen}
            className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
            title="Schermo Intero"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Area Viewport del Canvas */}
      <div className="flex-1 bg-slate-100/70 overflow-auto p-3 sm:p-4 flex items-start justify-center">
        <div 
          className="h-full bg-white rounded-xl border border-slate-300 shadow-md overflow-hidden transition-all duration-200 flex flex-col"
          style={{
            width: getViewportWidth(),
            maxWidth: '100%',
            minHeight: '100%'
          }}
        >
          {viewportMode !== 'responsive' && (
            <div className="bg-slate-100 border-b border-slate-200 px-3 py-1 text-[11px] font-mono text-slate-500 flex items-center justify-between">
              <span>{getViewportWidth()}</span>
              <span>Dispositivo Emulato</span>
            </div>
          )}

          <iframe
            key={key}
            srcDoc={srcDoc}
            title="Bento Live Canvas"
            sandbox="allow-scripts allow-modals allow-popups"
            className="w-full h-full border-0 flex-1 bg-transparent"
          />
        </div>
      </div>
    </div>
  );
};
