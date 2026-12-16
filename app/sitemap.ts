import type { MetadataRoute } from "next"
import { cookies } from "next/headers"
import { ACCESS_COOKIE_NAME, verifySessionCookieValue } from "@/lib/access"
import { doctors, guides, nav } from "@/lib/content"
import { siteUrl } from "@/lib/site"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cookieStore = await cookies()
  const authorized = await verifySessionCookieValue(cookieStore.get(ACCESS_COOKIE_NAME)?.value)
  if (!authorized) return []

  const paths = [
    "/",
    ...nav.map((item) => item.href),
    "/appointment",
    ...doctors.map((doctor) => `/doctors/${doctor.slug}`),
    ...guides.map((guide) => `/parents/${guide.slug}`),
  ]
  return paths.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : 0.7,
  }))
}
