import { atom, computed } from 'nanostores';
import { debounce } from '@/lib/debounce';
import { localStoragePersistence } from '@/lib/localStoragePersistence';
import type { PersistenceAdapter } from '@/lib/persistence';
import type { Document } from '@/types';

const ACTIVE_KEY = 'cw:active';

const generateId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

const createEmptyDoc = (): Document => ({
  id: generateId(),
  title: '',
  content: '',
  updatedAt: Date.now(),
});

const loadActiveId = (): string | null => {
  try {
    return localStorage.getItem(ACTIVE_KEY);
  } catch { return null; }
};

const saveActiveId = (id: string): void => {
  try {
    localStorage.setItem(ACTIVE_KEY, id);
  } catch { /* ignore */ }
};

// Choose persistence adapter. Swap to spacetimePersistence after generating bindings.
const persistence: PersistenceAdapter = localStoragePersistence;

const firstDoc = createEmptyDoc();

export const $documents = atom<Map<string, Document>>(new Map([[firstDoc.id, firstDoc]]));
export const $activeId = atom<string>(firstDoc.id);

// Async hydration from persistence
persistence.loadAll().then((initialDocs) => {
  if (initialDocs.size === 0) return;
  $documents.set(initialDocs);
  const savedActive = loadActiveId();
  $activeId.set(
    savedActive && initialDocs.has(savedActive)
      ? savedActive
      : Array.from(initialDocs.keys())[0]
  );
});

export const $activeDocument = computed([$documents, $activeId], (docs, id) => {
  return docs.get(id) ?? createEmptyDoc();
});

export const $documentList = computed($documents, (docs) =>
  Array.from(docs.values()).sort((a, b) => b.updatedAt - a.updatedAt)
);

export const $wordCount = computed($activeDocument, (doc) => {
  if (!doc.content) return 0;
  return doc.content.trim().split(/\s+/).filter(Boolean).length;
});

export const $charCount = computed($activeDocument, (doc) => doc.content.length);

const persistActive = debounce(() => {
  const doc = $activeDocument.get();
  if (!doc) return;
  persistence.save(doc);
}, 300);

export const updateContent = (content: string): void => {
  const doc = $activeDocument.get();
  if (!doc) return;
  const updated: Document = { ...doc, content, updatedAt: Date.now() };
  const next = new Map($documents.get());
  next.set(updated.id, updated);
  $documents.set(next);
  persistActive();
};

export const updateTitle = (title: string): void => {
  const doc = $activeDocument.get();
  if (!doc) return;
  const updated: Document = { ...doc, title, updatedAt: Date.now() };
  const next = new Map($documents.get());
  next.set(updated.id, updated);
  $documents.set(next);
  persistence.save(updated);
};

export const setActiveDocument = (id: string): void => {
  if (!$documents.get().has(id)) return;
  $activeId.set(id);
  saveActiveId(id);
};

export const createDocument = async (): Promise<void> => {
  const doc = createEmptyDoc();
  const next = new Map($documents.get());
  next.set(doc.id, doc);
  $documents.set(next);
  $activeId.set(doc.id);
  await persistence.save(doc);
  saveActiveId(doc.id);
};

export const deleteDocument = async (id: string): Promise<void> => {
  const docs = $documents.get();
  if (docs.size <= 1) return;
  const next = new Map(docs);
  next.delete(id);
  $documents.set(next);
  await persistence.delete(id);
  if ($activeId.get() === id) {
    const first = Array.from(next.keys())[0];
    $activeId.set(first);
    saveActiveId(first);
  }
};

// Listen for external changes (e.g., other tabs or SpacetimeDB sync)
persistence.onChange((docs) => {
  const current = $documents.get();
  const merged = new Map(current);
  docs.forEach((doc, id) => {
    const existing = current.get(id);
    if (!existing || doc.updatedAt > existing.updatedAt) {
      merged.set(id, doc);
    }
  });
  $documents.set(merged);
});
