'use client';

import { GRADIENT_PRESETS, GradientPreset } from '@/lib/gradients';

interface GradientPickerProps {
  selected: GradientPreset | null;
  onSelect: (gradient: GradientPreset | null) => void;
  customColor: string;
  onCustomColor: (color: string) => void;
  useCustomColor: boolean;
  onUseCustomColor: (use: boolean) => void;
}

function gradientToCSS(g: GradientPreset): string {
  const stops = g.stops.map((s) => `${s.color} ${s.position * 100}%`).join(', ');
  if (g.type === 'radial') {
    return `radial-gradient(circle at center, ${stops})`;
  }
  return `linear-gradient(${g.angle}deg, ${stops})`;
}

export default function GradientPicker({
  selected,
  onSelect,
  customColor,
  onCustomColor,
  useCustomColor,
  onUseCustomColor,
}: GradientPickerProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2">
        {GRADIENT_PRESETS.map((g) => {
          const isSelected = !useCustomColor && selected?.id === g.id;
          return (
            <button
              key={g.id}
              title={g.name}
              onClick={() => {
                onSelect(g);
                onUseCustomColor(false);
              }}
              className={`group relative h-10 w-full rounded-lg overflow-hidden transition-all duration-150 ${
                isSelected
                  ? 'ring-2 ring-white ring-offset-1 ring-offset-[#111] scale-105'
                  : 'hover:scale-105 hover:ring-1 hover:ring-white/30 ring-offset-[#111]'
              }`}
              style={{ background: gradientToCSS(g) }}
            >
              <span className="absolute inset-0 flex items-end justify-start p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="rounded text-[9px] font-medium text-white/90 bg-black/40 px-1 leading-tight">
                  {g.name}
                </span>
              </span>
            </button>
          );
        })}

        {/* Custom solid color */}
        <div className="relative h-10 w-full">
          <button
            title="Custom color"
            onClick={() => onUseCustomColor(true)}
            className={`h-full w-full rounded-lg overflow-hidden transition-all duration-150 border border-dashed ${
              useCustomColor
                ? 'ring-2 ring-white ring-offset-1 ring-offset-[#111] scale-105 border-white/40'
                : 'border-white/20 hover:border-white/40 hover:scale-105'
            }`}
            style={{ background: useCustomColor ? customColor : 'transparent' }}
          >
            {!useCustomColor && (
              <span className="flex items-center justify-center h-full">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
                  <path d="M8 5v6M5 8h6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            )}
          </button>
          {useCustomColor && (
            <input
              type="color"
              value={customColor}
              onChange={(e) => {
                onCustomColor(e.target.value);
                onUseCustomColor(true);
              }}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
          )}
        </div>
      </div>

      {useCustomColor && (
        <div className="flex items-center gap-2">
          <div
            className="h-6 w-6 rounded flex-shrink-0 border border-white/20"
            style={{ background: customColor }}
          />
          <input
            type="color"
            value={customColor}
            onChange={(e) => onCustomColor(e.target.value)}
            className="sr-only"
            id="custom-color-input"
          />
          <label
            htmlFor="custom-color-input"
            className="flex-1 cursor-pointer rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-mono text-white/70 hover:bg-white/10 transition-colors"
          >
            {customColor.toUpperCase()}
          </label>
        </div>
      )}
    </div>
  );
}
