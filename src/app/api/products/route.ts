import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const category = searchParams.get("category")
  const search = searchParams.get("search")
  const sort = searchParams.get("sort") ?? "newest"
  const page = parseInt(searchParams.get("page") ?? "1")
  const limit = 12

  const where: Record<string, unknown> = {}
  if (category) where.category = { name: category }
  if (search) where.OR = [
    { name: { contains: search } },
    { description: { contains: search } },
  ]

  const orderBy: Record<string, string> = {}
  switch (sort) {
    case "price_asc": orderBy.price = "asc"; break
    case "price_desc": orderBy.price = "desc"; break
    case "calories_asc": orderBy.calories = "asc"; break
    case "calories_desc": orderBy.calories = "desc"; break
    default: orderBy.createdAt = "desc"
  }

  const [products, total] = await Promise.all([
    db.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: { category: true },
    }),
    db.product.count({ where }),
  ])

  return NextResponse.json({ products, total, page, totalPages: Math.ceil(total / limit) })
}
