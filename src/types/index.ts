export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  updatedAt: Date
  dueDate?: Date
}

export interface TodoFilters {
  status: 'all' | 'active' | 'completed'
  priority: 'all' | 'low' | 'medium' | 'high'
  search: string
}

export interface Theme {
  mode: 'light' | 'dark' | 'system'
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export type ThemeMode = 'light' | 'dark' | 'system'
