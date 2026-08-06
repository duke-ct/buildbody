import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function POST() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const cart = await db.cart.findUnique({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } } },
  })

  if (!cart || cart.items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 })
  }

  const totalPrice = cart.items.reduce((s, i) => s + i.product.price * i.quantity, 0)
  const totalCalories = cart.items.reduce((s, i) => s + i.product.calories * i.quantity, 0)
  const totalProtein = cart.items.reduce((s, i) => s + i.product.protein * i.quantity, 0)
  const totalFat = cart.items.reduce((s, i) => s + i.product.fat * i.quantity, 0)
  const totalCarbs = cart.items.reduce((s, i) => s + i.product.carbs * i.quantity, 0)
  const totalFiber = cart.items.reduce((s, i) => s + i.product.fiber * i.quantity, 0)
  const totalSodium = cart.items.reduce((s, i) => s + i.product.sodium * i.quantity, 0)

  const order = await db.order.create({
    data: {
      userId: session.user.id,
      totalPrice,
      totalCalories,
      totalProtein,
      totalFat,
      totalCarbs,
      totalFiber,
      totalSodium,
      items: {
        create: cart.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
          calories: item.product.calories,
        })),
      },
    },
    include: { items: { include: { product: true } } },
  })

  // Clear cart
  await db.cartItem.deleteMany({ where: { cartId: cart.id } })

  return NextResponse.json({ order }, { status: 201 })
}
