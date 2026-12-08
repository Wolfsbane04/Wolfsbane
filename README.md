# Ashlin & Ashna Wedding Invitation

A Vite + vanilla JavaScript project converted from the supplied standalone HTML invitation.

## Requirements
- Node.js 18+ (20+ recommended)

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
- `index.html` — invitation markup and page metadata
- `src/style.css` — original invitation styling
- `src/main.js` — interactions, animation, countdown, scratch-to-reveal, music and RSVP handling
- `public/assets/wedding-music.mp3` — extracted background music
- `public/assets/couple-photo-1.jpg` — extracted embedded couple photo

## RSVP storage
The original page attempts to use an optional hosted `claude.use('db')` integration and falls back to browser `localStorage`. The project keeps that behavior: without the hosted integration, RSVPs are saved in the visitor's browser and are not automatically shared with the couple. Configure a real backend before publishing if centralized RSVP collection is required.
