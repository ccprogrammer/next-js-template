import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {
  trigger: React.ReactNode
  children: React.ReactNode
  align?: "start" | "center" | "end"
}

const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  ({ className, trigger, children, align = "end", ...props }, ref) => {
    const [open, setOpen] = React.useState(false)
    const dropdownRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setOpen(false)
        }
      }

      if (open) {
        document.addEventListener("mousedown", handleClickOutside)
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside)
      }
    }, [open])

    const alignClasses = {
      start: "left-0",
      center: "left-1/2 transform -translate-x-1/2",
      end: "right-0",
    }

    return (
      <div ref={dropdownRef} className="relative inline-block" {...props}>
        <div onClick={() => setOpen(!open)}>
          {trigger}
        </div>
        {open && (
          <div
            ref={ref}
            className={cn(
              "absolute z-50 mt-2 w-56 rounded-md border border-gray-800 bg-gray-950 shadow-lg",
              alignClasses[align],
              className
            )}
          >
            {children}
          </div>
        )}
      </div>
    )
  }
)
Dropdown.displayName = "Dropdown"

const DropdownItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "flex w-full items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors",
      className
    )}
    {...props}
  >
    {children}
  </button>
))
DropdownItem.displayName = "DropdownItem"

const DropdownSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("my-1 h-px bg-gray-800", className)}
    {...props}
  />
))
DropdownSeparator.displayName = "DropdownSeparator"

export { Dropdown, DropdownItem, DropdownSeparator }
