# PWA Prototype Scope & Assumptions

This prototype sets up a minimal Progressive Web App using:

- Build tool: Vite (fast dev server, ESM build)
- Framework: React 18 + ReactDOM
- Language: JavaScript (can be migrated to TypeScript later)
- PWA Features: Web App Manifest, Service Worker (manual implementation), Offline caching strategy (precaching + runtime cache), Offline fallback page
- Icons: Placeholder assets; replace with real app icons later
- Styling: Minimal global CSS

## Goals

- Fast local iteration (`npm run dev`)
- Basic offline support for core shell (index.html, JS bundles, CSS, offline page)
- Runtime caching for navigation/doc requests and same-origin images
- Simple structure easy to extend

## Non-Goals (yet)

- Full TypeScript configuration
- Advanced SW strategies (Background Sync, Push, Broadcast Channel)
- Workbox integration (manual SW kept explicit)
- Testing setup (Jest/Vitest) – can be added later

## Next Step Candidates

- Add TypeScript (tsconfig, types)
- Add Vitest + React Testing Library
- Add workbox-build for more robust precache manifest
- Add CI workflow
- Add Lighthouse CI script
