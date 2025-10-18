import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  brand?: React.ReactNode
  children?: React.ReactNode
  actions?: React.ReactNode
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, brand, children, actions, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "flex items-center justify-between w-full px-4 py-3 bg-gray-950 border-b border-gray-800",
          className
        )}
        {...props}
      >
        <div className="flex items-center space-x-8">
          {brand && (
            <div className="flex items-center space-x-2">
              {brand}
            </div>
          )}
          {children && (
            <div className="hidden md:flex items-center space-x-6">
              {children}
            </div>
          )}
        </div>
        {actions && (
          <div className="flex items-center space-x-2">
            {actions}
          </div>
        )}
      </nav>
    )
  }
)
Navbar.displayName = "Navbar"

const NavbarBrand = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center space-x-2", className)}
    {...props}
  />
))
NavbarBrand.displayName = "NavbarBrand"

const NavbarItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    href?: string
    active?: boolean
  }
>(({ className, href, active, children, ...props }, ref) => {
  const Component = href ? "a" : "div"
  
  return (
    <Component
      ref={ref}
      href={href}
      className={cn(
        "px-3 py-2 text-sm font-medium transition-colors hover:text-green-400",
        active ? "text-green-400" : "text-gray-300",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
})
NavbarItem.displayName = "NavbarItem"

export { Navbar, NavbarBrand, NavbarItem }
