# Implementation Plan: Clean Writer Rewrite

## Overview
Strip clean-writer to its absolute essence: a full-screen typewriter that persists every keystroke to SpacetimeDB. No syntax highlighting, no song mode, no drag-to-trash, no markdown preview — just text, themes, and permanence.

## Architecture Decisions
1. **Nanostores over Context:** Atomic, subscription-based, zero prop drilling, <1KB.
2. **SpacetimeDB over localStorage:** True data permanence with sync. Local SQLite backing.
3. **CSS Variables over CSS-in-JS:** Zero runtime cost, instant theme switching.
4. **React 19 retained:** Fastest path; original was React. Use `use()` and `useOptimistic` where appropriate.

## Task List

### Phase 1: Scaffold
- [ ] Task 1: Initialize Vite + React 19 + TypeScript project
- [ ] Task 2: Install and configure Nanostores, SpacetimeDB SDK, strict TS
- [ ] Task 3: Set up CSS variables for themes (light/dark presets)
- [ ] Task 4: Create directory structure (stores/, components/, lib/, types/)

### Checkpoint: Scaffold
- [ ] `npm run dev` starts without errors
- [ ] `npm run typecheck` passes

### Phase 2: Core Engine
- [ ] Task 5: Implement SpacetimeDB client module (lib/spacetime.ts)
- [ ] Task 6: Implement document store (stores/document.ts) with Nanostores
- [ ] Task 7: Implement theme store (stores/theme.ts)
- [ ] Task 8: Implement Editor component (fullscreen textarea, no chrome)
- [ ] Task 9: Wire App.tsx with stores and Editor

### Checkpoint: Core Engine
- [ ] Type in editor → text appears
- [ ] Reload page → text persists (via SpacetimeDB)
- [ ] Theme toggle works instantly

### Phase 3: Polish
- [ ] Task 10: Add DocumentList sidebar (collapsible)
- [ ] Task 11: Add debounced auto-save with visual indicator
- [ ] Task 12: Configure build, PWA manifest, favicon
- [ ] Task 13: Write Playwright E2E test (type → reload → verify)
- [ ] Task 14: Write repro.sh

### Checkpoint: Complete
- [ ] All tests pass
- [ ] Build succeeds with no errors
- [ ] repro.sh returns exit code 0

## Risks and Mitigations
| Risk | Impact | Mitigation |
|------|--------|------------|
| SpacetimeDB WASM bundle size | Medium | Lazy load the module; show skeleton until ready |
| SpacetimeDB server not running | High | Graceful fallback to in-memory + retry loop |
| Strict TS migration friction | Low | Fix errors incrementally, never bypass compiler |
