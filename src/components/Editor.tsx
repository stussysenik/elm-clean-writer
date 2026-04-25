import React, { useCallback, useEffect, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { $activeDocument, updateContent, updateTitle, $wordCount, $charCount } from '@/stores/document';

export const Editor: React.FC = () => {
  const doc = useStore($activeDocument);
  const words = useStore($wordCount);
  const chars = useStore($charCount);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateContent(e.target.value);
  }, []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [doc.content]);

  useEffect(() => {
    textareaRef.current?.focus();
  }, [doc.id]);

  return (
    <div className="editor-container">
      <input
        className="editor-title"
        type="text"
        placeholder="Untitled"
        value={doc.title}
        onChange={(e) => updateTitle(e.target.value)}
        aria-label="Document title"
      />
      <textarea
        ref={textareaRef}
        className="editor-textarea"
        value={doc.content}
        onChange={handleChange}
        placeholder="Start writing..."
        spellCheck={false}
        aria-label="Document content"
      />
      <div className="editor-stats">
        <span>{words} words</span>
        <span>{chars} chars</span>
      </div>
    </div>
  );
};
