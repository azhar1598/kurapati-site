"use client"

import Link from "next/link"
import { DoctorPhoto } from "@/components/doctor-photo"
import { awards, type Doctor } from "@/lib/content"
import { useLang } from "@/lib/language"

export function DoctorView({ doctor }: { doctor: Doctor }) {
  const { lang } = useLang()
  const founder = doctor.slug === "pradeep-kumar-kurapati"

  return (
    <article className="mx-auto max-w-6xl px-5 py-14 pb-20">
      <Link href="/doctors" className="text-sm underline decoration-clay underline-offset-4">
        {lang === "te" ? "వైద్యులందరూ" : "All doctors"}
      </Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <DoctorPhoto doctor={doctor} alt={doctor.name[lang]} sizes="(min-width: 640px) 192px, 160px" preload className="size-40 sm:size-48" />
        </div>
        <div className="lg:col-span-8">
          {doctor.degrees.length > 0 ? <p className="text-sm font-semibold text-primary">{doctor.degrees.join(" · ")}</p> : null}
          <h1 className="mt-2 font-heading text-5xl tracking-tight sm:text-6xl">{doctor.name[lang]}</h1>
          <p className="mt-3 text-xs tracking-[0.18em] text-clay uppercase">{doctor.role[lang]}</p>
          <p className="mt-4 text-lg text-muted-foreground">{doctor.focus[lang]}</p>
          <div className="mt-8 space-y-4 text-lg leading-relaxed">
            {doctor.paragraphs[lang].map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
      {founder ? (
        <section className="mt-14 border-t border-border pt-10">
          <h2 className="font-heading text-3xl tracking-tight">{lang === "te" ? "సన్మానాలు" : "Honours"}</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            {lang === "te"
              ? "పిల్లల వైద్యానికి, దాని చుట్టూ ఉన్న సామాజిక పనికి."
              : "For the pediatric work, and the community work around it."}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {awards.map((award) => (
              <li key={award.name} className="rounded-2xl border border-border bg-card px-4 py-4">
                <p className="font-medium">{award.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{award.note[lang]}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  )
}
