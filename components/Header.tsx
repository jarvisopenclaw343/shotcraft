'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-shadow">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="12" height="9" rx="2" fill="white" fillOpacity="0.9"/>
              <path d="M5 14h6M8 11v3" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Shot<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">Craft</span>
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/pricing"
            className="rounded-lg px-3 py-1.5 text-sm text-white/50 transition-colors hover:text-white/90 hover:bg-white/5"
          >
            Pricing
          </Link>
          <Link
            href="/pricing"
            className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-1.5 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition-all hover:shadow-violet-500/40 hover:scale-105 active:scale-100"
          >
            Go Pro
          </Link>
        </nav>
      </div>
    </header>
  );
}
