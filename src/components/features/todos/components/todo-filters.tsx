'use client'

import { Search, Filter, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { useTodos } from '@/hooks/use-todos'

export function TodoFilters() {
  const { filters, setFilters, clearCompleted, stats } = useTodos()

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
              <Input
                placeholder="Search todos..."
                value={filters.search}
                onChange={(e) => setFilters({ search: e.target.value })}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <select
              value={filters.status}
              onChange={(e) => setFilters({ status: e.target.value as 'all' | 'active' | 'completed' })}
              className="px-3 py-2 border border-gray-800 bg-gray-950 rounded-lg text-sm focus:ring-2 focus:ring-gray-300 focus:border-gray-600 transition-all duration-200"
            >
              <option value="all">All ({stats.total})</option>
              <option value="active">Active ({stats.active})</option>
              <option value="completed">Completed ({stats.completed})</option>
            </select>

            <select
              value={filters.priority}
              onChange={(e) => setFilters({ priority: e.target.value as 'all' | 'low' | 'medium' | 'high' })}
              className="px-3 py-2 border border-gray-800 bg-gray-950 rounded-lg text-sm focus:ring-2 focus:ring-gray-300 focus:border-gray-600 transition-all duration-200"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            {stats.completed > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearCompleted}
                className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              >
                <X className="h-4 w-4 mr-1" />
                Clear Completed
              </Button>
            )}
          </div>
        </div>

        {stats.total > 0 && (
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>
                {stats.completionRate}% completed
              </span>
              <div className="w-32 bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-gray-400 to-gray-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
