"use client"

import { ProductCard } from "@/components/products/ProductCard"
import type { Product } from "@/types"

export function FeaturedProductsSection({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={() => {}}
        />
      ))}
    </div>
  )
}
