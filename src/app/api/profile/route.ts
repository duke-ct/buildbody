import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { calcHealthProfile } from "@/lib/health"
import type { ActivityLevel, Goal, Gender } from "@/lib/health"
import { z } from "zod"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "未登录" }, { status: 401 })

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true, name: true, email: true, role: true,
      birthDate: true, gender: true, height: true, weight: true,
      activityLevel: true, goal: true, targetWeight: true,
    },
  })

  if (!user) return NextResponse.json({ error: "用户不存在" }, { status: 404 })

  const health = calcHealthProfile(
    user.birthDate,
    user.gender as Gender | null,
    user.height,
    user.weight,
    user.activityLevel as ActivityLevel | null,
    user.goal as Goal | null
  )

  return NextResponse.json({ ...user, health })
}

const profileSchema = z.object({
  name: z.string().min(1, "请输入姓名"),
  birthDate: z.string().optional().nullable(),
  gender: z.enum(["MALE", "FEMALE"]).optional().nullable(),
  height: z.number().min(50, "身高不能小于 50cm").max(250).optional().nullable(),
  weight: z.number().min(20, "体重不能小于 20kg").max(300).optional().nullable(),
  activityLevel: z.enum(["SEDENTARY", "LIGHT", "MODERATE", "ACTIVE", "VERY_ACTIVE"]).optional().nullable(),
  goal: z.enum(["LOSE", "MAINTAIN", "GAIN"]).optional().nullable(),
  targetWeight: z.number().min(20).max(300).optional().nullable(),
})

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "未登录" }, { status: 401 })

  const body = await request.json()
  const parsed = profileSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }

  const data = parsed.data

  const user = await db.user.update({
    where: { id: session.user.id },
    data: {
      name: data.name,
      birthDate: data.birthDate ? new Date(data.birthDate) : null,
      gender: data.gender ?? null,
      height: data.height ?? null,
      weight: data.weight ?? null,
      activityLevel: data.activityLevel ?? null,
      goal: data.goal ?? null,
      targetWeight: data.targetWeight ?? null,
    },
    select: {
      id: true, name: true, email: true,
      birthDate: true, gender: true, height: true, weight: true,
      activityLevel: true, goal: true, targetWeight: true,
    },
  })

  const health = calcHealthProfile(
    user.birthDate,
    user.gender as Gender | null,
    user.height,
    user.weight,
    user.activityLevel as ActivityLevel | null,
    user.goal as Goal | null
  )

  return NextResponse.json({ ...user, health })
}
