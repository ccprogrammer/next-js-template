import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TODO_CONFIG } from '@/constants'
import type { Todo, TodoFilters } from '@/types'
import { generateId } from '@/lib/utils'

interface TodoState {
  todos: Todo[]
  filters: TodoFilters
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateTodo: (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>>) => void
  deleteTodo: (id: string) => void
  toggleTodo: (id: string) => void
  setFilters: (filters: Partial<TodoFilters>) => void
  clearCompleted: () => void
  getFilteredTodos: () => Todo[]
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set, get) => ({
      todos: [],
      filters: {
        status: 'all',
        priority: 'all',
        search: '',
      },
      addTodo: (todoData) => {
        const now = new Date()
        const newTodo: Todo = {
          ...todoData,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        }
        set((state) => ({ todos: [...state.todos, newTodo] }))
      },
      updateTodo: (id, updates) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, ...updates, updatedAt: new Date() }
              : todo
          ),
        }))
      },
      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }))
      },
      toggleTodo: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
              : todo
          ),
        }))
      },
      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }))
      },
      clearCompleted: () => {
        set((state) => ({
          todos: state.todos.filter((todo) => !todo.completed),
        }))
      },
      getFilteredTodos: () => {
        const { todos, filters } = get()
        return todos.filter((todo) => {
          // Status filter
          if (filters.status === 'active' && todo.completed) return false
          if (filters.status === 'completed' && !todo.completed) return false

          // Priority filter
          if (filters.priority !== 'all' && todo.priority !== filters.priority) return false

          // Search filter
          if (filters.search) {
            const searchLower = filters.search.toLowerCase()
            const matchesTitle = todo.title.toLowerCase().includes(searchLower)
            const matchesDescription = todo.description?.toLowerCase().includes(searchLower) || false
            if (!matchesTitle && !matchesDescription) return false
          }

          return true
        })
      },
    }),
    {
      name: TODO_CONFIG.storageKey,
    }
  )
)
