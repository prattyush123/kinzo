# Kinzo — Designed to Empower

Working student and parent prototype built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

Requires Node.js 20.19+ or 22.12+.

Run npm ci --legacy-peer-deps, then npm run dev. Open the localhost URL printed by Vite.

The supplied local-demo entry point opens sample student and parent profiles. Add ?role=parent to the URL for the parent view. Learning records are saved in browser localStorage.

## Architecture

- src/app/App.tsx selects the application screens and profile.
- src/app/pages contains learning, school records, safety and parent interfaces.
- src/app/contexts/LearningContext.tsx handles lesson completion and progress.
- src/app/contexts/ERPContext.tsx manages school-record data.
- src/app/data/courseData.ts supplies the initial learning content.
- src/local-demo.ts routes Supabase key-value requests to local browser storage.
- src/app/supabase/functions/server contains the original Hono/Deno backend and PostgreSQL key-value helper.

The hosted backend requires Supabase configuration and environment-provided credentials. The local demonstration uses sample health, location and school records. AI, alerts and hosted authentication require connected services.

## Build

Run npm run build to generate dist/.

## Team

Prattyush Dwivedi, Jeffin Jacob Thomas and Parvathi Unikkat.

See ATTRIBUTIONS.md for third-party acknowledgements.
