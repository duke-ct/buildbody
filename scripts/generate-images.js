// Generate SVG placeholder images for all products
const fs = require("fs")
const path = require("path")

const products = [
  {
    filename: "lean-body-shake.svg",
    emoji: "🥤",
    name: "Lean Body Shake",
    gradient: ["#d4fceb", "#059669"],
  },
  {
    filename: "green-detox-smoothie.svg",
    emoji: "🥬",
    name: "Green Detox Smoothie",
    gradient: ["#d1fae5", "#10b981"],
  },
  {
    filename: "keto-fat-bomb-bar.svg",
    emoji: "🍫",
    name: "Keto Fat Bomb Bar",
    gradient: ["#fef3c7", "#d97706"],
  },
  {
    filename: "protein-crunch-bites.svg",
    emoji: "🍪",
    name: "Protein Crunch Bites",
    gradient: ["#fce7f3", "#db2777"],
  },
  {
    filename: "almond-energy-balls.svg",
    emoji: "⚡",
    name: "Almond Energy Balls",
    gradient: ["#fef9c3", "#ca8a04"],
  },
  {
    filename: "cold-pressed-green-juice.svg",
    emoji: "🧃",
    name: "Cold Pressed Green Juice",
    gradient: ["#ccfbf1", "#0d9488"],
  },
  {
    filename: "electrolyte-hydration-drink.svg",
    emoji: "💧",
    name: "Electrolyte Hydration",
    gradient: ["#e0f2fe", "#0284c7"],
  },
  {
    filename: "matcha-latte-powder.svg",
    emoji: "🍵",
    name: "Matcha Latte Powder",
    gradient: ["#dcfce7", "#16a34a"],
  },
  {
    filename: "quinoa-kale-bowl.svg",
    emoji: "🥗",
    name: "Quinoa & Kale Bowl",
    gradient: ["#fef7ed", "#ea580c"],
  },
  {
    filename: "grilled-chicken-breast.svg",
    emoji: "🍗",
    name: "Grilled Chicken Breast",
    gradient: ["#fef2f2", "#dc2626"],
  },
  {
    filename: "overnight-oats-jar.svg",
    emoji: "🥣",
    name: "Overnight Oats Jar",
    gradient: ["#fefce8", "#a16207"],
  },
  {
    filename: "salmon-avocado-poke.svg",
    emoji: "🍣",
    name: "Salmon & Avocado Poke",
    gradient: ["#fff1f2", "#e11d48"],
  },
  {
    filename: "multivitamin-gummies.svg",
    emoji: "💊",
    name: "Multivitamin Gummies",
    gradient: ["#f5f3ff", "#7c3aed"],
  },
  {
    filename: "omega3-fish-oil.svg",
    emoji: "🐟",
    name: "Omega-3 Fish Oil",
    gradient: ["#eff6ff", "#2563eb"],
  },
  {
    filename: "whey-protein-isolate.svg",
    emoji: "🏋️",
    name: "Whey Protein Isolate",
    gradient: ["#ecfdf5", "#047857"],
  },
  {
    filename: "pre-workout-energy.svg",
    emoji: "⚡",
    name: "Pre-Workout Energy",
    gradient: ["#fff7ed", "#ea580c"],
  },
]

const outDir = path.join(__dirname, "..", "public", "images", "products")

for (const p of products) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${p.gradient[0]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${p.gradient[1]};stop-opacity:0.3" />
    </linearGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-opacity="0.1"/>
    </filter>
  </defs>
  <rect width="400" height="400" fill="url(#bg)" rx="16"/>
  <circle cx="200" cy="170" r="72" fill="white" opacity="0.9" filter="url(#shadow)"/>
  <text x="200" y="195" text-anchor="middle" font-size="64" dominant-baseline="central">${p.emoji}</text>
  <text x="200" y="300" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="600" fill="#1f2937">${p.name}</text>
</svg>`

  fs.writeFileSync(path.join(outDir, p.filename), svg)
  console.log(`✅ ${p.filename}`)
}

console.log(`\n🎉 Generated ${products.length} product images`)
