import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const cart = await db.cart.findUnique({
    where: { userId: session.user.id },
    include: { items: { include: { product: { include: { category: true } } }, orderBy: { createdAt: "desc" } } },
  })

  if (!cart) return NextResponse.json({ items: [], summary: null })

  const summary = {
    totalPrice: cart.items.reduce((s, i) => s + i.product.price * i.quantity, 0),
    totalCalories: cart.items.reduce((s, i) => s + i.product.calories * i.quantity, 0),
    totalProtein: cart.items.reduce((s, i) => s + i.product.protein * i.quantity, 0),
    totalFat: cart.items.reduce((s, i) => s + i.product.fat * i.quantity, 0),
    totalCarbs: cart.items.reduce((s, i) => s + i.product.carbs * i.quantity, 0),
    totalFiber: cart.items.reduce((s, i) => s + i.product.fiber * i.quantity, 0),
    totalSodium: cart.items.reduce((s, i) => s + i.product.sodium * i.quantity, 0),
  }

  return NextResponse.json({ items: cart.items, summary })
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await request.json()
  const { productId, quantity = 1 } = body

  // Ensure cart exists
  let cart = await db.cart.findUnique({ where: { userId: session.user.id } })
  if (!cart) cart = await db.cart.create({ data: { userId: session.user.id } })

  // Check if product already in cart
  const existing = await db.cartItem.findFirst({ where: { cartId: cart.id, productId } })
  if (existing) {
    await db.cartItem.update({ where: { id: existing.id }, data: { quantity: existing.quantity + quantity } })
  } else {
    await db.cartItem.create({ data: { cartId: cart.id, productId, quantity } })
  }

  return NextResponse.json({ success: true }, { status: 201 })
}
