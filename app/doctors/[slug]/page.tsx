import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { DoctorView } from "@/components/doctor-view"
import { doctors, getDoctor } from "@/lib/content"

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doctor = getDoctor(slug)
  if (!doctor) return {}
  return { title: doctor.name.en, description: doctor.focus.en, alternates: { canonical: `/doctors/${slug}` } }
}

async function DoctorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doctor = getDoctor(slug)
  if (!doctor) notFound()
  return <DoctorView doctor={doctor} />
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="px-5 py-24 text-muted-foreground">Opening the doctor…</p>}>
      <DoctorPage params={params} />
    </Suspense>
  )
}
