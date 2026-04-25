import type { Document } from '@/types';

export interface PersistenceAdapter {
  readonly name: string;
  loadAll(): Promise<Map<string, Document>>;
  save(doc: Document): Promise<void>;
  delete(id: string): Promise<void>;
  onChange(callback: (docs: Map<string, Document>) => void): () => void;
}

export const createInMemoryMap = (): Map<string, Document> => new Map();
