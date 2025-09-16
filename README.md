# PWA Prototype

A minimal Progressive Web App scaffold built with Vite + React, featuring a manual service worker, offline fallback page, and web app manifest.

## Features

- Vite + React fast dev environment
- Web App Manifest (`manifest.webmanifest`)
- Manual Service Worker with:
  - Precache of app shell + offline.html
  - Runtime cache for HTML navigation (network-first) with offline fallback
  - Runtime cache for images / JS / CSS (cache-first after first fetch)
- Offline detection UI state
- Basic styling and placeholder icons

## Getting Started

Install dependencies:

```sh
npm install
```

Run development server:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

Preview production build:

```sh
npm run preview
```

## Service Worker

File: `public/service-worker.js`

- Updates when you change its content; version bump via `CACHE_VERSION` constant
- Strategy summary:
  - Navigate requests: network-first, fallback to cache/offline page
  - Static assets: cache-first after first fetch

To force an update: increment `CACHE_VERSION` and reload after new build.

## Manifest & Icons

File: `public/manifest.webmanifest` references placeholder icons in `public/icons/`. Replace with proper PNG images (square, no rounded corners) and ensure sizes match.

## Offline Testing

1. Run `npm run dev` or preview build.
2. Open app in Chrome.
3. Check Application > Service Workers panel (should be active).
4. Simulate offline (DevTools > Network > Offline) and refresh. Offline page appears for uncached routes.

## Next Steps / Enhancements

- Convert to TypeScript
- Add routing (React Router) + dynamic data caching
- Add Workbox build integration for revisioned precache
- Add push notifications & background sync
- Add automated Lighthouse CI script
- Add tests (Vitest + React Testing Library)

## License

MIT (replace or update as needed)
