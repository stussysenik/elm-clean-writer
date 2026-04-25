import React from 'react';
import { useStore } from '@nanostores/react';
import { $themeId, cycleTheme } from '@/stores/theme';

export const ThemeToggle: React.FC = () => {
  const themeId = useStore($themeId);

  return (
    <button
      className="theme-toggle"
      onClick={cycleTheme}
      aria-label={`Current theme: ${themeId}. Click to cycle.`}
      title="Cycle theme"
    >
      {themeId === 'light' && '☀'}
      {themeId === 'dark' && '☾'}
      {themeId === 'paper' && '◈'}
      {themeId === 'midnight' && '◉'}
    </button>
  );
};
