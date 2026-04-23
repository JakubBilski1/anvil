# Anvil — Landing Page

> AI coaching. Sharpened on iron.

A modern, conversion-focused landing page for **Anvil**, the AI training and nutrition engine for serious athletes. Works standalone, or plugs into **OnyxFit** (our sibling trainer-client platform) for coach-in-the-loop workflows.

## What Anvil is

- **AI Training Coach** — personalized programs generated from goal, experience, schedule, and equipment.
- **AI Nutrition Engine** — adaptive meal plans, macros, recipes, recalibrated weekly.
- **Deep Workout Tracking** — every rep, set, RPE, and volume; plateau detection.
- **Smart Calorie Log** — photo-based food entry, AI-estimated macros.
- **Wearable Intelligence** — Whoop, Apple Health, Garmin, Oura; readiness scoring.

## Stack

- [Next.js 14](https://nextjs.org) — App Router
- [Tailwind CSS](https://tailwindcss.com) — with full light/dark theming (class strategy)
- [Lucide React](https://lucide.dev) — icon set
- Inline shadcn-style UI primitives (`Button`, `Card`, `Input`, `Badge`, `ThemeToggle`)

## Design language

Matches the OnyxFit family — dark-first / light-ready, zinc + rust-orange forge accent. Theme saved to `localStorage` under `anvil-theme` and hydrated pre-paint to avoid FOUC.

## Sections

1. **Hero** — "AI coaching. Sharpened on iron." + waitlist CTA.
2. **Stats** — 4 credibility metrics.
3. **Features** — AI Training Coach, AI Nutrition Engine, Deep Workout Tracking, Smart Calorie Log.
4. **How It Works** — Define → Train → Transform.
5. **Use Modes** — Solo Mode (pure AI coach) vs. Coach-Linked Mode (via OnyxFit).
6. **Beyond the Basics** — 6 advanced capabilities (wearable sync, adaptive progressions, body comp, habits, recovery, weekly AI check-in).
7. **OnyxFit Bridge** — companion product callout.
8. **Founding 100** — scarcity tier with lifetime perks.
9. **FAQ** — 7 questions.
10. **Closing CTA** — Founding-member pitch with a second waitlist form.
11. **Footer** — minimal brand + copyright.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Wiring up the waitlist

The form in `app/page.tsx` currently calls a local `setSubmitted(true)`. Replace the body of `handleSubmit` with a POST to your email service.

## License

© Anvil. All rights reserved.
