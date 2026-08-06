"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Package, Tags, ShoppingBag, DollarSign, ArrowRight, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

interface Stats {
  totalProducts: number
  totalCategories: number
  totalOrders: number
}

const statCards = [
  {
    key: "totalProducts" as const,
    label: "产品总数",
    icon: Package,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    key: "totalCategories" as const,
    label: "分类总数",
    icon: Tags,
    color: "text-sky-600",
    bg: "bg-sky-100",
  },
  {
    key: "totalOrders" as const,
    label: "订单总数",
    icon: ShoppingBag,
    color: "text-amber-600",
    bg: "bg-amber-100",
  },
]

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/admin/stats")
        if (!res.ok) throw new Error("Failed to fetch stats")
        const data: Stats = await res.json()
        setStats(data)
      } catch {
        // Stats failed silently
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">仪表盘</h1>
        <p className="mt-1 text-muted-foreground">商店概览</p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map(({ key, label, icon: Icon, color, bg }) => (
          <Card key={key}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {label}
              </CardTitle>
              <div className={`rounded-md p-1.5 ${bg}`}>
                <Icon className={`size-4 ${color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-7 w-16" />
              ) : (
                <p className="text-2xl font-bold tabular-nums">
                  {stats ? stats[key] : "—"}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick links */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">快捷操作</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="hover:border-emerald-200 transition-colors">
            <CardContent className="p-6">
              <Link
                href="/admin/products"
                className="group/button inline-flex w-full shrink-0 items-center justify-between rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none hover:bg-muted hover:text-foreground active:translate-y-px"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-100">
                    <Package className="size-5 text-emerald-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold">管理产品</p>
                    <p className="text-sm font-normal text-muted-foreground">添加、编辑或删除产品</p>
                  </div>
                </div>
                <ArrowRight className="size-5 text-muted-foreground shrink-0" />
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:border-emerald-200 transition-colors">
            <CardContent className="p-6">
              <Link
                href="/admin/categories"
                className="group/button inline-flex w-full shrink-0 items-center justify-between rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none hover:bg-muted hover:text-foreground active:translate-y-px"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-sky-100">
                    <Tags className="size-5 text-sky-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold">管理分类</p>
                    <p className="text-sm font-normal text-muted-foreground">整理您的产品目录</p>
                  </div>
                </div>
                <ArrowRight className="size-5 text-muted-foreground shrink-0" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
