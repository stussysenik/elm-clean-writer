# Pure Write

A zero-distraction writing surface optimized for data permanence. Every keystroke is a transaction.

[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://elm-clean-writer.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)](https://vitejs.dev)

## Live Demo

**[https://elm-clean-writer.vercel.app](https://elm-clean-writer.vercel.app)**

> Deployed continuously on [Vercel](https://vercel.com) via Git integration. Every push to `main` triggers a new production deployment.

## Features

- **Zero-distraction editor** — Full-screen writing surface with no chrome
- **Multiple documents** — Create, switch between, and manage documents
- **Auto-save** — Debounced persistence to `localStorage` (swappable to SpacetimeDB)
- **Live stats** — Real-time word and character count
- **Themes** — Light, dark, paper, and midnight modes
- **PWA-ready** — Installable offline-capable app via Vite PWA
- **Type-safe** — Strict TypeScript with zero `any`
- **Immutable state** — Nanostores atomic stores; UI is a pure function of state

## Tech Stack

- **React 19** + **TypeScript 5.8** (strict mode)
- **Vite 6** — Build tool and dev server
- **Nanostores** — Atomic reactive state management
- **Vite PWA** — Service worker, offline support, manifest
- **Playwright** — End-to-end testing
- **Vitest** — Unit testing

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3002](http://localhost:3002)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server on port 3002 |
| `npm run build` | Type-check and production build |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | Run TypeScript compiler (no emit) |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run E2E tests (Playwright) |
| `./repro.sh` | Full CI validation script |

## Deployment

### Vercel (Production)

This project is configured for seamless deployment on **Vercel**.

1. Import the repository in the [Vercel Dashboard](https://vercel.com/new)
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`

Or deploy from the CLI:

```bash
npm i -g vercel
vercel --prod
```

- **Auto-deploy**: Pushing to `main` triggers a production deployment.
- **Preview Deployments**: Every pull request gets its own preview URL.
- **Edge Network**: Static assets served from Vercel's global CDN.

## Architecture

### UI = f(state)

Components subscribe to Nanostores and render derived state. No business logic lives in components.

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Component  │────▶│   Nanostore  │────▶│  Persistence    │
│  (React)    │◀────│   (Atom)     │◀────│  (localStorage  │
└─────────────┘     └──────────────┘     │   / SpacetimeDB)│
                                         └─────────────────┘
```

### Persistence Abstraction

`lib/persistence.ts` defines a `PersistenceAdapter` interface. The default implementation is `localStoragePersistence`; `spacetimePersistence` can be swapped in for real-time collaborative sync.

### Immutability

All state updates return new `Map` instances. No objects are mutated in place.

## Progressive Web App

- **Installable** — Add to home screen on mobile and desktop
- **Offline-capable** — Service worker caches assets via Workbox
- **Themed splash screen** — Dark/light manifest and status bar colors
- **Maskable icons** — Adaptive icon shapes on Android

## SpacetimeDB Integration (Optional)

For real-time sync and multiplayer collaboration:

1. Install the [SpacetimeDB CLI](https://spacetimedb.com/docs/getting-started)
2. Publish the module:
   ```bash
   cd server && spacetime publish clean-writer
   ```
3. Generate TypeScript bindings:
   ```bash
   spacetime generate --lang typescript --out-dir src/module_bindings
   ```
4. Uncomment the code in `src/lib/spacetimePersistence.ts`
5. Swap the adapter in `src/stores/document.ts`:
   ```ts
   import { spacetimePersistence } from '@/lib/spacetimePersistence';
   const persistence: PersistenceAdapter = spacetimePersistence;
   ```

## Project Structure

```
.
├── public/              # Static assets (icons, favicon, manifest)
├── src/
│   ├── components/      # React UI components
│   ├── lib/             # Utilities and persistence adapters
│   ├── stores/          # Nanostores state atoms and actions
│   ├── types/           # TypeScript interfaces
│   ├── App.tsx          # Root component
│   └── main.tsx         # Entry point
├── server/              # SpacetimeDB module (optional)
├── e2e/                 # Playwright end-to-end tests
├── index.html           # HTML entry
├── vite.config.ts       # Vite + PWA configuration
└── repro.sh             # Validation script
```

## License

MIT
