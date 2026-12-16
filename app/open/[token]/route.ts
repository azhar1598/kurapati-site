import { NextResponse } from "next/server"
import {
  ACCESS_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  createSessionCookieValue,
  verifyAccessToken,
} from "@/lib/access"

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto")
  if (proto) return proto.split(",")[0].trim() === "https"
  return request.url.startsWith("https://")
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params
  const valid = await verifyAccessToken(token)
  const secureCookie = isHttpsRequest(request)

  if (!valid) {
    const denied = new NextResponse(null, {
      status: 303,
      headers: {
        Location: "/no-access",
        "Cache-Control": "no-store, private",
        "Referrer-Policy": "no-referrer",
      },
    })
    denied.cookies.set(ACCESS_COOKIE_NAME, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: secureCookie,
      path: "/",
      maxAge: 0,
    })
    return denied
  }

  const sessionValue = await createSessionCookieValue()
  if (!sessionValue) {
    return new NextResponse(null, {
      status: 303,
      headers: {
        Location: "/no-access",
        "Cache-Control": "no-store, private",
        "Referrer-Policy": "no-referrer",
      },
    })
  }

  const response = new NextResponse(null, {
    status: 303,
    headers: {
      Location: "/",
      "Cache-Control": "no-store, private",
      "Referrer-Policy": "no-referrer",
    },
  })
  response.cookies.set(ACCESS_COOKIE_NAME, sessionValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookie,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  })
  return response
}
