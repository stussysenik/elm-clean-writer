import React from 'react';
import { useStore } from '@nanostores/react';
import { $theme } from '@/stores/theme';
import { Editor } from '@/components/Editor';
import { ThemeToggle } from '@/components/ThemeToggle';
import { DocumentList } from '@/components/DocumentList';

const App: React.FC = () => {
  const theme = useStore($theme);

  return (
    <div
      className="app"
      style={{
        backgroundColor: theme.background,
        color: theme.text,
      }}
    >
      <DocumentList />
      <main className="app-main">
        <Editor />
      </main>
      <ThemeToggle />
    </div>
  );
};

export default App;
