# शाही विवाह — Royal 3D Animated Wedding Website

https://mrityunjaydwived.github.io/anamika-shivam-vivah/

A mobile-first, strictly Hindi (Devanagari) 3D animated wedding website built with **Next.js (App Router) + TypeScript**, **Three.js / React Three Fiber / Drei**, **GSAP + Framer Motion + Lenis**, **Tailwind CSS**, **next-intl (`hi` only)**, **React Hook Form + Zod**, **Supabase**, and **Anthropic Claude API** ("मुंशी जी" AI assistant).

---

## Features Implemented (Per SRS)
- **Royal Gate Intro & 3D Hero**: 3D ornate palace doors with golden mandala loader, skip button, once-per-session playback, rotating 3D Mandap with mouse/gyroscope parallax, marigold petals, gold dust, glowing Diya countdown in Devanagari numerals, clickable Peacock/Elephant Easter eggs, and automatic 2D parallax fallback for low-end/non-WebGL devices.
- **Hindi-Only & Accessibility (`FR-14`)**: `<html lang="hi">`, Devanagari-subset Google Fonts (`Rozha One`, `Amita`, `Tiro Devanagari Hindi`, `Noto Sans Devanagari`), **Simple Mode (`सरल मोड`)** for elders (larger text, no 3D, reduced motion), Web Speech Hindi read-aloud (`सुनें`) on Events & Venue pages, and a **Roman-to-Devanagari typing helper** on all guest forms.
- **Content Pages**:
  - `/story`: Scroll-driven 3D camera fly-through timeline + Family cards & blessings.
  - `/events`: 3D flip cards revealing Hindi ritual meanings, dress-code moodboard, per-event `.ics` calendar downloads, and live `"अभी चल रहा है / अगला कार्यक्रम"` badges.
  - `/venue` & `/stay`: Embedded maps + Google Maps deep links, Indore airport/station/bus stand routes, coordinator click-to-call & WhatsApp, recommended hotels, and Indore food/sightseeing guide.
  - `/faq`: FAQ accordion, Reception Seat/Table Finder, and optional Digital Shagun UPI card.
- **Guest Flow**:
  - `/rsvp`: Per-event attendance, meal preference (`शाकाहारी / जैन / अन्य`), arrival/departure & pickup request, code-based editing until cutoff, honeypot & rate limiting, celebratory confirmation.
  - `/invite/[code]`: Personalized invite showing only invited events, dynamic Hindi PNG Open Graph card (`/api/og/invite/[code]`), downloadable PNG invite card, print-to-PDF, and 1-click WhatsApp share.
- **Interactive Zone**:
  - `/gallery`: 3D floating palace frames carousel, lazy-loaded grid, teaser video player, and zoomable lightbox.
  - `/wishes`: 3D night-sky floating lanterns blessing wall, optional photo/voice-note attachments, and 1st-anniversary **Time Capsule**.
  - `/fun`: Couple quiz with Bride-side vs Groom-side scoreboard, HTML5 Canvas **Royal Photo Booth** (selfie/webcam + pagdi/dupatta/crown overlays + PNG download), and Song Request voting.
  - `/live`: YouTube Live embed, QR table card + validated guest photo/video uploads, and Post-Wedding `"सप्रेम धन्यवाद"` album mode.
- **Protected Admin (`/admin`) & "मुंशी जी" AI (`/api/munshi-ji`)**:
  - Manage guests, CSV import/export, 1-click WhatsApp invite links, live broadcast announcements, wedding date/Thank You mode CMS, wishes/photo moderation, table numbers, and pickup driver assignments.
  - Floating **मुंशी जी** assistant powered by Claude API (with deterministic wedding-data fallback) replying exclusively in Hindi.

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your credentials (the app also runs cleanly in local preview mode with seeded data if Supabase/Claude keys are left blank):
   ```bash
   cp .env.example .env.local
   ```

3. **Set up Supabase (Recommended for Production)**:
   - Create a project on [Supabase](https://supabase.com).
   - Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.
   - Optionally run [`supabase/seed.sql`](./supabase/seed.sql) for initial sample data.
   - Create an admin user in Supabase Auth (or use `ADMIN_PREVIEW_PIN` in `.env.local` for local access).

4. **Customize Wedding Content (No component edits needed)**:
   Edit [`src/config/wedding.config.ts`](./src/config/wedding.config.ts) to update bride/groom names, dates, venues, events, hotels, family members, and quiz questions.
   To swap in custom Draco-compressed `.glb` 3D models, place them in `public/models/` and set `assets.gateModelUrl` / `assets.palaceModelUrl` in `src/config/wedding.config.ts`.

5. **Run Development / Production Server**:
   ```bash
   npm run dev      # http://localhost:3000
   npm run build    # Production build
   npm run start    # Start production server
   ```

---

## Deploy to Vercel + Cloudflare

1. Push this repository to GitHub/GitLab (ensure `.env.local` and real guest PII stay out of git).
2. Import the project in **Vercel** and add all variables from `.env.example` in **Project Settings → Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://priya-aarav-vivah.in`) so WhatsApp Open Graph previews resolve properly.
4. Point your custom domain DNS via **Cloudflare** (Proxy enabled + SSL Strict) to Vercel for global edge caching and DDoS/rate-limit protection.
