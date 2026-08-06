"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ShoppingCart,
  Flame,
  Drumstick,
  Droplets,
  Wheat,
  Leaf,
  CookingPot,
  Loader2,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  BarChart3,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"

interface CartItemProduct {
  id: string
  name: string
  price: number
  image: string
  calories: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  sodium: number
}

interface CartItemData {
  id: string
  productId: string
  quantity: number
  product: CartItemProduct
}

interface CartSummaryData {
  totalPrice: number
  totalCalories: number
  totalProtein: number
  totalFat: number
  totalCarbs: number
  totalFiber: number
  totalSodium: number
}

interface CartResponse {
  items: CartItemData[]
  summary: CartSummaryData | null
}

interface OrderResult {
  order: {
    id: string
    totalPrice: number
    totalCalories: number
    totalProtein: number
    totalFat: number
    totalCarbs: number
    totalFiber: number
    totalSodium: number
    items: {
      id: string
      productId: string
      quantity: number
      price: number
      calories: number
      product: CartItemProduct
    }[]
  }
}

interface HealthProfile {
  health: {
    age: number; bmi: number; bmiCategory: string; bmiColor: string
    bmr: number; tdee: number; recommended: number
  } | null
  goal: string | null
}

const NUTRIENT_CONFIG = [
  { key: "totalCalories" as const, label: "总热量", icon: Flame, unit: "kcal", color: "text-orange-500", bgColor: "bg-orange-50", barColor: "bg-orange-400" },
  { key: "totalProtein" as const, label: "总蛋白质", icon: Drumstick, unit: "g", color: "text-sky-500", bgColor: "bg-sky-50", barColor: "bg-sky-400" },
  { key: "totalFat" as const, label: "总脂肪", icon: Droplets, unit: "g", color: "text-amber-400", bgColor: "bg-amber-50", barColor: "bg-amber-400" },
  { key: "totalCarbs" as const, label: "总碳水化合物", icon: Wheat, unit: "g", color: "text-orange-400", bgColor: "bg-orange-50", barColor: "bg-orange-400" },
  { key: "totalFiber" as const, label: "总膳食纤维", icon: Leaf, unit: "g", color: "text-emerald-500", bgColor: "bg-emerald-50", barColor: "bg-emerald-400" },
  { key: "totalSodium" as const, label: "总钠", icon: CookingPot, unit: "mg", color: "text-rose-400", bgColor: "bg-rose-50", barColor: "bg-rose-400" },
]

/** Daily recommended intake for an average adult (2000 kcal diet) */
const DAILY_DEFAULTS: Record<string, number> = {
  totalCalories: 2000,
  totalProtein: 50,
  totalFat: 65,
  totalCarbs: 300,
  totalFiber: 25,
  totalSodium: 2300,
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartResponse | null>(null)
  const [health, setHealth] = useState<HealthProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<OrderResult["order"] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [cartRes, profileRes] = await Promise.all([
          fetch("/api/cart"),
          fetch("/api/profile").catch(() => null),
        ])
        if (!cartRes.ok) throw new Error("Failed to fetch cart")
        const cartData: CartResponse = await cartRes.json()
        setCart(cartData)

        if (profileRes?.ok) {
          const profileData: HealthProfile = await profileRes.json()
          setHealth(profileData)
        }
      } catch {
        setError("加载数据失败")
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handlePlaceOrder = async () => {
    setPlacing(true)
    setError(null)
    try {
      const res = await fetch("/api/checkout", { method: "POST" })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "下单失败")
      setOrder(data.order)
      toast.success("下单成功！")
    } catch (err) {
      const message = err instanceof Error ? err.message : "出了点问题"
      setError(message)
      toast.error(message)
    } finally {
      setPlacing(false)
    }
  }

  // --- Loading state ---
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold tracking-tight">结账</h1>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg border p-4">
                <Skeleton className="size-16 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
          <Skeleton className="h-80 w-full rounded-xl" />
        </div>
      </div>
    )
  }

  // --- Error or empty cart ---
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center px-4 py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-muted">
          <ShoppingCart className="size-10 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight">没有商品可结账</h1>
        <p className="mt-2 text-muted-foreground">您的购物车是空的。请先添加一些健康食品！</p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-700 active:translate-y-px"
        >
          浏览商品
        </Link>
      </div>
    )
  }

  // --- Order success ---
  if (order) {
    const nutrientTotals = [
      { key: "totalCalories" as const, label: "热量", unit: "kcal" },
      { key: "totalProtein" as const, label: "蛋白质", unit: "g" },
      { key: "totalFat" as const, label: "脂肪", unit: "g" },
      { key: "totalCarbs" as const, label: "碳水化合物", unit: "g" },
      { key: "totalFiber" as const, label: "膳食纤维", unit: "g" },
      { key: "totalSodium" as const, label: "钠", unit: "mg" },
    ]

    return (
      <div className="container mx-auto flex flex-col items-center justify-center px-4 py-16">
        <div className="flex size-20 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="size-10 text-emerald-600" />
        </div>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">订单已确认！</h1>
        <p className="mt-2 text-muted-foreground">感谢您的订单。以下是您的订单详情。</p>

        <Card className="mt-8 w-full max-w-lg">
          <CardHeader>
            <CardTitle className="text-lg">订单号 #{order.id.slice(0, 8)}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">商品</h3>
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <span>
                    {item.product.name}{" "}
                    <span className="text-muted-foreground">x{item.quantity}</span>
                  </span>
                  <span className="tabular-nums">
                    &yen;{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">总价</span>
              <span className="text-xl font-bold text-emerald-700 tabular-nums">
                &yen;{order.totalPrice.toFixed(2)}
              </span>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <h3 className="text-sm font-medium text-muted-foreground">营养总计</h3>
              <div className="grid grid-cols-2 gap-2">
                {nutrientTotals.map(({ key, label, unit }) => (
                  <div key={key} className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-1.5 text-sm">
                    <span>{label}</span>
                    <span className="font-medium tabular-nums">
                      {order[key]} {unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Link
          href="/products"
          className="mt-8 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-700 active:translate-y-px"
        >
          继续购物
        </Link>
      </div>
    )
  }

  // --- Order review ---
  const summary = cart.summary!
  // Determine daily recommended — prefer user profile, fallback to defaults
  const dailyCalories = health?.health?.recommended ?? DAILY_DEFAULTS.totalCalories

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">结账</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left column — order items + nutrition comparison */}
        <div className="space-y-6 lg:col-span-2">
          {/* Order items */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">订单商品</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b border-border pb-3 last:border-0 last:pb-0"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="size-14 rounded-lg object-cover bg-muted shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      &yen;{item.product.price.toFixed(2)} x {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums shrink-0">
                    &yen;{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Nutrition comparison */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                营养对比
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {health?.health
                  ? `基于您的个人资料，每日推荐摄入 ${dailyCalories} 千卡`
                  : "每日推荐摄入量参考（基于 2000 千卡标准饮食）"}
                {!health?.health && (
                  <Link href="/profile" className="ml-2 text-primary underline underline-offset-2">
                    完善个人资料获得个性化分析
                  </Link>
                )}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {NUTRIENT_CONFIG.map(({ key, label, icon: Icon, unit, color, bgColor, barColor }) => {
                const value = summary[key]
                const recommended = key === "totalCalories" ? dailyCalories : DAILY_DEFAULTS[key]
                const pct = Math.min(Math.round((value / recommended) * 100), 100)
                const isOver = value > recommended

                return (
                  <div key={key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Icon className={`size-4 ${color}`} />
                        <span className="text-muted-foreground">{label}</span>
                      </div>
                      <div className="flex items-center gap-2 tabular-nums">
                        <span className="font-medium">{value} {unit}</span>
                        <span className="text-xs text-muted-foreground">
                          / {recommended} {unit}
                        </span>
                        <Badge variant={isOver ? "destructive" : "outline"} className="text-xs">
                          {pct}%
                        </Badge>
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div className={`h-2 rounded-full ${bgColor} overflow-hidden`}>
                      <div
                        className={`h-full rounded-full transition-all ${pct > 100 ? "bg-red-400" : barColor}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                    {isOver && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <TrendingUp className="size-3" />
                        超出推荐值 {Math.round(((value - recommended) / recommended) * 100)}%
                      </p>
                    )}
                    {key === "totalFiber" && value >= recommended * 0.8 && !isOver && (
                      <p className="text-xs text-emerald-600 flex items-center gap-1">
                        <TrendingDown className="size-3" />
                        膳食纤维充足，很棒！
                      </p>
                    )}
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar — summary */}
        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg">订单摘要</CardTitle>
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

              {/* Calorie highlight */}
              <div className="rounded-lg bg-muted/50 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">热量</span>
                  <span className="text-sm font-medium tabular-nums">{summary.totalCalories} kcal</span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>占每日推荐</span>
                  <span>{Math.round((summary.totalCalories / dailyCalories) * 100)}%</span>
                </div>
                <div className="h-2 rounded-full bg-orange-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${summary.totalCalories > dailyCalories ? "bg-red-400" : "bg-orange-400"}`}
                    style={{ width: `${Math.min(Math.round((summary.totalCalories / dailyCalories) * 100), 100)}%` }}
                  />
                </div>
              </div>

              <Separator />

              {/* Error */}
              {error && (
                <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>
              )}

              {/* Place Order */}
              <Button
                onClick={handlePlaceOrder}
                disabled={placing}
                className="w-full bg-emerald-600 hover:bg-emerald-700"
              >
                {placing ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <ShoppingCart className="mr-2 size-4" />
                )}
                {placing ? "正在下单..." : "下单"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
