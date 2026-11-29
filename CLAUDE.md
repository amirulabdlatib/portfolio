@AGENTS.md

# Portfolio

## Design

The design spec is in `docs/DESIGN.md`. Read it before working on any UI, and
follow its colour tokens, typography, layout, components, accessibility and
animation rules.

## Skills

Use the `modern-web-guidance` skill when coding. Invoke it **before** writing or
changing any HTML, CSS, client-side JavaScript or React/Next.js UI code, and
follow the guidance it returns.

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript (strict)
- React Compiler is enabled in `next.config.ts`
- Tailwind CSS v4, loaded through the `@tailwindcss/turbopack` loader in
  `next.config.ts`; theme tokens live in `src/app/globals.css`
- Biome for linting and formatting
- Source is in `src/`; the `@/*` import alias maps to `src/*`

## Commands

- `npm run dev` - start the dev server
- `npm run build` - production build
- `npm run lint` - run Biome checks
- `npm run format` - format with Biome
