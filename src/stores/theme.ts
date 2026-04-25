import { atom } from 'nanostores';
import type { Theme, ThemeId } from '@/types';

const STORAGE_KEY = 'cw:theme';

export const THEMES: Record<ThemeId, Theme> = {
  light: {
    id: 'light',
    name: 'Light',
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#1a1a1a',
    muted: '#888888',
    accent: '#0066cc',
    caret: '#0066cc',
    selection: 'rgba(0, 102, 204, 0.2)',
  },
  dark: {
    id: 'dark',
    name: 'Dark',
    background: '#0d0d0d',
    surface: '#1a1a1a',
    text: '#e6e6e6',
    muted: '#666666',
    accent: '#4dabf7',
    caret: '#4dabf7',
    selection: 'rgba(77, 171, 247, 0.3)',
  },
  paper: {
    id: 'paper',
    name: 'Paper',
    background: '#f4ecd8',
    surface: '#ebe3d1',
    text: '#2c2c2c',
    muted: '#8c8273',
    accent: '#b35900',
    caret: '#b35900',
    selection: 'rgba(179, 89, 0, 0.2)',
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight',
    background: '#0f172a',
    surface: '#1e293b',
    text: '#cbd5e1',
    muted: '#64748b',
    accent: '#818cf8',
    caret: '#818cf8',
    selection: 'rgba(129, 140, 248, 0.3)',
  },
};

const loadThemeId = (): ThemeId => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw && raw in THEMES) return raw as ThemeId;
  } catch { /* ignore */ }
  return 'dark';
};

export const $themeId = atom<ThemeId>(loadThemeId());

export const $theme = atom<Theme>(THEMES[loadThemeId()]);

$themeId.subscribe((id) => {
  $theme.set(THEMES[id]);
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch { /* ignore */ }
});

export const cycleTheme = (): void => {
  const ids = Object.keys(THEMES) as ThemeId[];
  const current = $themeId.get();
  const next = ids[(ids.indexOf(current) + 1) % ids.length];
  $themeId.set(next);
};
