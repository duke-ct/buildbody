"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ACTIVITY_LABELS, GOAL_LABELS } from "@/lib/health"
import type { ActivityLevel, Goal, Gender } from "@/lib/health"

interface ProfileData {
  name: string
  birthDate: string | null
  gender: Gender | null
  height: number | null
  weight: number | null
  activityLevel: ActivityLevel | null
  goal: Goal | null
  targetWeight: number | null
}

export default function EditProfilePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<ProfileData>({
    name: "",
    birthDate: null,
    gender: null,
    height: null,
    weight: null,
    activityLevel: null,
    goal: null,
    targetWeight: null,
  })

  useEffect(() => {
    fetch("/api/profile")
      .then(r => {
        if (!r.ok) { router.push("/login"); return null }
        return r.json()
      })
      .then(data => {
        if (!data) return
        setForm({
          name: data.name || "",
          birthDate: data.birthDate ? data.birthDate.slice(0, 10) : null,
          gender: data.gender || null,
          height: data.height ?? null,
          weight: data.weight ?? null,
          activityLevel: data.activityLevel || null,
          goal: data.goal || null,
          targetWeight: data.targetWeight ?? null,
        })
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [router])

  const update = (key: keyof ProfileData, value: unknown) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) { toast.error("请输入姓名"); return }

    setSaving(true)
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          height: form.height ? Number(form.height) : null,
          weight: form.weight ? Number(form.weight) : null,
          targetWeight: form.targetWeight ? Number(form.targetWeight) : null,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        const msg = typeof data.error === "string" ? data.error : Object.values(data.error ?? {}).flat().join("；")
        toast.error(msg || "保存失败")
        return
      }
      toast.success("资料已保存")
      router.push("/profile")
    } catch {
      toast.error("网络错误，请重试")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <EditSkeleton />

  return (
    <div className="min-h-[80vh] bg-muted/30">
      {/* Top bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/profile" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> 返回资料
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">编辑个人资料</CardTitle>
            <p className="text-sm text-muted-foreground">完善以下信息以获取精准的健康指标计算</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">姓名 *</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={e => update("name", e.target.value)}
                  placeholder="请输入您的姓名"
                  required
                />
              </div>

              {/* Birth Date */}
              <div className="space-y-2">
                <Label htmlFor="birthDate">出生日期</Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={form.birthDate ?? ""}
                  onChange={e => update("birthDate", e.target.value || null)}
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label>性别</Label>
                <Select
                  value={form.gender ?? ""}
                  onValueChange={v => update("gender", v || null)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="请选择性别" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MALE">男</SelectItem>
                    <SelectItem value="FEMALE">女</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Height */}
              <div className="space-y-2">
                <Label htmlFor="height">身高 (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  min={50}
                  max={250}
                  step={0.1}
                  value={form.height ?? ""}
                  onChange={e => update("height", e.target.value ? Number(e.target.value) : null)}
                  placeholder="例如：170"
                />
              </div>

              {/* Weight */}
              <div className="space-y-2">
                <Label htmlFor="weight">体重 (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  min={20}
                  max={300}
                  step={0.1}
                  value={form.weight ?? ""}
                  onChange={e => update("weight", e.target.value ? Number(e.target.value) : null)}
                  placeholder="例如：65"
                />
              </div>

              {/* Activity Level */}
              <div className="space-y-2">
                <Label>活动水平</Label>
                <Select
                  value={form.activityLevel ?? ""}
                  onValueChange={v => update("activityLevel", v || null)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="请选择活动水平" />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map(k => (
                      <SelectItem key={k} value={k}>{ACTIVITY_LABELS[k]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Goal */}
              <div className="space-y-2">
                <Label>目标</Label>
                <Select
                  value={form.goal ?? ""}
                  onValueChange={v => update("goal", v || null)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="请选择健身目标" />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(GOAL_LABELS) as Goal[]).map(k => (
                      <SelectItem key={k} value={k}>{GOAL_LABELS[k]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Target Weight */}
              <div className="space-y-2">
                <Label htmlFor="targetWeight">目标体重 (kg)</Label>
                <Input
                  id="targetWeight"
                  type="number"
                  min={20}
                  max={300}
                  step={0.1}
                  value={form.targetWeight ?? ""}
                  onChange={e => update("targetWeight", e.target.value ? Number(e.target.value) : null)}
                  placeholder="例如：60"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" disabled={saving} className="flex-1">
                  {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                  {saving ? "保存中..." : "保存"}
                </Button>
                <Link href="/profile" className="flex-1">
                  <Button type="button" variant="outline" className="w-full">取消</Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function EditSkeleton() {
  return (
    <div className="min-h-[80vh] bg-muted/30">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Skeleton className="h-[600px] rounded-xl" />
      </div>
    </div>
  )
}
