# Development Status — Royal Hindu Wedding & Janeu Sanskar Website

## Current Implementation Summary
- **Wedding Couple**: **अनामिका शर्मा (ANAMIKA)** ♥ **शिवम त्रिपाठी (SHIVAM)**
- **Wedding Date**: **29 जनवरी 2027** (Tilak on **25 जनवरी 2027**, Janeu Sanskar on **29 जनवरी 2027 Morning**, Shubh Vivah on **29 जनवरी 2027 Night**)
- **Venues**:
  - **अक्षत मैरिज गार्डन, त्योंथर, रीवा (म.प्र.)** — शुभ तिलक एवं शुभ विवाह
  - **शर्मा सदन, वार्ड नं. 1, त्योंथर, रीवा (म.प्र.)** — पावन जनेऊ संस्कार
- **Contacts (Sharma Parivar Only)**: `9340320550`, `9993972546`

## Reusable Wedding Components (`src/components/wedding/`)
1. **`WeddingHero3D.tsx`**: Royal Hindu wedding hero featuring `॥ श्री गणेशाय नमः ॥`, `॥ शुभ विवाह ॥`, `अनामिका ♥ शिवम` / `ANAMIKA ♥ SHIVAM`, wedding date, live Diya countdown, and `.ics` / fireworks / WhatsApp actions.
2. **`BrideGroomScene.tsx`**: Layered 3D-parallax interactive Dulha & Dulhan showcase using the actual uploaded couple portraits (`public/images/dulha.webp` and `public/images/dulhan.webp` split cleanly from `public/images/dulha-dulhan.jpg`) inside a royal floral mandap arch with idle breathing, gentle sway, golden aura, Diyas, and `ANAMIKA ♥ SHIVAM` crest.
3. **`WeddingDecorations.tsx`**: Traditional Hindu decorative elements (`AnimatedDiya`, `RangoliCorner`, `MarigoldGarlandHang`, Kalash, and auspicious Sanskrit motifs).
4. **`JaneuSanskarSection.tsx` & `JaneuGroupPortrait.tsx`**: Dedicated, visually independent `॥ उपनयन संस्कार ॥` ("तीन पावन संस्कार, एक यादगार अवसर") section displaying the actual combined three-person group photograph (`public/images/janeu-sanskar-group.webp` / `.jpg`, uncropped to preserve all three identities), caption (`पावन उपनयन संस्कार`), Hindi description, and honoree names (`आदर्श शर्मा`, `सिद्धार्थ शर्मा`, `मृत्युंजय शर्मा`).
5. **`FloatingFlowerPetals.tsx`**: Lightweight GPU-composited floating rose and marigold petals (respects `prefers-reduced-motion`).

## Performance, Accessibility & Audio
- Zero-rerender `requestAnimationFrame` 3D tilt (`Tilt3DCard.tsx`), GPU-composited CSS 3D parallax (`Royal3DStage.tsx`, `VenueMini3D.tsx`), and blur-free HTML5 Canvas fireworks (`RoyalFireworks.tsx`).
- **Continuous Ganesh Mantra Autoplay**: The downloaded `Vakratunda Mahakaya` Ganesh Mantra (`public/audio/ganesh-mantra.mp3` with `.ogg` fallback) attempts automatic looped playback on page load (and automatically unlocks on the first pointer/touch/key interaction if blocked by browser autoplay rules) with no UI stop/mute control.
- All motion keyframes pause cleanly under `@media (prefers-reduced-motion: reduce)`.
