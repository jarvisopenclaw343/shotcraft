'use client';

import { useState } from 'react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason?: 'limit' | 'feature';
  onProVerified: (email: string) => void;
}

export default function UpgradeModal({ isOpen, onClose, reason = 'feature', onProVerified }: UpgradeModalProps) {
  const [email, setEmail] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'upgrade' | 'verify'>('upgrade');

  if (!isOpen) return null;

  async function handleVerify() {
    if (!email.trim()) return;
    setVerifying(true);
    setError('');
    try {
      const res = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.isPro) {
        onProVerified(email);
        onClose();
      } else {
        setError('No active Pro subscription found for this email.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setVerifying(false);
    }
  }

  async function handleCheckout() {
    try {
      const res = await fetch('/api/checkout', { method: 'POST' });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch {
      setError('Failed to start checkout. Please try again.');
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#111] shadow-2xl shadow-black/50 overflow-hidden">
        {/* Gradient accent at top */}
        <div className="h-1 bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500" />

        <div className="p-6">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-white/30 hover:text-white/70 hover:bg-white/5 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          {/* Header */}
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/30">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 2l2.5 5.5H19l-4.5 4 1.5 6-5-3-5 3 1.5-6L3 7.5h5.5L11 2z" fill="white"/>
              </svg>
            </div>
            <h2 className="text-xl font-bold text-white">
              {reason === 'limit' ? 'Daily Limit Reached' : 'Unlock Pro Features'}
            </h2>
            <p className="mt-1 text-sm text-white/50">
              {reason === 'limit'
                ? 'You\'ve used all 5 free exports today.'
                : 'Get unlimited exports, no watermark, and more.'}
            </p>
          </div>

          {/* Tabs */}
          <div className="mb-5 flex rounded-xl bg-white/5 p-1">
            {(['upgrade', 'verify'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
                  tab === t
                    ? 'bg-white/10 text-white shadow-sm'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {t === 'upgrade' ? 'Upgrade to Pro' : 'I have Pro'}
              </button>
            ))}
          </div>

          {tab === 'upgrade' ? (
            <div className="space-y-4">
              {/* Features list */}
              <ul className="space-y-2.5">
                {[
                  'No watermark on exports',
                  'Unlimited exports',
                  '4× resolution export',
                  'iPhone, iPad & MacBook frames',
                  'Custom background images',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-violet-400">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={handleCheckout}
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.02] active:scale-100 transition-all"
              >
                Get Pro — $8/month
              </button>

              {error && <p className="text-center text-xs text-red-400">{error}</p>}
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-white/50">
                Already subscribed? Enter your email to verify and unlock Pro features.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all"
                />
                <button
                  onClick={handleVerify}
                  disabled={verifying || !email.trim()}
                  className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  {verifying ? 'Verifying…' : 'Verify Email'}
                </button>
                {error && <p className="text-center text-xs text-red-400">{error}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
