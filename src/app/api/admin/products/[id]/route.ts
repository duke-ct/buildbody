import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

async function checkAdmin() {
  const session = await auth()
  if (!session?.user?.id || session.user.role !== "ADMIN") return null
  return session
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await checkAdmin()
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 })

  const { id } = await params
  const body = await request.json()

  const product = await db.product.update({
    where: { id },
    data: {
      name: body.name,
      description: body.description,
      price: body.price,
      image: body.image,
      calories: body.calories,
      protein: body.protein ?? 0,
      fat: body.fat ?? 0,
      carbs: body.carbs ?? 0,
      fiber: body.fiber ?? 0,
      sodium: body.sodium ?? 0,
      stock: body.stock ?? 999,
      featured: body.featured ?? false,
      categoryId: body.categoryId,
    },
    include: { category: true },
  })

  return NextResponse.json(product)
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await checkAdmin()
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 })

  const { id } = await params
  await db.product.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
