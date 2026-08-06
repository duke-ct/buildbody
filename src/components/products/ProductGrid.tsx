"use client"

import { ProductCard } from "@/components/products/ProductCard"
import type { Product } from "@/types"

interface ProductGridProps {
  products: Product[]
  onAddToCart: (productId: string) => void
}

export function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-dashed border-muted-foreground/30 bg-muted/20 px-6 py-16 text-center">
        <p className="text-sm text-muted-foreground">
          暂无商品。请尝试调整筛选条件。
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}
