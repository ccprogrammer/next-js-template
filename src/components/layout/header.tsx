'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { APP_CONFIG } from '@/constants'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-900 bg-black backdrop-blur supports-[backdrop-filter]:bg-black">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold text-lg text-white">
              {APP_CONFIG.name}
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/"
              className="transition-colors hover:text-white text-gray-400 font-medium"
            >
              Home
            </Link>
            <Link
              href="/todos"
              className="transition-colors hover:text-white text-gray-400 font-medium"
            >
              Todos
            </Link>
            <Link
              href="/components-demo"
              className="transition-colors hover:text-white text-gray-400 font-medium"
            >
              Components Demo
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <Button variant="ghost" className="md:hidden" asChild>
              <Link href="/">
                {APP_CONFIG.name}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
