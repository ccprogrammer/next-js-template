import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "./command";

export interface CommandPaletteProps
  extends React.HTMLAttributes<HTMLDivElement> {
  placeholder?: string;
  items: Array<{
    id: string;
    label: string;
    description?: string;
    icon?: React.ReactNode;
    group?: string;
    onSelect?: () => void;
    disabled?: boolean;
  }>;
}

const CommandPalette = React.forwardRef<HTMLDivElement, CommandPaletteProps>(
  (
    { className, placeholder = "Type a command or search...", items, ...props },
    ref
  ) => {
    const [searchValue, setSearchValue] = React.useState("");
    const [selectedIndex, setSelectedIndex] = React.useState(0);

    const filteredItems = React.useMemo(() => {
      if (!searchValue) return items;
      return items.filter(
        (item) =>
          item.label.toLowerCase().includes(searchValue.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchValue.toLowerCase())
      );
    }, [items, searchValue]);

    const groupedItems = React.useMemo(() => {
      const groups: { [key: string]: typeof items } = {};
      filteredItems.forEach((item) => {
        const group = item.group || "General";
        if (!groups[group]) groups[group] = [];
        groups[group].push(item);
      });
      return groups;
    }, [filteredItems]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            Math.min(prev + 1, filteredItems.length - 1)
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, 0));
          break;
        case "Enter":
          e.preventDefault();
          if (filteredItems[selectedIndex]) {
            filteredItems[selectedIndex].onSelect?.();
          }
          break;
        case "Escape":
          setSearchValue("");
          break;
      }
    };

    React.useEffect(() => {
      setSelectedIndex(0);
    }, [searchValue]);

    let currentIndex = 0;

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-md", className)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        <Command>
          <CommandInput
            placeholder={placeholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <CommandList>
            {filteredItems.length === 0 ? (
              <CommandEmpty />
            ) : (
              Object.entries(groupedItems).map(([groupName, groupItems]) => (
                <CommandGroup key={groupName} heading={groupName}>
                  {groupItems.map((item) => {
                    const isSelected = currentIndex === selectedIndex;
                    const itemIndex = currentIndex++;

                    return (
                      <CommandItem
                        key={item.id}
                        onSelect={item.onSelect}
                        disabled={item.disabled}
                        data-selected={isSelected}
                        className={cn("flex items-center gap-3")}
                      >
                        {item.icon && (
                          <span className="text-gray-400">{item.icon}</span>
                        )}
                        <div className="flex-1">
                          <div className="font-medium">{item.label}</div>
                          {item.description && (
                            <div className="text-xs text-gray-500">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </CommandItem>
                    );
                  })}
                  {Object.keys(groupedItems).length > 1 && <CommandSeparator />}
                </CommandGroup>
              ))
            )}
          </CommandList>
        </Command>
      </div>
    );
  }
);
CommandPalette.displayName = "CommandPalette";

export { CommandPalette };
