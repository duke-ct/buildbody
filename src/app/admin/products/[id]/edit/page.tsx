"use client"

import { useEffect, useState, use } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProductForm, type Product } from "@/components/products/ProductForm"

interface Category {
  id: string
  name: string
}

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)

  const [product, setProduct] = useState<Product | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productRes, categoriesRes] = await Promise.all([
          fetch(`/api/products/${id}`),
          fetch("/api/categories"),
        ])
        if (!productRes.ok) throw new Error("Failed to fetch product")
        if (!categoriesRes.ok) throw new Error("Failed to fetch categories")

        const productData = await productRes.json()
        const categoriesData: Category[] = await categoriesRes.json()

        setProduct(productData)
        setCategories(categoriesData)
      } catch {
        toast.error("加载数据失败")
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  const handleSubmit = async (data: Product) => {
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "更新产品失败")
      }
      toast.success("产品更新成功")
      router.push("/admin/products")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "更新产品失败")
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/products"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium transition-all hover:bg-muted hover:text-foreground active:translate-y-px"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">编辑产品</h1>
            <p className="mt-1 text-muted-foreground">正在加载产品数据...</p>
          </div>
        </div>
        <Card>
          <CardContent className="flex items-center justify-center py-16">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/products"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium transition-all hover:bg-muted hover:text-foreground active:translate-y-px"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">未找到产品</h1>
            <p className="mt-1 text-muted-foreground">
              您要找的产品不存在。
            </p>
          </div>
        </div>
        <Link
          href="/admin/products"
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-700 active:translate-y-px"
        >
          返回产品列表
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/products"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium transition-all hover:bg-muted hover:text-foreground active:translate-y-px"
        >
          <ArrowLeft className="size-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">编辑产品</h1>
          <p className="mt-1 text-muted-foreground">
            正在编辑 <span className="font-medium text-foreground">{product.name}</span>
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>产品详情</CardTitle>
        </CardHeader>
        <CardContent>
          <ProductForm
            initialData={product}
            categories={categories}
            onSubmit={handleSubmit}
          />
        </CardContent>
      </Card>
    </div>
  )
}
