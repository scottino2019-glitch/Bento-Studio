import React from 'react';
import { Sliders, X, Sparkles, RefreshCw, Palette } from 'lucide-react';

interface CssVariablesTweakerProps {
  cssCode: string;
  onUpdateCss: (newCss: string) => void;
  onClose: () => void;
}

export const CssVariablesTweaker: React.FC<CssVariablesTweakerProps> = ({
  cssCode,
  onUpdateCss,
  onClose
}) => {
  // Helper to extract or replace a CSS property or variable in the cssCode
  const getVariableValue = (varName: string, fallback: string): string => {
    const match = cssCode.match(new RegExp(`${varName}\\s*:\\s*([^;]+);`));
    return match ? match[1].trim() : fallback;
  };

  const updateVariable = (varName: string, newValue: string) => {
    let updated = cssCode;
    const regex = new RegExp(`(${varName}\\s*:\\s*)([^;]+)(;)`);
    
    if (regex.test(updated)) {
      updated = updated.replace(regex, `$1${newValue}$3`);
    } else {
      // If variable doesn't exist yet, inject into :root or at top
      if (updated.includes(':root {')) {
        updated = updated.replace(':root {', `:root {\n  ${varName}: ${newValue};`);
      } else {
        updated = `:root {\n  ${varName}: ${newValue};\n}\n\n` + updated;
      }
    }
    onUpdateCss(updated);
  };

  const currentGap = parseInt(getVariableValue('--bento-gap', '16px').replace('px', '')) || 16;
  const currentRadius = parseInt(getVariableValue('--bento-radius', '14px').replace('px', '')) || 14;

  return (
    <div className="bg-[#F2F2F2] border-b-2 border-black p-3 text-[#121212] text-xs animate-in slide-in-from-top-2 duration-150">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-black text-white border border-black">
            <Sliders className="w-3.5 h-3.5 text-[#BCF144]" />
          </div>
          <span className="font-black uppercase tracking-wider text-black">Regolazioni Rapide CSS & Variabili</span>
          <span className="text-[10px] font-bold text-black bg-[#BCF144] border border-black px-1.5 py-0.2 shadow-[1px_1px_0px_0px_#000]">
            Sync Real-time
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 bg-white hover:bg-black hover:text-white border-2 border-black text-black transition-all shadow-[1px_1px_0px_0px_#000]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        
        {/* Gap Slider */}
        <div className="bg-white p-2.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-zinc-700 font-bold uppercase text-[10px] tracking-wider">Spaziatura (Gap)</span>
            <span className="font-mono text-black font-black bg-[#BCF144] px-1 border border-black">{currentGap}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="48"
            value={currentGap}
            onChange={(e) => updateVariable('--bento-gap', `${e.target.value}px`)}
            className="w-full h-2 bg-zinc-200 border border-black rounded-none appearance-none cursor-pointer accent-black"
          />
        </div>

        {/* Border Radius Slider */}
        <div className="bg-white p-2.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-zinc-700 font-bold uppercase text-[10px] tracking-wider">Raggio Angoli (Radius)</span>
            <span className="font-mono text-black font-black bg-[#BCF144] px-1 border border-black">{currentRadius}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="36"
            value={currentRadius}
            onChange={(e) => updateVariable('--bento-radius', `${e.target.value}px`)}
            className="w-full h-2 bg-zinc-200 border border-black rounded-none appearance-none cursor-pointer accent-black"
          />
        </div>

        {/* Quick Style Presets */}
        <div className="bg-white p-2.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] flex flex-col justify-between">
          <span className="text-zinc-700 font-bold uppercase text-[10px] tracking-wider mb-1.5 block">Preset Angoli</span>
          <div className="flex gap-1">
            <button
              onClick={() => updateVariable('--bento-radius', '0px')}
              className="flex-1 py-1 px-1 bg-[#F2F2F2] hover:bg-black hover:text-white border-2 border-black text-[10px] font-mono font-bold transition-all"
            >
              0px
            </button>
            <button
              onClick={() => updateVariable('--bento-radius', '12px')}
              className="flex-1 py-1 px-1 bg-[#F2F2F2] hover:bg-black hover:text-white border-2 border-black text-[10px] font-mono font-bold transition-all"
            >
              12px
            </button>
            <button
              onClick={() => updateVariable('--bento-radius', '24px')}
              className="flex-1 py-1 px-1 bg-[#F2F2F2] hover:bg-black hover:text-white border-2 border-black text-[10px] font-mono font-bold transition-all"
            >
              24px
            </button>
          </div>
        </div>

        {/* Quick Glow / Hover toggles */}
        <div className="bg-white p-2.5 border-2 border-black shadow-[2px_2px_0px_0px_#000] flex flex-col justify-between">
          <span className="text-zinc-700 font-bold uppercase text-[10px] tracking-wider mb-1.5 block">Effetti Rapidi</span>
          <div className="flex gap-1">
            <button
              onClick={() => {
                if (!cssCode.includes('backdrop-filter')) {
                  const updated = cssCode + `\n\n.bento-card {\n  backdrop-filter: blur(16px);\n  -webkit-backdrop-filter: blur(16px);\n}`;
                  onUpdateCss(updated);
                }
              }}
              className="flex-1 py-1 px-1 bg-[#F2F2F2] hover:bg-[#BCF144] hover:text-black border-2 border-black text-[10px] font-bold uppercase transition-all"
            >
              + Blur
            </button>
            <button
              onClick={() => {
                if (!cssCode.includes('box-shadow: 4px 4px 0px 0px #000')) {
                  const updated = cssCode + `\n\n.bento-card:hover {\n  box-shadow: 6px 6px 0px 0px #000;\n  transform: translate(-2px, -2px);\n}`;
                  onUpdateCss(updated);
                }
              }}
              className="flex-1 py-1 px-1 bg-[#F2F2F2] hover:bg-[#FF5F00] hover:text-white border-2 border-black text-[10px] font-bold uppercase transition-all"
            >
              + Shadow
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
