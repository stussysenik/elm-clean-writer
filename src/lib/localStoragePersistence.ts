import type { PersistenceAdapter } from '@/lib/persistence';
import type { Document } from '@/types';

const PREFIX = 'cw:doc:';

export const localStoragePersistence: PersistenceAdapter = {
  name: 'localStorage',

  async loadAll(): Promise<Map<string, Document>> {
    const map = new Map<string, Document>();
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key?.startsWith(PREFIX)) continue;
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const doc: Document = JSON.parse(raw);
        map.set(doc.id, doc);
      }
    } catch { /* ignore */ }
    return map;
  },

  async save(doc: Document): Promise<void> {
    try {
      localStorage.setItem(`${PREFIX}${doc.id}`, JSON.stringify(doc));
    } catch { /* ignore */ }
  },

  async delete(id: string): Promise<void> {
    try {
      localStorage.removeItem(`${PREFIX}${id}`);
    } catch { /* ignore */ }
  },

  onChange(callback): () => void {
    const handler = (e: StorageEvent): void => {
      if (!e.key?.startsWith(PREFIX)) return;
      localStoragePersistence.loadAll().then((docs) => callback(docs));
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  },
};
