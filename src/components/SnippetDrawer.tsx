import React, { useState, useMemo } from 'react';
import { CodeSnippet } from '../types';
import { MODULAR_SNIPPETS } from '../data/snippets';
import { 
  Sparkles, 
  X, 
  Plus, 
  Check, 
  Copy, 
  Search, 
  LayoutGrid, 
  Compass, 
  Star, 
  Square, 
  Video, 
  Camera,
  Image as ImageIcon,
  BarChart2, 
  BookOpen,
  Box,
  Layers,
  ChevronRight,
  Filter,
  Monitor,
  Globe
} from 'lucide-react';

interface SnippetDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertSnippet: (snippet: CodeSnippet) => void;
}

export const SnippetDrawer: React.FC<SnippetDrawerProps> = ({
  isOpen,
  onClose,
  onInsertSnippet
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [insertedId, setInsertedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    return Array.from(new Set(MODULAR_SNIPPETS.map(s => s.category)));
  }, []);

  const getCategoryCount = (category: string) => {
    if (category === 'all') return MODULAR_SNIPPETS.length;
    return MODULAR_SNIPPETS.filter(s => s.category === category).length;
  };

  const getCategoryIcon = (category: string) => {
    if (category.includes('Layout')) return <LayoutGrid className="w-4 h-4 text-sky-400 shrink-0" />;
    if (category.includes('Header')) return <Compass className="w-4 h-4 text-amber-400 shrink-0" />;
    if (category.includes('Hero')) return <Star className="w-4 h-4 text-purple-400 shrink-0" />;
    if (category.includes('Frame')) return <Monitor className="w-4 h-4 text-cyan-400 shrink-0" />;
    if (category.includes('Card')) return <Square className="w-4 h-4 text-emerald-400 shrink-0" />;
    if (category.includes('Foto') || category.includes('Video')) return <Camera className="w-4 h-4 text-rose-400 shrink-0" />;
    if (category.includes('Grammatica') || category.includes('Cheat')) return <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />;
    if (category.includes('Dati')) return <BarChart2 className="w-4 h-4 text-amber-400 shrink-0" />;
    if (category.includes('Footer')) return <Box className="w-4 h-4 text-teal-400 shrink-0" />;
    if (category.includes('Lingue')) return <Globe className="w-4 h-4 text-emerald-400 shrink-0" />;
    return <Layers className="w-4 h-4 text-indigo-400 shrink-0" />;
  };

  const filteredSnippets = useMemo(() => {
    return MODULAR_SNIPPETS.filter(snippet => {
      const matchCat = selectedCategory === 'all' || snippet.category === selectedCategory;
      const matchSearch = 
        snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        snippet.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        snippet.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  if (!isOpen) return null;

  const handleInsert = (snippet: CodeSnippet) => {
    onInsertSnippet(snippet);
    setInsertedId(snippet.id);
    setTimeout(() => setInsertedId(null), 1800);
  };

  const handleCopyCode = (snippet: CodeSnippet) => {
    navigator.clipboard.writeText(snippet.code);
    setCopiedId(snippet.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in duration-150">
      <div className="bg-slate-900 border-l border-slate-700 w-full max-w-4xl h-full flex flex-col shadow-2xl text-slate-100 animate-in slide-in-from-right duration-200">
        
        {/* HEADER DEL MODALE */}
        <div className="px-5 py-3.5 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-black text-white tracking-wide">
                  Libreria Componenti & Snippet
                </h2>
                <span className="text-[11px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full">
                  {MODULAR_SNIPPETS.length} Pezzi Pronti
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Seleziona una categoria o cerca il pezzo per montare il tuo layout
              </p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700"
            title="Chiudi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SEARCH BAR FULL WIDTH */}
        <div className="p-3 sm:px-5 bg-slate-950/90 border-b border-slate-800 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca qualsiasi pezzo (es. video, hero, card 1x1, washi, header, grid, post-it, statistiche)..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 font-medium transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs bg-slate-800 px-1.5 py-0.5 rounded"
              >
                ✕ Cancella
              </button>
            )}
          </div>
        </div>

        {/* CORPO PRINCIPALE: SIDEBAR CATEGORIE + LISTA SNIPPET */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* MENU CATEGORIE (Sidebar su desktop, grid/wrap su mobile) */}
          <div className="w-full md:w-64 bg-slate-950/80 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col shrink-0 overflow-y-auto max-h-48 md:max-h-full p-3 sm:p-4 space-y-1.5">
            
            <div className="flex items-center justify-between px-2 pb-1 text-[11px] font-black text-slate-400 uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-amber-400" />
                <span>Tutte le Categorie ({categories.length})</span>
              </span>
            </div>

            {/* Pulsante "Tutti i Pezzi" */}
            <button
              onClick={() => setSelectedCategory('all')}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between border ${
                selectedCategory === 'all'
                  ? 'bg-amber-500 text-slate-950 font-black border-amber-400 shadow-md'
                  : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 border-slate-800/80'
              }`}
            >
              <div className="flex items-center gap-2">
                <Layers className={`w-4 h-4 ${selectedCategory === 'all' ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>Tutti i Pezzi</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                selectedCategory === 'all' ? 'bg-slate-950 text-amber-300' : 'bg-slate-800 text-slate-400'
              }`}>
                {getCategoryCount('all')}
              </span>
            </button>

            {/* Singole Categorie con icone, titoli completi e badge */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5 pt-1">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                const count = getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-center justify-between border ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 font-black border-amber-400 shadow-md'
                        : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 border-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate pr-1">
                      {getCategoryIcon(cat)}
                      <span className="truncate">{cat}</span>
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                      isSelected ? 'bg-slate-950 text-amber-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:block pt-4 text-[11px] text-slate-500 leading-relaxed px-1">
              💡 Clicca su una categoria per isolare solo i pezzi che ti servono (es. solo Card o solo Layout).
            </div>

          </div>

          {/* LISTA SNIPPET DELLA CATEGORIA */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-900/50">
            
            {/* INTESTAZIONE VISTA */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-slate-300 uppercase tracking-wider">
                  {selectedCategory === 'all' ? 'Mostrando Tutti i Pezzi' : selectedCategory}
                </span>
                <span className="text-xs text-amber-400 font-bold">
                  ({filteredSnippets.length} {filteredSnippets.length === 1 ? 'risultato' : 'risultati'})
                </span>
              </div>

              {selectedCategory !== 'all' && (
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs text-slate-400 hover:text-amber-300 underline font-medium"
                >
                  Mostra tutte le categorie
                </button>
              )}
            </div>

            {/* LISTA CARD O VUOTO */}
            {filteredSnippets.length === 0 ? (
              <div className="p-10 text-center bg-slate-950/80 border-2 border-dashed border-slate-800 rounded-3xl space-y-3">
                <div className="text-3xl">🔍</div>
                <h3 className="text-sm font-bold text-white">Nessun componente trovato</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Nessun pezzo corrisponde alla ricerca "{searchQuery}". Prova a cercare un'altra parola chiave oppure reimposta il filtro.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold"
                >
                  Reimposta Filtri
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredSnippets.map((snippet) => (
                  <div
                    key={snippet.id}
                    className="bg-slate-950 border border-slate-800 hover:border-amber-400/70 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-xl transition-all group"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h3 className="font-black text-sm sm:text-base text-white group-hover:text-amber-300 transition-colors flex items-center gap-2">
                          <span>{snippet.title}</span>
                        </h3>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-mono font-bold self-start sm:self-auto">
                          {snippet.category}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed font-medium">
                        {snippet.description}
                      </p>

                      {/* ANTEPRIMA DEL CODICE */}
                      <div className="relative pt-1">
                        <pre className="bg-slate-900 border border-slate-800/90 rounded-xl p-3 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-32 leading-snug">
                          {snippet.code}
                        </pre>
                      </div>
                    </div>

                    {/* AZIONI: INSERISCI NELLA PAGINA O COPIA */}
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                      <button
                        onClick={() => handleInsert(snippet)}
                        className="flex-1 py-2.5 px-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-md shadow-amber-500/10 transition-transform active:scale-98"
                      >
                        {insertedId === snippet.id ? (
                          <>
                            <Check className="w-4 h-4 text-slate-950" />
                            <span>✓ Inserito nel Codice!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 text-slate-950" />
                            <span>+ Inserisci nella Pagina</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handleCopyCode(snippet)}
                        className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors border border-slate-700"
                        title="Copia codice negli appunti"
                      >
                        {copiedId === snippet.id ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-400" />
                            <span className="text-emerald-400">Copiato!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copia Codice</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

        {/* FOOTER DEL MODALE */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 shrink-0">
          <span>
            💡 Suggerimento: Puoi cliccare su <strong>+ Inserisci</strong> più volte per combinare più pezzi consecutivi!
          </span>
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-colors w-full sm:w-auto"
          >
            Chiudi Pannello
          </button>
        </div>

      </div>
    </div>
  );
};
