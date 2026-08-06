"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame, Drumstick, Droplets, Wheat, Leaf, CookingPot } from "lucide-react"
import { cn } from "@/lib/utils"

interface Nutrients {
  calories: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  sodium: number
}

const NUTRIENT_CONFIG: {
  key: keyof Omit<Nutrients, "calories">
  label: string
  max: number
  unit: string
  color: string
  icon: typeof Flame
}[] = [
  { key: "protein", label: "蛋白质", max: 50, unit: "g", color: "bg-sky-500", icon: Drumstick },
  { key: "fat", label: "脂肪", max: 65, unit: "g", color: "bg-amber-400", icon: Droplets },
  { key: "carbs", label: "碳水", max: 300, unit: "g", color: "bg-orange-400", icon: Wheat },
  { key: "fiber", label: "纤维", max: 25, unit: "g", color: "bg-emerald-500", icon: Leaf },
  { key: "sodium", label: "钠", max: 2300, unit: "mg", color: "bg-rose-400", icon: CookingPot },
]

interface NutrientBarProps {
  value: number
  max: number
  label: string
  unit: string
  color: string
  icon: React.ElementType
}

function NutrientBar({ value, max, label, unit, color, icon: Icon }: NutrientBarProps) {
  const pct = Math.min((value / max) * 100, 100)

  return (
    <div className="flex items-center gap-3">
      {/* Label with colored icon */}
      <div className="flex w-24 items-center gap-1.5 shrink-0">
        <Icon className={cn("h-3.5 w-3.5", color.replace("bg-", "text-"))} />
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
      </div>

      {/* Progress bar */}
      <div className="flex-1">
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn("h-full rounded-full transition-all", color)}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Value / Max */}
      <span className="w-24 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
        {value}
        <span className="text-[10px]">/{max}</span>
        <span className="ml-0.5 text-[10px]">{unit}</span>
      </span>
    </div>
  )
}

interface NutrientSummaryProps {
  nutrients: Nutrients
}

export function NutrientSummary({ nutrients }: NutrientSummaryProps) {
  const { calories, ...bars } = nutrients

  return (
    <Card>
      <CardHeader>
        <CardTitle>营养摘要</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Calories display */}
        <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="text-sm font-medium">热量</span>
          <span className="ml-auto text-sm font-semibold tabular-nums">
            {calories} <span className="text-xs font-normal text-muted-foreground">kcal</span>
          </span>
        </div>

        {/* Nutrient bars */}
        {NUTRIENT_CONFIG.map(({ key, label, max, unit, color, icon }) => (
          <NutrientBar
            key={key}
            value={bars[key]}
            max={max}
            label={label}
            unit={unit}
            color={color}
            icon={icon}
          />
        ))}
      </CardContent>
    </Card>
  )
}
