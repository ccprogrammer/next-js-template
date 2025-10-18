export const APP_CONFIG = {
  name: 'Next.js Template',
  description: 'A professional Next.js template with modern architecture',
  version: '1.0.0',
  author: 'Your Name',
} as const

export const THEME_CONFIG = {
  defaultTheme: 'system' as const,
  storageKey: 'theme',
  themes: ['light', 'dark', 'system'] as const,
} as const

export const TODO_CONFIG = {
  priorities: ['low', 'medium', 'high'] as const,
  statuses: ['all', 'active', 'completed'] as const,
  storageKey: 'todos',
} as const

export const ROUTES = {
  home: '/',
  todos: '/todos',
  about: '/about',
} as const
