"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { User, Mail, Calendar, Ruler, Weight, Target, Activity, Goal as GoalIcon, ChevronRight, Edit3, ArrowLeft, Flame, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { ACTIVITY_LABELS, GOAL_LABELS } from "@/lib/health"
import type { ActivityLevel, Goal, Gender } from "@/lib/health"

interface ProfileData {
  id: string; name: string; email: string;
  birthDate: string | null; gender: Gender | null;
  height: number | null; weight: number | null;
  activityLevel: ActivityLevel | null;
  goal: Goal | null; targetWeight: number | null;
  health: {
    age: number; bmi: number; bmiCategory: string; bmiColor: string;
    bmr: number; tdee: number; recommended: number;
  } | null
}

export default function ProfilePage() {
  const { data: session } = useSession()
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/profile")
      .then(r => r.json())
      .then(data => { setProfile(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <ProfileSkeleton />
  if (!profile) return <div className="text-center py-20 text-muted-foreground">加载失败，请刷新重试</div>

  const hasData = !!(profile.height && profile.weight && profile.gender && profile.birthDate && profile.activityLevel && profile.goal)

  return (
    <div className="min-h-[80vh] bg-muted/30">
      {/* Top bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> 返回首页
          </Link>
          <Link href="/profile/edit">
            <Button variant="outline" size="sm">
              <Edit3 className="h-4 w-4 mr-2" /> 编辑资料
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Basic Info Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <User className="h-5 w-5 text-primary" /> 基本信息
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoRow icon={User} label="姓名" value={profile.name} />
            <InfoRow icon={Mail} label="邮箱" value={profile.email} />
            <InfoRow icon={Calendar} label="出生日期" value={profile.birthDate ? new Date(profile.birthDate).toLocaleDateString("zh-CN") : "未设置"} />
            <InfoRow icon={User} label="性别" value={profile.gender === "MALE" ? "男" : profile.gender === "FEMALE" ? "女" : "未设置"} />
            <InfoRow icon={Ruler} label="身高" value={profile.height ? `${profile.height} cm` : "未设置"} />
            <InfoRow icon={Weight} label="体重" value={profile.weight ? `${profile.weight} kg` : "未设置"} />
            <InfoRow icon={Activity} label="活动水平" value={profile.activityLevel ? ACTIVITY_LABELS[profile.activityLevel] : "未设置"} />
            <InfoRow icon={GoalIcon} label="目标" value={profile.goal ? GOAL_LABELS[profile.goal] : "未设置"} />
            <InfoRow icon={Target} label="目标体重" value={profile.targetWeight ? `${profile.targetWeight} kg` : "未设置"} />
          </CardContent>
        </Card>

        {/* Health Metrics Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Flame className="h-5 w-5 text-accent" /> 健康指标
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!hasData ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>请先完善您的身体数据，系统将自动计算健康指标。</p>
                <Link href="/profile/edit">
                  <Button className="mt-4">去完善资料</Button>
                </Link>
              </div>
            ) : profile.health ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard label="年龄" value={profile.health.age} unit="岁" />
                <MetricCard
                  label="BMI"
                  value={profile.health.bmi}
                  unit={
                    <Badge variant="outline" className={profile.health.bmiColor}>
                      {profile.health.bmiCategory}
                    </Badge>
                  }
                />
                <MetricCard label="基础代谢 (BMR)" value={profile.health.bmr} unit="千卡/天" />
                <MetricCard label="每日消耗 (TDEE)" value={profile.health.tdee} unit="千卡/天" />
                {/* Recommended intake - full width highlight */}
                <div className="col-span-2 md:col-span-4 mt-2 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-emerald-700 font-medium">
                      {profile.goal === "LOSE" ? "🎯 减脂推荐摄入" : profile.goal === "GAIN" ? "🎯 增肌推荐摄入" : "🎯 维持体重推荐摄入"}
                    </p>
                    <p className="text-xs text-emerald-600 mt-1">
                      {profile.goal === "LOSE" ? "TDEE - 500 = 每天减少约 0.5kg/周" : profile.goal === "GAIN" ? "TDEE + 300 = 合理增肌节奏" : "保持当前体重"}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-emerald-700">{profile.health.recommended}</span>
                    <span className="text-sm text-emerald-600 ml-1">千卡/天</span>
                  </div>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
      <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium truncate">{value}</p>
      </div>
    </div>
  )
}

function MetricCard({ label, value, unit }: { label: string; value: number | string; unit: React.ReactNode }) {
  return (
    <div className="p-4 rounded-xl bg-white border text-center">
      <p className="text-xs text-muted-foreground mb-2">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
      <div className="mt-1 flex justify-center">{typeof unit === "string" ? <span className="text-xs text-muted-foreground">{unit}</span> : unit}</div>
    </div>
  )
}

function ProfileSkeleton() {
  return (
    <div className="min-h-[80vh] bg-muted/30">
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  )
}
