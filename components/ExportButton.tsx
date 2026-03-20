'use client';

import { useState } from 'react';

const FREE_DAILY_LIMIT = 5;
const STORAGE_KEY = 'shotcraft_exports';

interface ExportData {
  date: string;
  count: number;
}

function getExportData(): ExportData {
  if (typeof window === 'undefined') return { date: '', count: 0 };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { date: '', count: 0 };
    return JSON.parse(raw) as ExportData;
  } catch {
    return { date: '', count: 0 };
  }
}

function incrementExportCount() {
  const today = new Date().toISOString().split('T')[0];
  const data = getExportData();
  const count = data.date === today ? data.count + 1 : 1;
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: today, count }));
  return count;
}

export function getRemainingExports(): number {
  const today = new Date().toISOString().split('T')[0];
  const data = getExportData();
  if (data.date !== today) return FREE_DAILY_LIMIT;
  return Math.max(0, FREE_DAILY_LIMIT - data.count);
}

interface ExportButtonProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  image: HTMLImageElement | null;
  isPro: boolean;
  onUpgradeRequired: (reason: 'limit' | 'feature') => void;
  renderHighRes: (scale: number) => Promise<HTMLCanvasElement | null>;
}

export default function ExportButton({
  canvasRef,
  image,
  isPro,
  onUpgradeRequired,
  renderHighRes,
}: ExportButtonProps) {
  const [exporting, setExporting] = useState(false);
  const remaining = getRemainingExports();

  async function handleExport() {
    if (!image) return;

    // Check free limit
    if (!isPro && remaining <= 0) {
      onUpgradeRequired('limit');
      return;
    }

    setExporting(true);
    try {
      const scale = isPro ? 4 : 2;
      const hiResCanvas = await renderHighRes(scale);
      if (!hiResCanvas) return;

      const url = hiResCanvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `shotcraft-export-${Date.now()}.png`;
      a.click();

      if (!isPro) {
        incrementExportCount();
      }
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {!isPro && (
        <span className="text-xs text-white/30">
          {remaining}/{FREE_DAILY_LIMIT} free
        </span>
      )}
      <button
        onClick={handleExport}
        disabled={exporting || !image}
        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/50 hover:scale-105 active:scale-100 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all"
      >
        {exporting ? (
          <>
            <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1.5" strokeOpacity="0.3"/>
              <path d="M7 1.5A5.5 5.5 0 0112.5 7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Exporting…
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v8M4 6l3 3 3-3M2 11h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Export {isPro ? '4×' : '2×'} PNG
          </>
        )}
      </button>
    </div>
  );
}
