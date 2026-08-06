"use client"

import { useEffect, useState } from "react"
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

export default function NewProductPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories")
        if (!res.ok) throw new Error("Failed to fetch categories")
        const data: Category[] = await res.json()
        setCategories(data)
      } catch {
        toast.error("加载分类失败")
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  const handleSubmit = async (data: Product) => {
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "创建产品失败")
      }
      toast.success("产品创建成功")
      router.push("/admin/products")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "创建产品失败")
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
            <h1 className="text-3xl font-bold tracking-tight">新建产品</h1>
            <p className="mt-1 text-muted-foreground">向您的目录添加新产品</p>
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
          <h1 className="text-3xl font-bold tracking-tight">新建产品</h1>
          <p className="mt-1 text-muted-foreground">向您的目录添加新产品</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>产品详情</CardTitle>
        </CardHeader>
        <CardContent>
          <ProductForm
            initialData={null}
            categories={categories}
            onSubmit={handleSubmit}
          />
        </CardContent>
      </Card>
    </div>
  )
}
