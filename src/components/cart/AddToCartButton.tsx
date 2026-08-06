"use client"

import { useState } from "react"
import { Minus, Plus, ShoppingCart } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Product {
  id: string
  name: string
  stock: number
}

interface AddToCartButtonProps {
  product: Product
  variant?: "sm" | "default"
}

export function AddToCartButton({ product, variant = "default" }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(0)
  const [loading, setLoading] = useState(false)

  if (product.stock === 0) {
    return (
      <Button
        disabled
        className={cn("w-full", variant === "sm" && "h-7 text-xs")}
        size={variant === "sm" ? "sm" : "default"}
      >
        缺货
      </Button>
    )
  }

  const handleAdd = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      })
      if (!res.ok) throw new Error("Failed to add to cart")
      setQuantity((q) => q + 1)
      toast.success(`${product.name} 已加入购物车`)
    } catch {
      toast.error("加入购物车失败")
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = () => {
    if (quantity > 0) {
      setQuantity((q) => q - 1)
    }
  }

  if (quantity > 0) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/50 px-2",
          variant === "sm" ? "h-7" : "h-9"
        )}
      >
        <Button
          size={variant === "sm" ? "icon-xs" : "icon-sm"}
          variant="ghost"
          onClick={handleRemove}
          className="text-emerald-700 hover:bg-emerald-100 shrink-0"
        >
          <Minus className="size-3" />
        </Button>
        <span
          className={cn(
            "font-semibold tabular-nums text-emerald-800 min-w-[2ch] text-center select-none",
            variant === "sm" ? "text-xs" : "text-sm"
          )}
        >
          {quantity}
        </span>
        <Button
          size={variant === "sm" ? "icon-xs" : "icon-sm"}
          variant="ghost"
          onClick={handleAdd}
          disabled={loading}
          className="text-emerald-700 hover:bg-emerald-100 shrink-0"
        >
          <Plus className="size-3" />
        </Button>
      </div>
    )
  }

  return (
    <Button
      onClick={handleAdd}
      disabled={loading}
      className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
      size={variant === "sm" ? "sm" : "default"}
    >
      <ShoppingCart className="size-4" />
      加入购物车
    </Button>
  )
}
