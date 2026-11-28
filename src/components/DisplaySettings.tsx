import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, Monitor } from 'lucide-react';

export type DisplayState = { contrast: number };
type Patch = Partial<{ contrast: number }>;

interface DisplaySettingsProps {
  display?: DisplayState;
  supported: boolean;
  connected: boolean;
  send: (path: string, body: Patch) => Promise<void>;
}

export const DisplaySettings: React.FC<DisplaySettingsProps> = ({
  display,
  supported,
  connected,
  send,
}) => {
  const [contrastVal, setContrastVal] = useState<number>(display?.contrast ?? 255);

  useEffect(() => {
    if (!display) return;
    if (display.contrast !== undefined) {
      setContrastVal(display.contrast);
    }
  }, [display]);

  if (!supported || !display) return null;

  const apply = (p: Patch) => send('/api/display/set', p);

  const handleContrastPointerUp = () => {
    apply({ contrast: contrastVal });
  };

  return (
    <div className="bg-[#1E2128] border border-[#2B2F3A] rounded-xl p-5 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#F2A33A]/10 flex items-center justify-center text-[#F2A33A]">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#ECEAE4]">Display</h3>
            <p className="text-xs text-[#A3A6AD]">Configure OLED contrast</p>
          </div>
        </div>
        {!connected && (
          <span className="text-xs text-[#A3A6AD] font-mono">
            Disconnected · Last known values
          </span>
        )}
      </div>

      {/* Contrast Slider */}
      <div className="p-4 bg-[#14161B] rounded-lg border border-[#2B2F3A] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#ECEAE4] flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#F2A33A]" /> OLED Contrast
          </span>
          <span className="text-sm font-mono text-[#F2A33A] font-semibold">{contrastVal} / 255</span>
        </div>
        <input
          type="range"
          disabled={!connected}
          min={0}
          max={255}
          value={contrastVal}
          onChange={(e) => setContrastVal(Number(e.target.value))}
          onPointerUp={handleContrastPointerUp}
          onBlur={handleContrastPointerUp}
          className="w-full accent-[#F2A33A] bg-[#2B2F3A] h-2 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-xs text-[#A3A6AD]">
          <span>0 (Off)</span>
          <span>128 (Medium)</span>
          <span>255 (Max)</span>
        </div>
      </div>
    </div>
  );
};
