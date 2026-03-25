# Sector-9 Procedural SCP Demo

This repository contains a runnable Three.js demo blueprint for a procedural SCP-style containment facility. It focuses on the hybrid grammar + Wave Function Collapse generator, SCP behavior framework, story triggers, and the Vercel serverless backend layout described in `requirement.md`.

## Features
- Grammar + WFC + Perlin noise lab generation with configurable seeds
- PBR material loader for metal, concrete, and glass treatments
- Uploadable SCP entities with behavior inheritance and trigger hooks
- JSON-driven mission state machine and dialogue UI overlay
- Vercel serverless API endpoints that link to Cloudflare R2 and Supabase

## Quick Start
1. Install dependencies:
   ```bash
   npm install three @supabase/supabase-js
   ```
2. Use a bundler or dev server with TypeScript support (e.g. Vite) and point the entry to `src/core/main.ts`.
3. Provide environment variables locally in `.env.local` matching `vercel.json` placeholders before testing API routes.

## Directory Highlights
- `src/worldgen/` holds the procedural generator modules.
- `src/gameplay/` contains player controller, SCP AI, and narrative systems.
- `api/` provides Vercel serverless routes for uploads, lore content, and AI behavior synthesis.
- `public/` hosts placeholder textures, models, and audio.

## Demo Flow
1. Player spawns in a generated containment wing and immediately triggers `enter_containment_lab` dialogue + siren.
2. Entering the control room reveals mission lore panels and spawns `scp_173` via mission state machine.
3. Looking away from the entity fires `player_look_away`, causing a rapid chase—players must maintain line of sight.
4. Recovering the archive drive updates objectives and enables the extraction elevator trigger to conclude the run.

See inline code comments for more detailed guidance on extending each system.
