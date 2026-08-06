import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Package, PackageCheck, PackageX, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { NutrientSummary } from "@/components/nutrients/NutrientSummary"
import { AddToCartButton } from "@/components/cart/AddToCartButton"
import { db } from "@/lib/db"

interface ProductDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params

  const product = await db.product.findUnique({
    where: { id },
    include: { category: true },
  })

  if (!product) {
    notFound()
  }

  const priceYuan = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
  }).format(product.price)

  const nutrients = {
    calories: product.calories,
    protein: product.protein,
    fat: product.fat,
    carbs: product.carbs,
    fiber: product.fiber,
    sodium: product.sodium,
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* ── Back Button ── */}
      <Button
        render={<Link href="/products" />}
        variant="ghost"
        className="group mb-6 gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        返回产品列表
      </Button>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* ── Left Column: Image ── */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] w-full items-center justify-center">
              <Package className="size-20 text-emerald-300/60" />
            </div>
          )}

          {/* Category badge on image */}
          {product.category && (
            <Badge
              variant="secondary"
              className="absolute left-4 top-4 border-emerald-200/60 bg-white/80 text-xs font-medium text-emerald-700 backdrop-blur-sm"
            >
              {product.category.name}
            </Badge>
          )}
        </div>

        {/* ── Right Column: Details ── */}
        <div className="flex flex-col gap-6">
          {/* Name & Price */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-3xl font-bold text-emerald-600 tabular-nums">
              {priceYuan}
            </p>
          </div>

          {/* Description */}
          <p className="leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Calories highlight */}
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3">
            <Flame className="size-5 text-orange-500" />
            <span className="text-sm font-medium text-emerald-800">
              {product.calories} 千卡/份
            </span>
          </div>

          {/* Stock indicator */}
          <div className="flex items-center gap-2">
            {product.stock > 10 ? (
              <>
                <PackageCheck className="size-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-700">
                  有货（库存 {product.stock} 件）
                </span>
              </>
            ) : product.stock > 0 ? (
              <>
                <PackageCheck className="size-4 text-amber-500" />
                <span className="text-sm font-medium text-amber-700">
                  库存紧张 — 仅剩 {product.stock} 件
                </span>
              </>
            ) : (
              <>
                <PackageX className="size-4 text-destructive" />
                <span className="text-sm font-medium text-destructive">
                  缺货
                </span>
              </>
            )}
          </div>

          {/* Add to Cart */}
          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              stock: product.stock,
            }}
          />
        </div>
      </div>

      {/* ── Nutrition Panel (full width below) ── */}
      <div className="mt-12 max-w-2xl">
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          营养成分
        </h2>
        <NutrientSummary nutrients={nutrients} />
      </div>
    </div>
  )
}
