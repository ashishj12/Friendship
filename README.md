# Friendship Day — Cinematic Website

An emotionally cinematic, premium-quality Friendship Day website built with Next.js. Every scroll feels like entering a new movie scene.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Personalization

### 1. Photos

This project no longer includes photos or image placeholders. Image-related scenes and placeholder assets were removed.

### 2. Music

Place your background music file at:

```
public/music/background.mp3
```

Update the path in `lib/config.ts` → `siteConfig.musicPath` if using a different filename.

### 3. Text & Messages

Edit `lib/config.ts` to customize:

- Friend's name and your name
- Intro lines and hero quote
- Memory timeline captions
- Polaroid hover texts
- Heart click messages
- The heartfelt letter
- Finale message and credits

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion
- GSAP + ScrollTrigger
- React Three Fiber + Three.js
- Lenis Smooth Scroll
- Howler.js (background music)
- React Icons

## Scenes

1. **Opening Movie Intro** — Logo animation, cinematic text, tap to begin
2. **Loading Memories** — Cinematic loading bar
3. **Hero Reveal** — Ken Burns effect with quote overlay
4. **Memory Timeline** — Scroll-pinned storytelling sections
5. **Floating Polaroids** — Interactive photo cards with hover effects
6. **3D Memory Tunnel** — Three.js tunnel of floating photos
7. **Interactive Heart** — Click to reveal hidden messages
8. **Letter** — Unfolding paper with typewriter animation
9. **Starry Sky** — Stars form a heart constellation
10. **Photo Mosaic** — (removed) Images were removed from the project
11. **Ending Credits** — Movie-style rolling credits

## Project Structure

```
app/                  → Next.js app router
components/
  scenes/             → Each cinematic scene
  effects/            → Film grain, particles, lens flare
  ui/                 → Music player, glass cards
hooks/                → Lenis, music, parallax hooks
lib/                  → Config and utilities
public/
  images/             → (removed) image placeholders cleared
  music/              → Background music here
```

## Build for Production

```bash
npm run build
npm start
```

Made with love for Friendship Day ❤️
