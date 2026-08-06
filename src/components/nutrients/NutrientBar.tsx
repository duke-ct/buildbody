"use client"

import { cn } from "@/lib/utils"

/**
 * Maps the `color` prop (a Tailwind palette name) to the hex value used
 * for the filled portion of the progress bar.
 */
const COLOR_HEX: Record<string, string> = {
  green: "#22c55e",
  orange: "#f97316",
  blue: "#3b82f6",
  emerald: "#10b981",
  purple: "#a855f7",
}

/**
 * Maps the `color` prop to a lighter hex used for the track (unfilled)
 * portion of the progress bar.
 */
const COLOR_TRACK_HEX: Record<string, string> = {
  green: "#dcfce7",
  orange: "#ffedd5",
  blue: "#dbeafe",
  emerald: "#d1fae5",
  purple: "#f3e8ff",
}

interface NutrientBarProps {
  /** Display label, e.g. "Protein" */
  label: string
  /** Current value */
  value: number
  /** Maximum value (ceiling of the bar) */
  max: number
  /** Tailwind color palette name, e.g. "emerald", "green" */
  color: string
  /** Unit abbreviation, e.g. "g", "mg", "kcal" */
  unit: string
}

export function NutrientBar({ label, value, max, color, unit }: NutrientBarProps) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0
  const fillColor = COLOR_HEX[color] ?? COLOR_HEX.emerald
  const trackColor = COLOR_TRACK_HEX[color] ?? COLOR_TRACK_HEX.emerald

  return (
    <div className="flex flex-col gap-1">
      {/* Label row */}
      <div className="flex items-center justify-between text-xs sm:text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="tabular-nums text-muted-foreground">
          {value.toFixed(1)}&thinsp;/&thinsp;{max.toFixed(0)}
          {unit}
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="h-2 w-full rounded-full overflow-hidden"
        style={{ backgroundColor: trackColor }}
      >
        <div
          className={cn("h-full rounded-full transition-all duration-300")}
          style={{
            width: `${percentage}%`,
            backgroundColor: fillColor,
          }}
        />
      </div>
    </div>
  )
}
