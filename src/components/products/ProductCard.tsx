"use client"

import { useState } from "react"
import { ImageIcon, Plus, Flame, Beef, Wheat } from "lucide-react"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Product } from "@/types"

interface ProductCardProps {
  product: Product
  onAddToCart: (productId: string) => void
}

function NutrientBar({
  label,
  value,
  color,
  icon: Icon,
}: {
  label: string
  value: number
  color: string
  icon: React.ComponentType<{ className?: string }>
}) {
  const pct = Math.min(100, Math.max(0, value * 2))
  return (
    <div className="flex items-center gap-1.5">
      <Icon className="size-3 shrink-0 text-muted-foreground" />
      <span className="w-8 text-[10px] leading-none text-muted-foreground tabular-nums">
        {value.toFixed(0)}g
      </span>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all duration-500", color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-6 text-right text-[10px] leading-none text-muted-foreground/60 tabular-nums">
        {label}
      </span>
    </div>
  )
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [loading, setLoading] = useState(false)
  const [imageError, setImageError] = useState(false)

  const handleAddToCart = async () => {
    setLoading(true)
    try {
      await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      })
      onAddToCart(product.id)
    } catch (error) {
      console.error("Failed to add to cart:", error)
    } finally {
      setLoading(false)
    }
  }

  const priceYuan = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
  }).format(product.price)

  return (
    <Card
      className="group/card relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-50">
        {product.image && !imageError ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover/card:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 to-emerald-200">
            <ImageIcon className="size-10 text-emerald-400/60" />
          </div>
        )}

        {/* Category Badge */}
        {product.category && (
          <Badge
            variant="secondary"
            className="absolute left-2 top-2 border-emerald-200/60 bg-white/80 text-[11px] font-medium text-emerald-700 backdrop-blur-sm"
          >
            {product.category.name}
          </Badge>
        )}

        {/* Calories badge */}
        <div className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
          <Flame className="mr-0.5 inline-block size-2.5" />
          {product.calories} kcal
        </div>
      </div>

      {/* Content */}
      <CardContent className="flex flex-1 flex-col gap-2 pt-3 pb-2">
        {/* Name */}
        <h3 className="line-clamp-1 text-sm font-semibold text-foreground">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-lg font-bold text-emerald-600 tabular-nums">
          {priceYuan}
        </p>

        {/* Nutrient bars */}
        <div className="mt-auto flex flex-col gap-1">
          <NutrientBar
            label="蛋白质"
            value={product.protein}
            color="bg-emerald-500"
            icon={Beef}
          />
          <NutrientBar
            label="脂肪"
            value={product.fat}
            color="bg-amber-400"
            icon={Flame}
          />
          <NutrientBar
            label="碳水"
            value={product.carbs}
            color="bg-orange-400"
            icon={Wheat}
          />
        </div>

        {/* Add to cart button */}
        <Button
          variant="default"
          size="sm"
          className="mt-2 w-full bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800"
          onClick={handleAddToCart}
          disabled={loading}
        >
          <Plus className="size-3.5" />
          {loading ? "添加中..." : "加入购物车"}
        </Button>
      </CardContent>
    </Card>
  )
}
