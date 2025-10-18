import * as React from "react"
import { cn } from "@/lib/utils"

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  description?: string
  name?: string
}

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, description, id, name, ...props }, ref) => {
    const radioId = id || React.useId()

    return (
      <div className="flex items-start space-x-3">
        <div className="relative flex items-center">
          <input
            ref={ref}
            id={radioId}
            type="radio"
            name={name}
            className={cn(
              "h-4 w-4 border-gray-600 bg-gray-800 text-green-500 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-black",
              className
            )}
            {...props}
          />
          <div
            className={cn(
              "absolute left-1.5 top-1.5 h-1 w-1 rounded-full bg-black transition-opacity",
              props.checked ? "opacity-100" : "opacity-0"
            )}
          />
        </div>
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={radioId}
                className="text-sm font-medium text-gray-300 cursor-pointer"
              >
                {label}
              </label>
            )}
            {description && (
              <span className="text-xs text-gray-500">{description}</span>
            )}
          </div>
        )}
      </div>
    )
  }
)
Radio.displayName = "Radio"

export { Radio }
