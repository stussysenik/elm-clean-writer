export interface Document {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export type ThemeId = 'light' | 'dark' | 'paper' | 'midnight';

export interface Theme {
  id: ThemeId;
  name: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  caret: string;
  selection: string;
}
