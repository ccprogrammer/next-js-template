'use client'

import Link from "next/link";
import { ArrowRight, CheckCircle, Code, Palette, Zap, Shield, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_CONFIG } from "@/constants";

const features = [
  {
    icon: <Code className="h-6 w-6" />,
    title: "Modern Architecture",
    description: "Built with Next.js 15, TypeScript, and modern React patterns for optimal performance and developer experience.",
  },
  {
    icon: <Palette className="h-6 w-6" />,
    title: "Theme System",
    description: "Complete light/dark/system theme support with smooth transitions and persistent user preferences.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "State Management",
    description: "Zustand for lightweight, type-safe state management with persistence and devtools support.",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Component Library",
    description: "Reusable UI components built with Radix UI primitives and styled with Tailwind CSS.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Type Safety",
    description: "Full TypeScript support with strict configuration and comprehensive type definitions.",
  },
  {
    icon: <CheckCircle className="h-6 w-6" />,
    title: "Best Practices",
    description: "Follows industry best practices for folder structure, naming conventions, and code organization.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-white">
              {APP_CONFIG.name}
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              {APP_CONFIG.description}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link href="/todos">
                Try Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/components-demo">
                View Components
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                View on GitHub
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white">Everything you need</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A complete Next.js template with modern tools and best practices built-in.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="text-green-400 p-2 rounded-lg bg-gray-800 border border-gray-700">{feature.icon}</div>
                  <CardTitle className="text-lg font-semibold text-white">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Ready to get started?</CardTitle>
            <CardDescription className="text-lg">
              Clone this template and start building your next great project.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild size="lg">
              <Link href="/todos">
                Explore the Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center space-y-4 text-center text-sm text-gray-400">
            <p>© 2024 {APP_CONFIG.name}. Built with Next.js and Tailwind CSS.</p>
            <div className="flex space-x-4">
              <Link href="https://nextjs.org" className="hover:text-green-400 transition-colors">
                Next.js
              </Link>
              <Link href="https://tailwindcss.com" className="hover:text-green-400 transition-colors">
                Tailwind CSS
              </Link>
              <Link href="https://zustand-demo.pmnd.rs" className="hover:text-green-400 transition-colors">
                Zustand
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
