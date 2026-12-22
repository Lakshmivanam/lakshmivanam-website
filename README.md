# Lakshmi vanam — Website (`lakshmivanam.com`)

A Next.js 15 App Router website for **Lakshmi vanam**, inspired by the terracotta octagonal pavilion, lantern-lit veranda swing, warm lime-plaster tones, and misty elevated stilt cabin.

## Routes

- `/` — Editorial split hero (preserving the full brand wordmark & roofline), quick date/guest/WhatsApp bar, sanctuary story, featured stays, slow living moments, misty forest highlight, policies preview, and direct inquiry form
- `/stays` — Overview & comparison of **The Octagonal Hill Pavilion** and **The Misty Stilt Cabin**
- `/stays/hill-pavilion` & `/stays/misty-stilt-cabin` — Detail pages with uncropped photo switcher, amenities, terrain notes, and stay-specific booking form
- `/gallery` — Filterable photography gallery with keyboard-accessible lightbox (`Esc`, `←`, `→`)
- `/policies` — Transparent check-in/out, booking/cancellation, quiet-hours, and terrain policies
- `/contact` — Direct WhatsApp booking flow and inquiry form
- `/api/inquiry` — Hardened `POST` route with Zod validation, input sanitization, honeypot field, body-size cap (16 KB), bounded in-memory rate limiting, optional HTTPS webhook forwarding, and safe `https://wa.me/...` deep link

## Setup & Commands (run in Termux / terminal)

```bash
cd ~/projects/lakshmivanam-website

# 1. Install dependencies
npm install

# 2. Crop corner UI icons (mute button & 1/2 badges) and optimize raw photos into public/images/
# Automatically uses sharp -> ImageMagick (magick/convert) -> ffmpeg -> Python Pillow
npm run optimize-images

# 3. Configure real WhatsApp number, phone, email, and optional webhook
cp .env.example .env.local
# Edit .env.local (or update defaults in src/data/resort.ts)

# 4. Verify types, lint, and production build
npx tsc --noEmit
npm run lint
npm run build

# 5. Start locally
npm run dev
```

## Raw Photo Crop Map (`scripts/optimize-images.mjs`)

| Source (`assets/raw/`) | Output (`public/images/`) | Corner UI Crop |
| --- | --- | --- |
| `hero-branding.jpg` | `hero-branding.jpg` / `.webp` | Bottom 8% (removes mute icon) |
| `veranda-swing.jpg` | `veranda-swing.jpg` / `.webp` | None (clean photo) |
| `exterior-hill.jpg` | `exterior-hill.jpg` / `.webp` | Bottom 11% (removes mute icon) |
| `stilt-cabin-mist-1.jpg` | `stilt-cabin-mist-1.jpg` / `.webp` | Top 8% & bottom 8% (removes `1/2` pill & mute icon) |
| `stilt-cabin-mist-2.jpg` | `stilt-cabin-mist-2.jpg` / `.webp` | Top 8% & bottom 8% (removes `2/2` pill & mute icon) |

> **Tip for Termux:** `ffmpeg` (`pkg install ffmpeg`) or `imagemagick` (`pkg install imagemagick`) works reliably on Android arm64 without needing native `sharp` compilation.
