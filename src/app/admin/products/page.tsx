"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Plus, Pencil, Trash2, Loader2, Box } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface ProductCategory {
  id: string
  name: string
}

interface AdminProduct {
  id: string
  name: string
  price: number
  image: string
  calories: number
  category: ProductCategory
}

export default function AdminProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/admin/products")
      if (!res.ok) throw new Error("Failed to fetch")
      const data: AdminProduct[] = await res.json()
      setProducts(data)
    } catch {
      toast.error("加载产品失败")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`确定要删除"${name}"吗？此操作不可撤销。`)) return

    setDeleting(id)
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete")
      toast.success(`"${name}" 已删除`)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch {
      toast.error("删除产品失败")
    } finally {
      setDeleting(null)
    }
  }

  // --- Loading state ---
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">产品</h1>
            <p className="mt-1 text-muted-foreground">管理您的产品目录</p>
          </div>
          <Skeleton className="h-9 w-32" />
        </div>
        <div className="rounded-lg border">
          <div className="space-y-2 p-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // --- Empty state ---
  if (products.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">产品</h1>
            <p className="mt-1 text-muted-foreground">管理您的产品目录</p>
          </div>
          <Link
            href="/admin/products/new"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-700 active:translate-y-px"
          >
            <Plus className="size-4" />
            添加产品
          </Link>
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg border py-16">
          <Box className="size-12 text-muted-foreground" />
          <p className="mt-4 text-lg font-medium">暂无产品</p>
          <p className="mt-1 text-sm text-muted-foreground">
            创建您的第一个产品以开始使用。
          </p>
          <Link
            href="/admin/products/new"
            className="mt-6 inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-700 active:translate-y-px"
          >
            <Plus className="size-4" />
            添加产品
          </Link>
        </div>
      </div>
    )
  }

  // --- Products table ---
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">产品</h1>
          <p className="mt-1 text-muted-foreground">管理您的产品目录</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-700 active:translate-y-px"
        >
          <Plus className="size-4" />
          添加产品
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">图片</TableHead>
              <TableHead>名称</TableHead>
              <TableHead>分类</TableHead>
              <TableHead className="text-right">价格</TableHead>
              <TableHead className="text-right">热量</TableHead>
              <TableHead className="text-right w-24">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="size-10 rounded-md object-cover bg-muted"
                  />
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  {product.category?.name ?? "—"}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  &yen;{product.price.toFixed(2)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {product.calories} kcal
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      size="icon-xs"
                      variant="ghost"
                      className="size-8 text-muted-foreground hover:text-foreground"
                      onClick={() => router.push(`/admin/products/${product.id}/edit`)}
                    >
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button
                      size="icon-xs"
                      variant="ghost"
                      className="size-8 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(product.id, product.name)}
                      disabled={deleting === product.id}
                    >
                      {deleting === product.id ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="size-3.5" />
                      )}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
