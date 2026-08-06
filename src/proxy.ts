import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function proxy(request: NextRequest) {
  const session = await auth()

  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin")
  const isAuthRoute = request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/register")

  // Protect admin routes — must be admin
  if (isAdminRoute) {
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  // Protect cart/checkout routes — must be logged in
  const protectedPaths = ["/cart", "/checkout", "/profile", "/api/cart", "/api/checkout", "/api/admin", "/api/profile"]
  const isProtected = protectedPaths.some((p) => request.nextUrl.pathname.startsWith(p))
  if (isProtected && !session?.user) {
    // Don't redirect API routes, return 401 instead
    if (request.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*", "/cart", "/checkout", "/profile/:path*", "/api/cart/:path*", "/api/checkout/:path*", "/api/admin/:path*", "/api/profile/:path*"],
}
