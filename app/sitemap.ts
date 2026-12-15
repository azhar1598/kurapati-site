import type { MetadataRoute } from "next"
import { doctors, guides, nav } from "@/lib/content"
import { siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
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
