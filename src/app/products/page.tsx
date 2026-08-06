"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ProductFilters } from "@/components/products/ProductFilters"
import { ProductGrid } from "@/components/products/ProductGrid"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import type { Product, ProductFilters as ProductFiltersType, Category } from "@/types"

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
          <Skeleton className="aspect-[4/3] w-full rounded-none" />
          <div className="space-y-2 p-3 pb-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="mt-2 h-2 w-full" />
            <Skeleton className="h-2 w-full" />
            <Skeleton className="h-2 w-full" />
            <Skeleton className="mt-2 h-7 w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Pick<Category, "id" | "name">[]>([])
  const [filters, setFilters] = useState<ProductFiltersType>({
    search: "",
    category: "",
    sort: "newest",
  })
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  // ── Fetch categories once on mount ──
  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data: Category[]) => setCategories(data))
      .catch(() => {})
  }, [])

  // ── Fetch products when filters or page change (debounced for search) ──
  const fetchProducts = useCallback(async (
    currentFilters: ProductFiltersType,
    currentPage: number
  ) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (currentFilters.category) params.set("category", currentFilters.category)
      if (currentFilters.search) params.set("search", currentFilters.search)
      if (currentFilters.sort) params.set("sort", currentFilters.sort)
      params.set("page", String(currentPage))

      const res = await fetch(`/api/products?${params}`)
      if (!res.ok) throw new Error("Failed to fetch products")
      const data = await res.json()
      setProducts(data.products as Product[])
      setTotalPages(data.totalPages as number)
    } catch {
      setProducts([])
      setTotalPages(1)
    } finally {
      setLoading(false)
    }
  }, [])

  // Debounced fetch — runs when filters or page update
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      fetchProducts(filters, page)
    }, 350)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [filters, page, fetchProducts])

  // ── Handlers ──
  const handleFilterChange = (newFilters: ProductFiltersType) => {
    setFilters(newFilters)
    setPage(1)
  }

  const handleAddToCart = () => {
    // ProductCard handles the cart API call internally;
    // we just need a callback to satisfy the prop.
  }

  const handlePrevPage = () => setPage((p) => Math.max(1, p - 1))
  const handleNextPage = () => setPage((p) => Math.min(totalPages, p + 1))

  // ── Generate visible page numbers (window of 5) ──
  const pageNumbers: number[] = []
  const maxVisible = 5
  let start = Math.max(1, page - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages, start + maxVisible - 1)
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  for (let i = start; i <= end; i++) {
    pageNumbers.push(i)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* ── Page Header ── */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          我们的产品
        </h1>
        <p className="mt-1 text-muted-foreground">
          浏览健康餐食、零食和补剂，为实现目标提供能量。
        </p>
      </div>

      {/* ── Filters ── */}
      <div className="mb-6">
        <ProductFilters
          categories={categories}
          currentFilters={filters}
          onFilterChange={handleFilterChange}
        />
      </div>

      {/* ── Product Grid ── */}
      {loading ? (
        <ProductGridSkeleton />
      ) : (
        <ProductGrid products={products} onAddToCart={handleAddToCart} />
      )}

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevPage}
            disabled={page <= 1}
            className="gap-1"
          >
            <ChevronLeft className="size-4" />
            上一页
          </Button>

          {pageNumbers.map((p) => (
            <Button
              key={p}
              variant={p === page ? "default" : "outline"}
              size="sm"
              onClick={() => setPage(p)}
              className="min-w-[2.5rem]"
            >
              {p}
            </Button>
          ))}

          <Button
            variant="outline"
            size="sm"
            onClick={handleNextPage}
            disabled={page >= totalPages}
            className="gap-1"
          >
            下一页
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}

      {/* ── Results summary ── */}
      {!loading && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          第 {page} 页，共 {totalPages || 1} 页
          {products.length > 0 && ` — 显示 ${products.length} 件产品`}
        </p>
      )}
    </div>
  )
}
