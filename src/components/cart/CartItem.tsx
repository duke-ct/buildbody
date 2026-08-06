"use client"

import { useState } from "react"
import { Minus, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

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

interface CartItemProps {
  item: CartItemData
  onUpdate: () => void
}

export function CartItem({ item, onUpdate }: CartItemProps) {
  const [loading, setLoading] = useState(false)

  const updateQuantity = async (newQty: number) => {
    if (newQty < 1) return
    setLoading(true)
    try {
      const res = await fetch(`/api/cart/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQty }),
      })
      if (!res.ok) throw new Error("Failed to update")
      toast.success(`已将 ${item.product.name} 数量更新为 ${newQty}`)
      onUpdate()
    } catch {
      toast.error("更新数量失败")
    } finally {
      setLoading(false)
    }
  }

  const deleteItem = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/cart/${item.id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete")
      toast.success(`${item.product.name} 已从购物车移除`)
      onUpdate()
    } catch {
      toast.error("移除商品失败")
    } finally {
      setLoading(false)
    }
  }

  const lineTotal = item.product.price * item.quantity

  return (
    <div className="flex items-center gap-3 sm:gap-4 py-3 border-b border-border last:border-0">
      {/* Product image */}
      <img
        src={item.product.image}
        alt={item.product.name}
        className="size-14 sm:size-16 rounded-lg object-cover shrink-0 bg-muted"
      />

      {/* Product info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm sm:text-base truncate">
          {item.product.name}
        </h4>
        <p className="text-xs sm:text-sm text-muted-foreground">
          &yen;{item.product.price.toFixed(2)} 每件
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        <Button
          size="icon-xs"
          variant="outline"
          onClick={() => updateQuantity(item.quantity - 1)}
          disabled={loading || item.quantity <= 1}
          className="size-7"
        >
          <Minus className="size-3" />
        </Button>
        <span className="w-7 text-center text-sm font-medium tabular-nums select-none">
          {item.quantity}
        </span>
        <Button
          size="icon-xs"
          variant="outline"
          onClick={() => updateQuantity(item.quantity + 1)}
          disabled={loading}
          className="size-7"
        >
          <Plus className="size-3" />
        </Button>
      </div>

      {/* Line total */}
      <span className="text-sm font-semibold w-20 text-right shrink-0 tabular-nums">
        &yen;{lineTotal.toFixed(2)}
      </span>

      {/* Delete button */}
      <Button
        size="icon-xs"
        variant="ghost"
        onClick={deleteItem}
        disabled={loading}
        className="text-muted-foreground hover:text-destructive size-7 shrink-0"
      >
        <Trash2 className="size-3.5" />
      </Button>
    </div>
  )
}
