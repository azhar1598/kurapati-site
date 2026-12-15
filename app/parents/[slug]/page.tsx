import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { GuideView } from "@/components/parents-view"
import { getGuide, guides } from "@/lib/content"

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}
  return { title: guide.title.en, description: guide.lede.en, alternates: { canonical: `/parents/${slug}` } }
}

async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()
  return <GuideView guide={guide} />
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="px-5 py-24 text-muted-foreground">Opening the note…</p>}>
      <GuidePage params={params} />
    </Suspense>
  )
}
