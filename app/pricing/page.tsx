import Link from 'next/link';

const FREE_FEATURES = [
  '5 exports per day',
  'PNG at 2× resolution',
  '12+ gradient presets',
  'Browser & macOS frames',
  'Padding & shadow controls',
  '"Made with ShotCraft" watermark',
];

const PRO_FEATURES = [
  'Unlimited exports',
  'PNG at 4× resolution',
  'No watermark',
  'iPhone, iPad & MacBook frames',
  'Custom background image upload',
  'Priority support',
];

async function CheckoutButton() {
  'use server';
  // Server action placeholder — handled client-side via /api/checkout
  return null;
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <div className="relative overflow-hidden pt-24 pb-16 text-center">
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
        </div>

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 mb-6">
            <span>✦</span> Simple Pricing
          </span>
          <h1 className="text-5xl font-bold tracking-tight text-white">
            One plan.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
              All features.
            </span>
          </h1>
          <p className="mt-4 text-lg text-white/50 max-w-md mx-auto">
            Start free. Upgrade when you need more power.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="mx-auto max-w-4xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Free */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white/80">Free</h2>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$0</span>
                <span className="text-white/40">/month</span>
              </div>
              <p className="mt-2 text-sm text-white/40">No signup required. Start immediately.</p>
            </div>

            <ul className="mb-8 space-y-3">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/60">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                    <circle cx="8" cy="8" r="7" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
                    <path d="M5 8l2 2 4-4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/"
              className="flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              Start for Free
            </Link>
          </div>

          {/* Pro */}
          <div className="relative rounded-2xl border border-violet-500/30 bg-gradient-to-b from-violet-500/10 to-blue-500/5 p-8 shadow-xl shadow-violet-500/10">
            {/* Popular badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-1 text-xs font-semibold text-white shadow-lg">
                Most Popular
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">Pro</h2>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$8</span>
                <span className="text-white/40">/month</span>
              </div>
              <p className="mt-2 text-sm text-white/50">Cancel anytime. No questions asked.</p>
            </div>

            <ul className="mb-8 space-y-3">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-blue-500/30 border border-violet-500/30">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 3" stroke="rgb(167,139,250)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <CheckoutButtonClient />
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-center text-2xl font-bold text-white mb-8">FAQ</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              {
                q: 'Do I need an account?',
                a: 'No account needed for the free tier. For Pro, your Stripe email is used to verify your subscription.',
              },
              {
                q: 'How are exports counted?',
                a: 'Free tier: 5 exports per day, tracked in your browser\'s local storage. Resets at midnight.',
              },
              {
                q: 'Where are my images processed?',
                a: 'Entirely in your browser — we never upload your screenshots to any server.',
              },
              {
                q: 'Can I cancel Pro at any time?',
                a: 'Yes. Cancel via your Stripe customer portal. No questions asked, no cancellation fees.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                <h3 className="font-semibold text-white/80 text-sm">{q}</h3>
                <p className="mt-2 text-sm text-white/40">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutButtonClient() {
  return (
    <form action="/api/checkout" method="POST">
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.02] active:scale-100 transition-all"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1l1.8 3.9L13 5.6l-3 2.9.7 4.1L7 10.4l-3.7 2.2.7-4.1L1 5.6l4.2-.7L7 1z" fill="white"/>
        </svg>
        Get Pro — $8/month
      </button>
    </form>
  );
}
