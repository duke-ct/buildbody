"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { ShoppingCart, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { CartItem } from "@/components/cart/CartItem"
import { CartSummary } from "@/components/cart/CartSummary"

interface CartItemProduct {
  id: string
  name: string
  price: number
  image: string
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

export default function CartPage() {
  const [cart, setCart] = useState<CartResponse | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchCart = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/cart")
      if (!res.ok) throw new Error("Failed to fetch cart")
      const data: CartResponse = await res.json()
      setCart(data)
    } catch {
      toast.error("加载购物车失败")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  // --- Loading state ---
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold tracking-tight">购物车</h1>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg border p-4">
                <Skeleton className="size-16 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
                <Skeleton className="h-8 w-24" />
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  // --- Empty state ---
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center px-4 py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-muted">
          <ShoppingCart className="size-10 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight">您的购物车是空的</h1>
        <p className="mt-2 text-muted-foreground">
          您还没有添加任何商品到购物车。
        </p>
        <Link
          href="/products"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-700 active:translate-y-px"
        >
          开始购物
        </Link>
      </div>
    )
  }

  // --- Cart with items ---
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">购物车</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart items — 2/3 width on desktop */}
        <div className="space-y-1 rounded-xl border bg-card p-4 shadow-sm lg:col-span-2">
          {cart.items.map((item) => (
            <CartItem key={item.id} item={item} onUpdate={fetchCart} />
          ))}
        </div>

        {/* Cart summary — 1/3 width on desktop */}
        <div>
          {cart.summary && <CartSummary summary={cart.summary} />}
        </div>
      </div>
    </div>
  )
}
