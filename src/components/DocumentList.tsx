import React from 'react';
import { useStore } from '@nanostores/react';
import { $documentList, $activeId, setActiveDocument, createDocument, deleteDocument } from '@/stores/document';

export const DocumentList: React.FC = () => {
  const docs = useStore($documentList);
  const activeId = useStore($activeId);

  return (
    <aside className="document-list">
      <div className="document-list-header">
        <span>Documents</span>
        <button className="document-list-add" onClick={createDocument} aria-label="New document">
          +
        </button>
      </div>
      <ul>
        {docs.map((doc) => (
          <li
            key={doc.id}
            className={doc.id === activeId ? 'active' : ''}
            onClick={() => setActiveDocument(doc.id)}
          >
            <span className="doc-title">{doc.title || 'Untitled'}</span>
            <button
              className="doc-delete"
              onClick={(e) => {
                e.stopPropagation();
                deleteDocument(doc.id);
              }}
              aria-label={`Delete ${doc.title || 'Untitled'}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};
