/**
 * 用户健康计算工具
 *
 * BMI:   体重(kg) / 身高²(m²)
 * BMR:   Mifflin-St Jeor 公式
 * TDEE:  BMR × 活动系数
 */

export type Gender = "MALE" | "FEMALE"
export type ActivityLevel = "SEDENTARY" | "LIGHT" | "MODERATE" | "ACTIVE" | "VERY_ACTIVE"
export type Goal = "LOSE" | "MAINTAIN" | "GAIN"

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  SEDENTARY: "久坐（几乎不运动）",
  LIGHT: "轻度（每周 1-3 天运动）",
  MODERATE: "中度（每周 3-5 天运动）",
  ACTIVE: "高度（每周 6-7 天运动）",
  VERY_ACTIVE: "极高（高强度体力劳动/每天训练）",
}

export const GOAL_LABELS: Record<Goal, string> = {
  LOSE: "减脂",
  MAINTAIN: "维持体重",
  GAIN: "增肌",
}

const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  SEDENTARY: 1.2,
  LIGHT: 1.375,
  MODERATE: 1.55,
  ACTIVE: 1.725,
  VERY_ACTIVE: 1.9,
}

/** 根据出生日期计算年龄 */
export function calcAge(birthDate: Date): number {
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--
  return age
}

/** BMI = 体重(kg) / 身高²(m) */
export function calcBMI(weightKg: number, heightCm: number): number {
  const h = heightCm / 100
  return Math.round((weightKg / (h * h)) * 10) / 10
}

/** 返回 BMI 分类 */
export function bmiCategory(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: "偏瘦", color: "text-amber-500" }
  if (bmi < 24) return { label: "正常", color: "text-emerald-500" }
  if (bmi < 28) return { label: "偏胖", color: "text-orange-500" }
  return { label: "肥胖", color: "text-red-500" }
}

/**
 * BMR — Mifflin-St Jeor 公式
 * 男: 10 × 体重 + 6.25 × 身高 - 5 × 年龄 + 5
 * 女: 10 × 体重 + 6.25 × 身高 - 5 × 年龄 - 161
 */
export function calcBMR(weightKg: number, heightCm: number, age: number, gender: Gender): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age
  return Math.round(gender === "MALE" ? base + 5 : base - 161)
}

/** TDEE = BMR × 活动系数 */
export function calcTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_FACTORS[activityLevel])
}

/** 推荐每日摄入 */
export function calcRecommended(tdee: number, goal: Goal): number {
  switch (goal) {
    case "LOSE": return tdee - 500
    case "GAIN": return tdee + 300
    default: return tdee
  }
}

/** 计算所有健康指标 */
export function calcHealthProfile(
  birthDate: Date | null | undefined,
  gender: Gender | null | undefined,
  heightCm: number | null | undefined,
  weightKg: number | null | undefined,
  activityLevel: ActivityLevel | null | undefined,
  goal: Goal | null | undefined
) {
  if (!birthDate || !gender || !heightCm || !weightKg || !activityLevel || !goal) {
    return null
  }

  const age = calcAge(birthDate)
  const bmi = calcBMI(weightKg, heightCm)
  const bmr = calcBMR(weightKg, heightCm, age, gender)
  const tdee = calcTDEE(bmr, activityLevel)
  const recommended = calcRecommended(tdee, goal)
  const bmiInfo = bmiCategory(bmi)

  return { age, bmi, bmiCategory: bmiInfo.label, bmiColor: bmiInfo.color, bmr, tdee, recommended }
}
