import { PrismaClient } from "@prisma/client"
import { hash } from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 正在填充数据库...")

  const adminPassword = await hash("admin123", 12)
  await prisma.user.upsert({
    where: { email: "admin@buildbody.com" },
    update: {},
    create: {
      email: "admin@buildbody.com",
      password: adminPassword,
      name: "管理员",
      role: "ADMIN",
    },
  })
  console.log("  ✅ 管理员: admin@buildbody.com / admin123")

  const userPassword = await hash("user123", 12)
  const user = await prisma.user.upsert({
    where: { email: "user@buildbody.com" },
    update: {},
    create: {
      email: "user@buildbody.com",
      password: userPassword,
      name: "测试用户",
      role: "USER",
    },
  })
  await prisma.cart.upsert({
    where: { userId: user.id },
    update: {},
    create: { userId: user.id },
  })
  console.log("  ✅ 用户: user@buildbody.com / user123")

  const categories = [
    { name: "Meal Replacement", description: "代餐奶昔和能量棒", image: "/images/categories/meal-replacement.svg" },
    { name: "Protein Snacks", description: "高蛋白低热量零食", image: "/images/categories/protein-snacks.svg" },
    { name: "Healthy Drinks", description: "低糖健康饮品", image: "/images/categories/healthy-drinks.svg" },
    { name: "Whole Foods", description: "天然全食食品", image: "/images/categories/whole-foods.svg" },
    { name: "Supplements", description: "维生素和膳食补充剂", image: "/images/categories/supplements.svg" },
  ]

  const catMap: Record<string, string> = {}
  for (const cat of categories) {
    const c = await prisma.category.upsert({ where: { name: cat.name }, update: {}, create: cat })
    catMap[cat.name] = c.id
  }
  console.log(`  ✅ ${categories.length} 个分类`)

  const products = [
    { name: "Lean Body Shake", description: "代餐奶昔，含 25g 蛋白质，低糖配方。运动后恢复的理想选择。", price: 39.90, calories: 180, protein: 25, fat: 3, carbs: 12, fiber: 4, sodium: 210, featured: true, image: "/images/products/lean-body-shake.svg", cat: "Meal Replacement" },
    { name: "Green Detox Smoothie", description: "有机绿色蔬果昔，含菠菜、羽衣甘蓝和螺旋藻。排毒养颜，补充能量。", price: 29.90, calories: 120, protein: 8, fat: 1.5, carbs: 20, fiber: 6, sodium: 80, featured: true, image: "/images/products/green-detox-smoothie.svg", cat: "Meal Replacement" },
    { name: "Keto Fat Bomb Bar", description: "低碳水、高脂肪生酮友好能量棒。饱腹持久，满足感强。", price: 15.90, calories: 220, protein: 10, fat: 18, carbs: 5, fiber: 3, sodium: 120, image: "/images/products/keto-fat-bomb-bar.svg", cat: "Protein Snacks" },
    { name: "Protein Crunch Bites", description: "酥脆蛋白小食，黑巧克力涂层。无负罪感的美味零食。", price: 19.90, calories: 150, protein: 15, fat: 6, carbs: 10, fiber: 2, sodium: 95, featured: true, image: "/images/products/protein-crunch-bites.svg", cat: "Protein Snacks" },
    { name: "Almond Energy Balls", description: "生杏仁椰枣能量球。天然糖分，持续释放能量。", price: 22.90, calories: 130, protein: 5, fat: 8, carbs: 14, fiber: 3, sodium: 5, image: "/images/products/almond-energy-balls.svg", cat: "Protein Snacks" },
    { name: "Cold Pressed Green Juice", description: "鲜冷压蔬果汁，含黄瓜、芹菜、苹果和生姜。清爽解渴。", price: 12.90, calories: 80, protein: 1, fat: 0, carbs: 18, fiber: 1, sodium: 45, image: "/images/products/cold-pressed-green-juice.svg", cat: "Healthy Drinks" },
    { name: "Electrolyte Hydration Drink", description: "零糖电解质饮料，含镁、钾和锌。运动后完美补水。", price: 8.90, calories: 10, protein: 0, fat: 0, carbs: 2, fiber: 0, sodium: 150, image: "/images/products/electrolyte-hydration-drink.svg", cat: "Healthy Drinks" },
    { name: "Matcha Latte Powder", description: "优质日本抹茶配椰奶粉。富含抗氧化物质，醇香浓郁。", price: 35.90, calories: 60, protein: 2, fat: 3, carbs: 6, fiber: 1, sodium: 25, featured: true, image: "/images/products/matcha-latte-powder.svg", cat: "Healthy Drinks" },
    { name: "Quinoa & Kale Bowl", description: "即食藜麦羽衣甘蓝碗，配烤蔬菜和芝麻酱。营养均衡。", price: 25.90, calories: 350, protein: 14, fat: 12, carbs: 45, fiber: 8, sodium: 380, image: "/images/products/quinoa-kale-bowl.svg", cat: "Whole Foods" },
    { name: "Grilled Chicken Breast", description: "预烹调调味鸡胸肉。含 30g 蛋白质，微波加热 2 分钟即食。", price: 18.90, calories: 165, protein: 31, fat: 3.6, carbs: 0, fiber: 0, sodium: 320, featured: true, image: "/images/products/grilled-chicken-breast.svg", cat: "Whole Foods" },
    { name: "Overnight Oats Jar", description: "隔夜燕麦杯，含奇亚籽、浆果和杏仁奶。随手带走的营养早餐。", price: 14.90, calories: 290, protein: 10, fat: 9, carbs: 42, fiber: 7, sodium: 60, image: "/images/products/overnight-oats-jar.svg", cat: "Whole Foods" },
    { name: "Salmon & Avocado Poke", description: "新鲜三文鱼波奇饭，配牛油果、毛豆和糙米。高蛋白低脂。", price: 32.90, calories: 420, protein: 28, fat: 18, carbs: 35, fiber: 5, sodium: 450, image: "/images/products/salmon-avocado-poke.svg", cat: "Whole Foods" },
    { name: "Multivitamin Gummies", description: "每日复合维生素软糖，含 A-Z 必需维生素。好吃又健康。", price: 45.90, calories: 15, protein: 0, fat: 0, carbs: 3, fiber: 0, sodium: 0, image: "/images/products/multivitamin-gummies.svg", cat: "Supplements" },
    { name: "Omega-3 Fish Oil", description: "高纯度 Omega-3 鱼油。支持心脑血管和大脑健康。", price: 55.90, calories: 10, protein: 0, fat: 1, carbs: 0, fiber: 0, sodium: 0, image: "/images/products/omega3-fish-oil.svg", cat: "Supplements" },
    { name: "Whey Protein Isolate", description: "纯乳清分离蛋白，每勺 27g 蛋白质。香草口味，低脂低碳水。", price: 69.90, calories: 110, protein: 27, fat: 0.5, carbs: 1, fiber: 0, sodium: 50, featured: true, image: "/images/products/whey-protein-isolate.svg", cat: "Supplements" },
    { name: "Pre-Workout Energy", description: "清洁能量预锻炼补剂，含β-丙氨酸和咖啡因。无人工色素。", price: 49.90, calories: 5, protein: 0, fat: 0, carbs: 1, fiber: 0, sodium: 30, image: "/images/products/pre-workout-energy.svg", cat: "Supplements" },
  ]

  for (const p of products) {
    const { cat, ...data } = p
    await prisma.product.create({ data: { ...data, categoryId: catMap[cat] } })
  }
  console.log(`  ✅ ${products.length} 件商品`)

  console.log("\n🎉 数据填充完成！")
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
