import type { PersistenceAdapter } from '@/lib/persistence';
import type { Document } from '@/types';

// SpacetimeDB persistence adapter.
// To activate:
// 1. Install spacetime CLI: https://spacetimedb.com/docs/getting-started
// 2. Publish the module in server/lib.rs
// 3. Generate TypeScript bindings: spacetime generate --lang typescript --out-dir src/module_bindings
// 4. Uncomment the imports below and implement the connection logic.
// 5. Switch the adapter in stores/document.ts

/*
import { DbConnection } from '@/module_bindings';

const CONNECTION = DbConnection.builder()
  .withUri(import.meta.env.VITE_SPACETIME_URI || 'ws://localhost:3000')
  .withModuleName('clean-writer')
  .onConnect(() => console.log('[spacetime] connected'))
  .onDisconnect(() => console.log('[spacetime] disconnected'))
  .build();
*/

export const spacetimePersistence: PersistenceAdapter = {
  name: 'spacetimeDB',

  async loadAll(): Promise<Map<string, Document>> {
    // TODO: Replace with actual SpacetimeDB query once bindings are generated.
    // return new Map(CONNECTION.db.document.values().map(d => [d.id, {
    //   id: d.id,
    //   title: d.title,
    //   content: d.content,
    //   updatedAt: d.updated_at.toMillis(),
    // }]));
    console.warn('[spacetime] loadAll called but module bindings not generated yet');
    return new Map();
  },

  async save(_doc: Document): Promise<void> {
    // TODO: Call reducer via generated bindings.
    // CONNECTION.reducers.updateDocument(doc.id, doc.title, doc.content);
    console.warn('[spacetime] save called but module bindings not generated yet');
  },

  async delete(_id: string): Promise<void> {
    // TODO: Call reducer via generated bindings.
    // CONNECTION.reducers.deleteDocument(id);
    console.warn('[spacetime] delete called but module bindings not generated yet');
  },

  onChange(): () => void {
    // TODO: Subscribe to table updates via generated bindings.
    // CONNECTION.db.document.onInsert(() => { ... });
    // CONNECTION.db.document.onUpdate(() => { ... });
    // CONNECTION.db.document.onDelete(() => { ... });
    return () => {};
  },
};
