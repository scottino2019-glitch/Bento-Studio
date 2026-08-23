export type EditorTab = 'html' | 'css' | 'combined';

export type ViewportMode = 'responsive' | 'desktop' | 'laptop' | 'tablet' | 'mobile';

export interface BentoTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  badge?: string;
  thumbnailGradient?: string;
  html: string;
  css: string;
}

export interface BackgroundPreset {
  id: string;
  name: string;
  category: string;
  cssSnippet: string;
  previewColor?: string;
  description?: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'html' | 'css';
  code: string;
}

export interface UserPreset {
  id: string;
  name: string;
  createdAt: number;
  html: string;
  css: string;
}
