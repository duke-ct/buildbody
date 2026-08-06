import Link from "next/link"
import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/50 mt-auto">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary">
              <Leaf className="h-5 w-5" />
              BuildBody
            </Link>
            <p className="text-sm text-muted-foreground">您的健康食品市场。追踪热量，聪明饮食，更好生活。</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">商城</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/products" className="hover:text-foreground">全部商品</Link></li>
              <li><Link href="/products?category=Meal+Replacement" className="hover:text-foreground">代餐食品</Link></li>
              <li><Link href="/products?category=Protein+Snacks" className="hover:text-foreground">蛋白质零食</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">账户</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/login" className="hover:text-foreground">登录</Link></li>
              <li><Link href="/register" className="hover:text-foreground">注册</Link></li>
              <li><Link href="/cart" className="hover:text-foreground">购物车</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">营养追踪</h4>
            <p className="text-sm text-muted-foreground">每件商品都配有详细的营养信息。追踪您每次购买的热量和宏量营养素。</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} BuildBody. 保留所有权利。
        </div>
      </div>
    </footer>
  )
}
