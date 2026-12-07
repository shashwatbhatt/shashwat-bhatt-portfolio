# Shashwat Bhatt — Personal Portfolio

A responsive personal portfolio built with Next.js App Router, TypeScript and custom CSS.

## Getting started

Requirements: Node.js 20.9+

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Project structure

- `src/app/page.tsx` — portfolio page and section composition
- `src/app/globals.css` — responsive visual system and styles
- `src/data/content.ts` — editable portfolio content (projects, experience, testimonials, skills)
- `public/` — static assets

## Content notes

This first implementation is based on the supplied Notion portfolio. Project and testimonial copy is included in `src/data/content.ts` so it can be edited without changing the page layout.

The hero currently uses a typographic monogram placeholder rather than a profile photograph. Add your approved portrait to `public/` and replace the monogram in `src/app/page.tsx` when ready.

## Deploy

Recommended: import the GitHub repository into Vercel. Vercel detects Next.js and configures the build automatically.
