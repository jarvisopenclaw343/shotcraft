'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Controls, { EditorState } from './Controls';
import Canvas from './Canvas';
import ExportButton from './ExportButton';
import UpgradeModal from './UpgradeModal';
import { renderToCanvas } from '@/lib/canvas-renderer';
import { DEFAULT_GRADIENT } from '@/lib/gradients';

const DEFAULT_STATE: EditorState = {
  gradient: DEFAULT_GRADIENT,
  customColor: '#7c3aed',
  useCustomColor: false,
  padding: 64,
  borderRadius: 12,
  shadowEnabled: true,
  shadowIntensity: 60,
  deviceFrame: 'none',
  backgroundImage: null,
};

export default function Editor() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [state, setState] = useState<EditorState>(DEFAULT_STATE);
  const [isPro, setIsPro] = useState(false);
  const [proEmail, setProEmail] = useState('');
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [upgradeReason, setUpgradeReason] = useState<'limit' | 'feature'>('feature');
  const [backgroundImageEl, setBackgroundImageEl] = useState<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check saved pro status
  useEffect(() => {
    const savedEmail = localStorage.getItem('shotcraft_pro_email');
    if (savedEmail) {
      setProEmail(savedEmail);
      setIsPro(true);
    }
  }, []);

  function loadImage(file: File) {
    if (!file.type.startsWith('image/')) return;
    const img = new Image();
    img.onload = () => setImage(img);
    img.src = URL.createObjectURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) loadImage(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) loadImage(file);
  }

  function handleStateChange(update: Partial<EditorState>) {
    setState((prev) => ({ ...prev, ...update }));
  }

  function handleBackgroundImageChange(file: File | null) {
    handleStateChange({ backgroundImage: file });
    if (!file) {
      setBackgroundImageEl(null);
      return;
    }
    const img = new Image();
    img.onload = () => setBackgroundImageEl(img);
    img.src = URL.createObjectURL(file);
  }

  function handleUpgradeRequired(reason: 'limit' | 'feature') {
    setUpgradeReason(reason);
    setShowUpgrade(true);
  }

  function handleProVerified(email: string) {
    setIsPro(true);
    setProEmail(email);
    localStorage.setItem('shotcraft_pro_email', email);
  }

  const renderHighRes = useCallback(
    async (scale: number): Promise<HTMLCanvasElement | null> => {
      if (!image) return null;
      const hiRes = document.createElement('canvas');
      renderToCanvas(hiRes, {
        image,
        gradient: state.useCustomColor ? null : state.gradient,
        solidColor: state.useCustomColor ? state.customColor : null,
        padding: state.padding,
        borderRadius: state.borderRadius,
        shadowEnabled: state.shadowEnabled,
        shadowIntensity: state.shadowIntensity,
        deviceFrame: state.deviceFrame,
        isPro,
        showWatermark: !isPro,
        scale,
        backgroundImage: backgroundImageEl,
      });
      return hiRes;
    },
    [image, state, isPro, backgroundImageEl]
  );

  const showWatermark = !isPro;

  return (
    <>
      <div className="flex h-full">
        {/* Sidebar */}
        <aside className="relative flex w-72 shrink-0 flex-col border-r border-white/[0.06] bg-[#0d0d0d]">
          {/* Pro badge if active */}
          {isPro && (
            <div className="mx-4 mt-4 flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500/10 to-blue-500/10 border border-violet-500/20 px-3 py-2">
              <span className="text-xs">✦</span>
              <span className="text-xs font-medium text-violet-300">Pro Active</span>
              <span className="ml-auto text-[10px] text-white/30 truncate max-w-[100px]">{proEmail}</span>
            </div>
          )}
          <div className="flex-1 overflow-hidden">
            <Controls
              state={state}
              onChange={handleStateChange}
              isPro={isPro}
              onUpgrade={() => handleUpgradeRequired('feature')}
              onBackgroundImageChange={handleBackgroundImageChange}
            />
          </div>

          {/* Bottom actions */}
          <div className="border-t border-white/[0.06] p-4">
            {!isPro && (
              <button
                onClick={() => handleUpgradeRequired('feature')}
                className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/20 px-4 py-2.5 text-xs font-semibold text-violet-300 hover:from-violet-600/30 hover:to-blue-600/30 transition-all"
              >
                <span>✦</span> Upgrade to Pro — $8/mo
              </button>
            )}
            <ExportButton
              canvasRef={canvasRef}
              image={image}
              isPro={isPro}
              onUpgradeRequired={handleUpgradeRequired}
              renderHighRes={renderHighRes}
            />
          </div>
        </aside>

        {/* Canvas area */}
        <main className="relative flex-1 overflow-hidden bg-[#0a0a0a]">
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />

          {!image ? (
            /* Upload zone */
            <div
              className="flex h-full items-center justify-center p-12"
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              <div
                className={`relative flex flex-col items-center gap-5 rounded-2xl border-2 border-dashed p-16 text-center transition-all duration-300 ${
                  isDragging
                    ? 'border-violet-500 bg-violet-500/10 scale-105'
                    : 'border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]'
                }`}
              >
                {isDragging ? (
                  <div className="text-5xl animate-bounce">🎯</div>
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/20">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M14 4v14M8 10l6-6 6 6" stroke="rgba(139,92,246,0.9)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M4 20h20v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5"/>
                    </svg>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold text-white/80">
                    {isDragging ? 'Drop it!' : 'Drop your screenshot here'}
                  </h3>
                  <p className="mt-1 text-sm text-white/30">PNG, JPG, or WebP — up to 20MB</p>
                </div>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 active:scale-100 transition-all"
                >
                  Browse Files
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />

                {/* Decorative gradient blobs */}
                <div className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-violet-600/10 blur-2xl pointer-events-none" />
                <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-blue-600/10 blur-2xl pointer-events-none" />
              </div>
            </div>
          ) : (
            <>
              <Canvas
                image={image}
                state={state}
                isPro={isPro}
                showWatermark={showWatermark}
                backgroundImageEl={backgroundImageEl}
                canvasRef={canvasRef}
              />

              {/* Replace image button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/40 backdrop-blur-sm hover:bg-white/10 hover:text-white/70 transition-all"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 6a5 5 0 1010 0 5 5 0 00-10 0z" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M6 3v3l2 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                Replace image
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </>
          )}
        </main>
      </div>

      <UpgradeModal
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        reason={upgradeReason}
        onProVerified={handleProVerified}
      />
    </>
  );
}
