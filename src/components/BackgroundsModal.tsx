import React from 'react';
import { BackgroundPreset } from '../types';
import { BACKGROUND_PRESETS } from '../data/backgrounds';
import { Palette, X, Sparkles, Plus } from 'lucide-react';

interface BackgroundsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBackground: (preset: BackgroundPreset, replaceEntirely: boolean) => void;
}

export const BackgroundsModal: React.FC<BackgroundsModalProps> = ({
  isOpen,
  onClose,
  onApplyBackground
}) => {
  if (!isOpen) return null;

  const categories = Array.from(new Set(BACKGROUND_PRESETS.map(p => p.category)));

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center">
              <Palette className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Galleria Sfondi Bento</h2>
              <p className="text-xs text-slate-400">Seleziona uno sfondo o pattern da applicare al tuo codice CSS</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 bg-slate-900/60">
          {categories.map(category => (
            <div key={category} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400 flex items-center gap-2 border-b border-slate-800 pb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{category}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {BACKGROUND_PRESETS.filter(p => p.category === category).map(preset => (
                  <div
                    key={preset.id}
                    className="bg-slate-950/80 border border-slate-800 hover:border-blue-500/40 rounded-xl p-3 flex flex-col justify-between gap-3 shadow-md transition-all"
                  >
                    {/* Visual Preview Swatch */}
                    <div 
                      className="h-16 w-full rounded-lg border border-slate-700 relative overflow-hidden flex items-center justify-center text-xs font-bold shadow-inner"
                      style={{
                        backgroundColor: preset.previewColor || '#0a0a0f',
                        color: '#fff'
                      }}
                    >
                      <span className="bg-black/70 px-2 py-0.5 rounded text-[10px] backdrop-blur-xs font-mono">
                        {preset.name}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-xs text-white">{preset.name}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">
                        {preset.description || preset.category}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        onApplyBackground(preset, false);
                        onClose();
                      }}
                      className="w-full py-1.5 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Applica al CSS</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
