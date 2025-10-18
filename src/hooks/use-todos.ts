'use client'

import { useTodoStore } from '@/store/todo-store'
import { useMemo } from 'react'
import type { Todo, TodoFilters } from '@/types'

export function useTodos() {
  const {
    todos,
    filters,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    setFilters,
    clearCompleted,
    getFilteredTodos,
  } = useTodoStore()

  const filteredTodos = useMemo(() => getFilteredTodos(), [todos, filters])

  const stats = useMemo(() => {
    const total = todos.length
    const completed = todos.filter(todo => todo.completed).length
    const active = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, completed, active, completionRate }
  }, [todos])

  return {
    todos: filteredTodos,
    allTodos: todos,
    filters,
    stats,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    setFilters,
    clearCompleted,
  }
}
