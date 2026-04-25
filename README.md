# Clean Writer

A zero-distraction writing surface optimized for data permanence. Every keystroke is a transaction.

## Stack
- React 19 + TypeScript 5.8 (strict)
- Vite 6
- Nanostores (atomic state)
- SpacetimeDB-ready architecture

## Quick Start
```bash
npm install
npm run dev
```

Open [http://localhost:3002](http://localhost:3002)

## Commands
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | E2E tests (Playwright) |
| `./repro.sh` | Full validation |

## SpacetimeDB Integration
1. Install [SpacetimeDB CLI](https://spacetimedb.com/docs/getting-started)
2. Publish the module: `cd server && spacetime publish clean-writer`
3. Generate bindings: `spacetime generate --lang typescript --out-dir src/module_bindings`
4. Uncomment the code in `src/lib/spacetimePersistence.ts`
5. Swap the adapter in `src/stores/document.ts`

## Architecture
- **UI = f(state):** Components subscribe to Nanostores; no business logic in UI.
- **Persistence abstraction:** `lib/persistence.ts` defines the interface. `localStoragePersistence` is the default; `spacetimePersistence` is the target.
- **Immutability:** All state updates return new Maps; no mutations in place.
