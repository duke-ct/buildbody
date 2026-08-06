const fs = require("fs")
const path = require("path")

const categories = [
  {
    filename: "meal-replacement.svg",
    emoji: "🥤",
    name: "代餐食品",
    gradient: ["#d4fceb", "#059669"],
  },
  {
    filename: "protein-snacks.svg",
    emoji: "🍪",
    name: "蛋白质零食",
    gradient: ["#fef3c7", "#d97706"],
  },
  {
    filename: "healthy-drinks.svg",
    emoji: "🧃",
    name: "健康饮品",
    gradient: ["#e0f2fe", "#0284c7"],
  },
  {
    filename: "whole-foods.svg",
    emoji: "🥗",
    name: "全食食品",
    gradient: ["#fef7ed", "#ea580c"],
  },
  {
    filename: "supplements.svg",
    emoji: "💊",
    name: "营养补剂",
    gradient: ["#f5f3ff", "#7c3aed"],
  },
]

const outDir = path.join(__dirname, "..", "public", "images", "categories")

for (const c of categories) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c.gradient[0]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${c.gradient[1]};stop-opacity:0.3" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg)" rx="16"/>
  <circle cx="200" cy="160" r="72" fill="white" opacity="0.9"/>
  <text x="200" y="185" text-anchor="middle" font-size="64" dominant-baseline="central">${c.emoji}</text>
  <text x="200" y="300" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1f2937">${c.name}</text>
</svg>`

  fs.writeFileSync(path.join(outDir, c.filename), svg)
  console.log(`✅ ${c.filename}`)
}

console.log(`\n🎉 Generated ${categories.length} category images`)
