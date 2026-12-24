# TutorMatch

Peer tutoring marketplace for university students (starting with Pentecost University).

## Run it

    pnpm install
    pnpm dev

Open http://localhost:3000

No pnpm? Use `npm install` and `npm run dev` instead.

## Stack
Next.js (App Router), React, TypeScript, Tailwind CSS v4 (tokens in `app/globals.css`), motion, lucide-react.

## Structure
- `app/`: pages, layout, global styles
- `components/ui/`: button, input, chip, empty state
- `components/site/`: header, footer, tutor card, search and other shared pieces
- `components/motion/`: scroll and headline animations
- `lib/`: helpers, nav links, placeholder data (`sample-data.ts`)

## Built so far
- Home page
