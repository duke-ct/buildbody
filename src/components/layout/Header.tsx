"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { ShoppingCart, User, LogOut, Leaf, Menu, X, UserCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useRef, useEffect } from "react"

export function Header() {
  const { data: session } = useSession()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    if (userMenuOpen) {
      document.addEventListener("mousedown", handler)
      return () => document.removeEventListener("mousedown", handler)
    }
  }, [userMenuOpen])

  const navLinks = [
    { href: "/products", label: "商品" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Leaf className="h-6 w-6" />
          <span>BuildBody</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/cart" className="inline-flex items-center justify-center size-9 rounded-lg hover:bg-muted hover:text-foreground transition-all [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5">
            <ShoppingCart className="h-5 w-5" />
          </Link>
          {session?.user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="inline-flex items-center justify-center size-9 rounded-lg hover:bg-muted hover:text-foreground transition-all cursor-pointer [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5"
              >
                <User className="h-5 w-5" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-1 z-50 w-48 rounded-lg border bg-popover p-1 text-popover-foreground shadow-md">
                  <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground truncate">
                    {session.user.email}
                  </div>
                  <div className="-mx-1 my-1 h-px bg-border" />
                  <button
                    onClick={() => { router.push("/profile"); setUserMenuOpen(false) }}
                    className="w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <UserCircle className="size-4" /> 个人中心
                  </button>
                  <button
                    onClick={() => { router.push("/cart"); setUserMenuOpen(false) }}
                    className="w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <ShoppingCart className="size-4" /> 购物车
                  </button>
                  {session.user.role === "ADMIN" && (
                    <button
                      onClick={() => { router.push("/admin"); setUserMenuOpen(false) }}
                      className="w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      管理面板
                    </button>
                  )}
                  <div className="-mx-1 my-1 h-px bg-border" />
                  <button
                    onClick={() => signOut()}
                    className="w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <LogOut className="size-4" /> 退出登录
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login">
              <Button variant="outline" size="sm">登录</Button>
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-background px-4 py-4 space-y-3">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/profile" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>个人中心</Link>
          <Link href="/cart" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>购物车</Link>
          {session?.user ? (
            <>
              {session.user.role === "ADMIN" && (
                <Link href="/admin" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>管理面板</Link>
              )}
              <button onClick={() => signOut()} className="text-sm text-muted-foreground">退出登录</button>
            </>
          ) : (
            <Link href="/login" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>登录</Link>
          )}
        </div>
      )}
    </header>
  )
}
