# Spec: Clean Writer Rewrite (SpacetimeDB Edition)

## Objective
A zero-distraction, human-ergonomic writing surface optimized for data permanence via SpacetimeDB. Every keystroke is a transaction. The UI gets out of the way — the text is the interface.

**User stories:**
- As a writer, I open the app and immediately start typing with zero load time.
- As a writer, my text is persisted automatically without any save button.
- As a writer, I can switch between light/dark themes to match my mood.
- As a writer, I can access my documents from any device after signing in.

**Success criteria:**
- First Contentful Paint < 500ms on 4G.
- Time to Interactive < 1s.
- Every keystroke persists to SpacetimeDB within 200ms (debounced).
- Bundle size < 50KB gzipped (excluding SpacetimeDB WASM).
- Works offline with local queue; syncs when connection resumes.

## Tech Stack
- **Framework:** React 19.0.0 (minimal, familiar, concurrent features)
- **Language:** TypeScript 5.8 (strict mode)
- **Bundler:** Vite 6.x
- **State:** Nanostores 0.11 (atomic, minimal, no prop drilling)
- **Persistence:** SpacetimeDB 1.0 (local + cloud sync)
- **Styling:** CSS custom properties (no CSS-in-JS runtime)
- **Testing:** Vitest + Playwright

## Commands
```bash
# Dev
npm run dev

# Build
npm run build

# Test unit
npm run test

# Test e2e
npm run test:e2e

# Lint
npm run lint

# Type check
npm run typecheck
```

## Project Structure
```
src/
  main.tsx              → Entry point
  App.tsx               → Root component (dumb, wires stores)
  index.css             → Global styles + CSS variables
  stores/
    document.ts         → Document state (Nanostores + SpacetimeDB)
    theme.ts            → Theme state
    settings.ts         → User settings
  components/
    Editor.tsx          → The writing surface
    ThemeToggle.tsx     → Light/dark toggle
    DocumentList.tsx    → Sidebar document list
  lib/
    spacetime.ts        → SpacetimeDB client initialization
    debounce.ts         → Generic debounce utility
  types/
    index.ts            → Shared TypeScript types
public/
  favicon.svg
index.html
vite.config.ts
tsconfig.json
package.json
```

## Code Style
- **Functional, immutable:** No `let` for state. No class components.
- **UI = f(state):** Components receive data via props or subscribe to Nanostores. No business logic in components.
- **Single Responsibility:** If a function needs a boolean flag, extract it.
- **Explicit types:** No `any`. Return types on all exported functions.
- **File naming:** PascalCase for components, camelCase for utilities, kebab-case for CSS.

Example:
```typescript
import { atom } from 'nanostores';
import { useStore } from '@nanostores/react';

// Store (logic layer)
export const $content = atom<string>('');
export const updateContent = (text: string): void => {
  $content.set(text);
};

// Component (UI layer)
export const Editor: React.FC = () => {
  const content = useStore($content);
  return (
    <textarea
      value={content}
      onChange={(e) => updateContent(e.target.value)}
      className="editor"
    />
  );
};
```

## Testing Strategy
- **Unit:** Vitest for stores and utilities (100% coverage on stores).
- **E2E:** Playwright for critical paths: open → type → persist → reload → data present.
- **No component snapshot tests:** They break too easily; prefer behavior tests.

## Boundaries
- **Always:** Run `npm run typecheck` before committing. Keep components under 100 LOC.
- **Ask first:** Adding new dependencies, changing the SpacetimeDB schema, adding auth providers.
- **Never:** Commit `.env` files, use `localStorage` for document data (SpacetimeDB only), add feature flags.

## Open Questions
- SpacetimeDB server endpoint: `ws://localhost:3000` for local dev (configurable via `.env`).
- Auth: Deferred to v2. Local-only identity for v1 (device-bound).
