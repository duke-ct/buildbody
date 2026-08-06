import Link from "next/link"
import { Leaf, Dumbbell, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FeaturedProductsSection } from "@/components/products/FeaturedProductsSection"
import { db } from "@/lib/db"

export default async function HomePage() {
  const rawProducts = await db.product.findMany({
    where: { featured: true },
    include: { category: true },
    take: 4,
  })

  // Serialize Date fields to strings for client components
  const featuredProducts = rawProducts.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }))

  return (
    <div className="flex flex-col">
      {/* ───── Hero Section ───── */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 px-4 py-24 text-center text-white">
        {/* Decorative background blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-20 size-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute -right-16 bottom-0 size-80 rounded-full bg-teal-400/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl space-y-6">
          <div className="mx-auto flex items-center justify-center gap-3">
            <Leaf className="size-8 text-emerald-200" />
            <Dumbbell className="size-8 text-emerald-200" />
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            吃得聪明，活得更好。
          </h1>

          <p className="mx-auto max-w-xl text-lg text-emerald-100/90 sm:text-xl">
            追踪每一卡路里和宏量营养素。选购健康食品，为身体提供能量，
            更快达成健身目标。
          </p>

          <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center">
            <Button
              render={<Link href="/products" />}
              size="lg"
              className="gap-2 bg-white text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
            >
              立即选购
              <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<Link href="/products" />}
              variant="outline"
              size="lg"
              className="gap-2 border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              浏览分类
            </Button>
          </div>
        </div>
      </section>

      {/* ───── Featured Products Section ───── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                精选产品
              </h2>
              <p className="mt-1 text-muted-foreground">
                精心挑选的健康必需品，为您的一天提供动力。
              </p>
            </div>
            <Button
              render={<Link href="/products" />}
              variant="ghost"
              className="hidden gap-1 text-emerald-600 hover:text-emerald-700 sm:inline-flex"
            >
              查看全部
              <ArrowRight className="size-4" />
            </Button>
          </div>

          {featuredProducts.length > 0 ? (
            <FeaturedProductsSection products={featuredProducts} />
          ) : (
            <div className="flex min-h-[200px] items-center justify-center rounded-xl border border-dashed border-muted-foreground/30 bg-muted/20 px-6 py-16 text-center">
              <p className="text-sm text-muted-foreground">
                暂无精选产品，敬请关注！
              </p>
            </div>
          )}

          <div className="mt-10 flex justify-center sm:hidden">
            <Button
              render={<Link href="/products" />}
              variant="outline"
              className="gap-2"
            >
              查看全部产品
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
