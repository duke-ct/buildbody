import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET() {
  const categories = await db.category.findMany({ orderBy: { name: "asc" } })
  return NextResponse.json(categories)
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json()
  const category = await db.category.create({ data: { name: body.name, description: body.description, image: body.image } })
  return NextResponse.json(category, { status: 201 })
}
