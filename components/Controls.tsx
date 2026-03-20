'use client';

import GradientPicker from './GradientPicker';
import type { GradientPreset } from '@/lib/gradients';
import type { DeviceFrame } from '@/lib/canvas-renderer';

export interface EditorState {
  gradient: GradientPreset | null;
  customColor: string;
  useCustomColor: boolean;
  padding: number;
  borderRadius: number;
  shadowEnabled: boolean;
  shadowIntensity: number;
  deviceFrame: DeviceFrame;
  backgroundImage: File | null;
}

interface ControlsProps {
  state: EditorState;
  onChange: (update: Partial<EditorState>) => void;
  isPro: boolean;
  onUpgrade: () => void;
  onBackgroundImageChange: (file: File | null) => void;
}

const DEVICE_FRAMES: { id: DeviceFrame; label: string; pro?: boolean; icon: string }[] = [
  { id: 'none', label: 'None', icon: '⬜' },
  { id: 'browser', label: 'Browser', icon: '🌐' },
  { id: 'macos', label: 'macOS', icon: '🖥️' },
  { id: 'phone', label: 'Phone', icon: '📱' },
  { id: 'iphone', label: 'iPhone', icon: '📲', pro: true },
  { id: 'ipad', label: 'iPad', icon: '📟', pro: true },
  { id: 'macbook', label: 'MacBook', icon: '💻', pro: true },
];

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  unit?: string;
}

function Slider({ label, value, min, max, step = 1, onChange, unit = 'px' }: SliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-white/60">{label}</span>
        <span className="text-xs font-mono text-white/40">
          {value}{unit}
        </span>
      </div>
      <div className="relative h-4 flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="slider-input w-full"
        />
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-[11px] font-semibold uppercase tracking-widest text-white/30">{title}</h3>
      {children}
    </div>
  );
}

export default function Controls({ state, onChange, isPro, onUpgrade, onBackgroundImageChange }: ControlsProps) {
  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-5 scrollbar-thin">
      {/* Background */}
      <Section title="Background">
        <GradientPicker
          selected={state.gradient}
          onSelect={(g) => onChange({ gradient: g })}
          customColor={state.customColor}
          onCustomColor={(c) => onChange({ customColor: c })}
          useCustomColor={state.useCustomColor}
          onUseCustomColor={(v) => onChange({ useCustomColor: v })}
        />

        {/* Custom background image (Pro) */}
        <div className="relative">
          <button
            onClick={() => {
              if (!isPro) { onUpgrade(); return; }
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'image/*';
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0] ?? null;
                onBackgroundImageChange(file);
              };
              input.click();
            }}
            className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-all ${
              isPro
                ? 'border-white/10 bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80'
                : 'border-white/5 bg-white/[0.02] text-white/30 cursor-pointer'
            }`}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <rect x="1" y="1" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M1 8l3-3 2 2 2-2 3 3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
            </svg>
            Custom background image
            {!isPro && (
              <span className="ml-auto rounded px-1.5 py-0.5 text-[9px] font-semibold bg-gradient-to-r from-violet-500/30 to-blue-500/30 text-violet-300 border border-violet-500/20">
                PRO
              </span>
            )}
          </button>
          {state.backgroundImage && isPro && (
            <button
              onClick={() => onBackgroundImageChange(null)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </Section>

      <div className="h-px bg-white/[0.06]" />

      {/* Frame & Shape */}
      <Section title="Frame & Shape">
        <Slider
          label="Padding"
          value={state.padding}
          min={16}
          max={128}
          onChange={(v) => onChange({ padding: v })}
        />
        <Slider
          label="Corner Radius"
          value={state.borderRadius}
          min={0}
          max={32}
          onChange={(v) => onChange({ borderRadius: v })}
        />
      </Section>

      <div className="h-px bg-white/[0.06]" />

      {/* Shadow */}
      <Section title="Shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/60">Drop Shadow</span>
          <button
            onClick={() => onChange({ shadowEnabled: !state.shadowEnabled })}
            className={`relative h-5 w-9 rounded-full transition-colors ${
              state.shadowEnabled ? 'bg-violet-500' : 'bg-white/10'
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                state.shadowEnabled ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
        {state.shadowEnabled && (
          <Slider
            label="Intensity"
            value={state.shadowIntensity}
            min={0}
            max={100}
            onChange={(v) => onChange({ shadowIntensity: v })}
            unit="%"
          />
        )}
      </Section>

      <div className="h-px bg-white/[0.06]" />

      {/* Device Frame */}
      <Section title="Device Frame">
        <div className="grid grid-cols-2 gap-1.5">
          {DEVICE_FRAMES.map((f) => {
            const isSelected = state.deviceFrame === f.id;
            const locked = f.pro && !isPro;
            return (
              <button
                key={f.id}
                onClick={() => {
                  if (locked) { onUpgrade(); return; }
                  onChange({ deviceFrame: f.id });
                }}
                className={`relative flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-violet-600/30 to-blue-600/30 text-white border border-violet-500/40'
                    : locked
                    ? 'bg-white/[0.02] text-white/25 border border-white/5 cursor-pointer'
                    : 'bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 hover:text-white/80'
                }`}
              >
                <span>{f.icon}</span>
                <span>{f.label}</span>
                {locked && (
                  <span className="ml-auto text-[9px] font-semibold text-violet-400/60">PRO</span>
                )}
              </button>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
