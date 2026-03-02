"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Palette } from "lucide-react";

const PRESET_COLORS = [
  "var(--primary)", // Default Teal
  "#004953", // Default
  "#1A237E", // Indigo 900
  "#311B92", // Deep Purple 900
  "#4A148C", // Purple 900
  "#880E4F", // Pink 900
  "#B71C1C", // Red 900
  "#E65100", // Orange 900
  "#1B5E20", // Green 900
];

export function ThemeColorPicker() {
  const { primaryColor, setPrimaryColor } = useTheme();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" title="Change Theme Color">
          <Palette className="text-primary h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-3">
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Primary Color</h4>
          <div className="grid grid-cols-5 gap-2">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                className="h-8 w-8 rounded-full border border-zinc-200 transition-transform hover:scale-110 active:scale-95 dark:border-zinc-700"
                style={{ backgroundColor: color }}
                onClick={() => setPrimaryColor(color)}
              />
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-zinc-100 pt-2 dark:border-zinc-800">
            <span className="text-xs text-zinc-500">Custom:</span>
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="h-8 w-full cursor-pointer rounded bg-transparent"
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
