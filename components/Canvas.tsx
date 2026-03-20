'use client';

import { useEffect, useRef, useCallback } from 'react';
import { renderToCanvas } from '@/lib/canvas-renderer';
import type { EditorState } from './Controls';

interface CanvasProps {
  image: HTMLImageElement | null;
  state: EditorState;
  isPro: boolean;
  showWatermark: boolean;
  backgroundImageEl: HTMLImageElement | null;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export default function Canvas({
  image,
  state,
  isPro,
  showWatermark,
  backgroundImageEl,
  canvasRef,
}: CanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;

    renderToCanvas(canvas, {
      image,
      gradient: state.useCustomColor ? null : state.gradient,
      solidColor: state.useCustomColor ? state.customColor : null,
      padding: state.padding,
      borderRadius: state.borderRadius,
      shadowEnabled: state.shadowEnabled,
      shadowIntensity: state.shadowIntensity,
      deviceFrame: state.deviceFrame,
      isPro,
      showWatermark,
      scale: 1,
      backgroundImage: backgroundImageEl,
    });
  }, [image, state, isPro, showWatermark, backgroundImageEl, canvasRef]);

  useEffect(() => {
    render();
  }, [render]);

  if (!image) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center space-y-2">
          <div className="text-4xl opacity-20">🖼️</div>
          <p className="text-sm text-white/20">Upload a screenshot to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex h-full w-full items-center justify-center p-8"
    >
      <div className="max-w-full max-h-full overflow-hidden rounded-xl shadow-2xl">
        <canvas
          ref={canvasRef}
          className="block max-w-full max-h-[calc(100vh-10rem)] object-contain"
          style={{ imageRendering: 'auto' }}
        />
      </div>
    </div>
  );
}
