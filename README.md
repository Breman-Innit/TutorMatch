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
- Responsive home page and shared site layout
- Student sign-up and sign-in UI
- Student verification UI
- Tutor application wizard UI
- Tutor discovery, profile, and booking previews using sample data
- Student, tutor, and administrator dashboard previews, including local-only admin review controls
- Fictional message, notification, and completed-session review previews on student and tutor dashboards

These are frontend prototypes; most flows do not yet persist data or perform real authentication, verification, applications, or bookings.

## Project plan
See [docs/DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md) for the requirements-to-progress review, current milestone, decisions still open, and development order. Keep that plan updated as implementation and product decisions progress.
