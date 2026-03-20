# ShotCraft — Screenshot Beautifier

## Overview
A web app that transforms plain screenshots into beautiful, share-ready mockups. Think ray.so meets shots.so — but cleaner and simpler.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Image Processing:** HTML Canvas API (client-side)
- **Payments:** Stripe Checkout (subscription)
- **Deployment:** Vercel

## Features

### Core (Free Tier)
1. **Upload** — Drag & drop or click to upload a screenshot (PNG, JPG, WebP)
2. **Background Gradients** — 12+ preset gradient backgrounds (purple-blue, sunset, ocean, etc.)
3. **Custom Colors** — Pick any solid color or custom gradient
4. **Padding Control** — Slider to adjust padding around the screenshot (16px to 128px)
5. **Border Radius** — Slider to round the screenshot corners (0 to 32px)
6. **Shadow** — Toggle drop shadow with intensity control
7. **Device Frames** — Browser window chrome, macOS window (with traffic lights), phone frame
8. **Export** — Download as PNG at 2x resolution
9. **Watermark** — Small "Made with ShotCraft" watermark on free exports

### Pro Tier ($8/month)
- No watermark
- Unlimited exports (free = 5/day, tracked via localStorage)
- Additional device frames (iPad, MacBook, iPhone mockup)
- Custom background image upload
- 4x export resolution

## Pages
1. **/** — Main app (editor). Single page app feel. No signup required for free tier.
2. **/pricing** — Simple pricing page with free vs pro comparison
3. **/api/checkout** — Stripe checkout session creation
4. **/api/webhook** — Stripe webhook handler
5. **/api/verify** — Check if a Stripe customer email has active subscription

## UX Flow
1. User lands on homepage, sees the editor immediately
2. Upload a screenshot (drag & drop is prominent)
3. Real-time preview updates as they adjust settings
4. Click "Export" to download
5. If free tier limit reached → show upgrade prompt
6. Pro users enter email → verified against Stripe → unlocks features

## Design
- Dark theme by default (dark gray #0a0a0a background)
- Clean, minimal UI — the screenshot preview is the hero
- Controls in a sidebar on the left
- Preview canvas takes up the rest of the space
- Smooth animations on control changes
- Mobile responsive (controls stack below preview on mobile)

## Implementation Notes
- ALL image processing happens client-side via Canvas API — zero server costs
- Free tier limit tracked in localStorage (reset daily)
- Pro verification: user enters email, we check Stripe API for active subscription
- No database needed — Stripe IS the database for subscriptions
- Use `@stripe/stripe-js` for frontend, `stripe` for backend API routes
- Environment variables needed: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_ID`

## File Structure
```
/app
  /page.tsx              — Main editor
  /pricing/page.tsx      — Pricing page
  /api/checkout/route.ts — Create Stripe checkout
  /api/webhook/route.ts  — Stripe webhook
  /api/verify/route.ts   — Verify pro status
  /layout.tsx            — Root layout
  /globals.css           — Global styles
/components
  /Editor.tsx            — Main editor component
  /Canvas.tsx            — Preview canvas with rendering logic
  /Controls.tsx          — Sidebar with all controls
  /DeviceFrame.tsx       — Device frame overlays
  /GradientPicker.tsx    — Gradient selection grid
  /ExportButton.tsx      — Export with free/pro logic
  /UpgradeModal.tsx      — Upgrade prompt modal
  /Header.tsx            — Simple header with logo
/lib
  /gradients.ts          — Gradient presets
  /stripe.ts             — Stripe client setup
  /canvas-renderer.ts    — Canvas rendering logic
```

Build this as a complete, production-ready app. Make the UI beautiful — this is a design tool, it needs to look good. Use modern, clean design patterns. The gradients should be gorgeous. The preview should update in real-time as controls change.
