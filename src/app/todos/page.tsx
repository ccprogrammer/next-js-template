'use client'

import { TodoForm } from '@/components/features/todos/components/todo-form'
import { TodoFilters } from '@/components/features/todos/components/todo-filters'
import { TodoList } from '@/components/features/todos/components/todo-list'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function TodosPage() {
  return (
    <div className="container mx-auto py-6 space-y-6 bg-black min-h-screen">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Todos</h1>
        <p className="text-gray-400">
          Manage your tasks and stay organized with our todo app.
        </p>
      </div>

      <div className="space-y-6">
        <TodoForm />
        <TodoFilters />
        <TodoList />
      </div>
    </div>
  )
}
