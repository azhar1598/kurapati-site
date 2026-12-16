import { readFile } from "node:fs/promises"
import path from "node:path"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { ACCESS_COOKIE_NAME, verifySessionCookieValue } from "@/lib/access"

const ALLOWED_MEDIA: Record<string, string> = {
  "doctors/anil.jpg": "doctors/anil.jpg",
  "doctors/bhaskar.jpg": "doctors/bhaskar.jpg",
  "doctors/brahma.jpg": "doctors/brahma.jpg",
  "doctors/muzeeb.jpg": "doctors/muzeeb.jpg",
  "doctors/pradeep.jpg": "doctors/pradeep.jpg",
  "doctors/prasanthi.jpg": "doctors/prasanthi.jpg",
  "doctors/ravindar.jpg": "doctors/ravindar.jpg",
  "doctors/sadhan.jpg": "doctors/sadhan.jpg",
  "community/dr-pradeep-desk.jpg": "community/dr-pradeep-desk.jpg",
  "community/thalassemia-day.jpg": "community/thalassemia-day.jpg",
  "community/yuvam-youth-day.jpg": "community/yuvam-youth-day.jpg",
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const cookieStore = await cookies()
  const authorized = await verifySessionCookieValue(cookieStore.get(ACCESS_COOKIE_NAME)?.value)
  if (!authorized) {
    return new NextResponse("Access denied", {
      status: 403,
      headers: { "Cache-Control": "no-store, private" },
    })
  }

  const { path: segments } = await params
  const key = segments.join("/")
  const relativePath = ALLOWED_MEDIA[key]
  if (!relativePath) {
    return new NextResponse("Not found", { status: 404 })
  }

  const fullPath = path.join(process.cwd(), "private-media", relativePath)
  const file = await readFile(fullPath)
  return new NextResponse(file, {
    status: 200,
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "private, max-age=3600",
    },
  })
}
