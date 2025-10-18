# Next.js Professional Template

A modern, scalable Next.js template with professional architecture, built-in features, and best practices.

## 🚀 Features

- **Modern Architecture**: Next.js 15 with App Router, TypeScript, and React 19
- **Theme System**: Complete light/dark/system theme support with smooth transitions
- **State Management**: Zustand for lightweight, type-safe state management
- **UI Components**: Reusable component library built with Radix UI and Tailwind CSS
- **Type Safety**: Full TypeScript support with strict configuration
- **Best Practices**: Professional folder structure and code organization
- **Demo Feature**: Complete todos application showcasing the template capabilities

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles with design system
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Homepage
│   └── todos/             # Todos feature pages
│       └── page.tsx
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── theme-toggle.tsx
│   ├── layout/           # Layout components
│   │   └── header.tsx
│   ├── features/         # Feature-specific components
│   │   └── todos/
│   │       └── components/
│   └── providers/        # Context providers
│       └── theme-provider.tsx
├── hooks/                # Custom React hooks
│   ├── use-theme.ts
│   └── use-todos.ts
├── lib/                  # Utility functions
│   └── utils.ts
├── store/                # State management
│   ├── theme-store.ts
│   └── todo-store.ts
├── types/                # TypeScript type definitions
│   └── index.ts
├── constants/            # Application constants
│   └── index.ts
└── utils/                # Additional utilities
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persistence
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Theme**: next-themes
- **Fonts**: Geist Sans & Mono

## 🚀 Getting Started

1. **Clone the template**:
   ```bash
   git clone <your-repo-url>
   cd next-js-template
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Theme System

The template includes a complete theme system with light, dark, and system modes:

```tsx
import { useTheme } from '@/hooks/use-theme'

function MyComponent() {
  const { mode, setMode, toggleMode } = useTheme()
  
  return (
    <button onClick={toggleMode}>
      Current theme: {mode}
    </button>
  )
}
```

### State Management

Use Zustand stores for state management:

```tsx
import { useTodoStore } from '@/store/todo-store'

function TodoComponent() {
  const { todos, addTodo, updateTodo } = useTodoStore()
  
  // Use the state and actions
}
```

### UI Components

Use the built-in UI components:

```tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  )
}
```

### Custom Hooks

The template includes several custom hooks for common patterns:

- `useTheme()` - Theme management
- `useTodos()` - Todo management with filtering and stats

## 🎨 Customization

### Design System

The design system is configured in `src/app/globals.css` with CSS custom properties for easy theming.

### Adding New Features

1. Create feature folder in `src/components/features/`
2. Add components, hooks, and types specific to the feature
3. Create pages in `src/app/` following the App Router structure
4. Add routes to `src/constants/index.ts`

### Styling

- Use Tailwind CSS classes for styling
- Follow the design system tokens defined in `globals.css`
- Use the `cn()` utility for conditional classes

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible UI primitives
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
- [Lucide](https://lucide.dev/) - Beautiful icons