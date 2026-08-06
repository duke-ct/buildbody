"use client"

import { ShoppingBag } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { NutrientBar } from "@/components/nutrients/NutrientBar"

interface CartSummaryData {
  totalPrice: number
  totalCalories: number
  totalProtein: number
  totalFat: number
  totalCarbs: number
  totalFiber: number
  totalSodium: number
}

interface CartSummaryProps {
  summary: CartSummaryData
}

/** Suggested daily maximum values, used as the ceiling for progress bars. */
const DAILY_MAX: Record<string, number> = {
  calories: 2000,
  protein: 50,
  fat: 65,
  carbs: 300,
  fiber: 25,
  sodium: 2300,
}

export function CartSummary({ summary }: CartSummaryProps) {
  const proteinMax = Math.max(summary.totalProtein, DAILY_MAX.protein)
  const fatMax = Math.max(summary.totalFat, DAILY_MAX.fat)
  const carbsMax = Math.max(summary.totalCarbs, DAILY_MAX.carbs)
  const fiberMax = Math.max(summary.totalFiber, DAILY_MAX.fiber)
  const sodiumMax = Math.max(summary.totalSodium, DAILY_MAX.sodium)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">购物车摘要</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Total Price */}
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">总价</span>
          <span className="text-xl font-bold text-emerald-700 tabular-nums">
            &yen;{summary.totalPrice.toFixed(2)}
          </span>
        </div>

        <Separator />

        {/* Total Calories */}
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">总热量</span>
          <span className="font-semibold tabular-nums">
            {summary.totalCalories} kcal
          </span>
        </div>

        <Separator />

        {/* Nutrition Breakdown */}
        <div className="space-y-3">
          <NutrientBar
            label="蛋白质"
            value={summary.totalProtein}
            max={proteinMax}
            color="green"
            unit="g"
          />
          <NutrientBar
            label="脂肪"
            value={summary.totalFat}
            max={fatMax}
            color="orange"
            unit="g"
          />
          <NutrientBar
            label="碳水"
            value={summary.totalCarbs}
            max={carbsMax}
            color="blue"
            unit="g"
          />
          <NutrientBar
            label="纤维"
            value={summary.totalFiber}
            max={fiberMax}
            color="emerald"
            unit="g"
          />
          <NutrientBar
            label="钠"
            value={summary.totalSodium}
            max={sodiumMax}
            color="purple"
            unit="mg"
          />
        </div>

        <Separator />

        {/* Checkout Button */}
        <a
          href="/checkout"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
        >
          <ShoppingBag className="size-4" />
          去结算
        </a>
      </CardContent>
    </Card>
  )
}
