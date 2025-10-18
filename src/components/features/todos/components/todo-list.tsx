'use client'

import { TodoItem } from './todo-item'
import { useTodos } from '@/hooks/use-todos'
import { CheckCircle, Circle } from 'lucide-react'

export function TodoList() {
  const { todos, stats } = useTodos()

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <Circle className="h-12 w-12 text-gray-500 dark:text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
          No todos found
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {stats.total === 0 
            ? "Get started by adding your first todo above."
            : "Try adjusting your filters to see more todos."
          }
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
