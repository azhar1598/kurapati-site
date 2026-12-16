import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { ACCESS_COOKIE_NAME, verifySessionCookieValue } from "@/lib/access"

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/open/") || pathname === "/no-access" || pathname === "/robots.txt") {
    return NextResponse.next()
  }

  const cookieValue = request.cookies.get(ACCESS_COOKIE_NAME)?.value
  const authorized = await verifySessionCookieValue(cookieValue)

  if (authorized) {
    const response = NextResponse.next()
    response.headers.set("Cache-Control", "private, no-store")
    response.headers.set("X-Robots-Tag", "noindex, nofollow")
    return response
  }

  if (pathname.startsWith("/api/") || pathname === "/sitemap.xml") {
    return new NextResponse("Access denied", {
      status: 403,
      headers: {
        "Cache-Control": "no-store, private",
        "X-Robots-Tag": "noindex, nofollow",
      },
    })
  }

  const rewriteUrl = request.nextUrl.clone()
  rewriteUrl.pathname = "/no-access"
  rewriteUrl.search = ""
  const response = NextResponse.rewrite(rewriteUrl)
  response.headers.set("Cache-Control", "no-store, private")
  response.headers.set("X-Robots-Tag", "noindex, nofollow")
  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
}
