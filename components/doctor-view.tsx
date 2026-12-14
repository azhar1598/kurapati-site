"use client"

import Link from "next/link"
import { awards, type Doctor } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

const tones = { leaf: "bg-leaf", clay: "bg-clay", ink: "bg-ink" } as const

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
          <span className={cn("grid size-28 place-items-center rounded-full font-heading text-4xl text-cream", tones[doctor.tone])}>
            {doctor.initials}
          </span>
          <p className="mt-4 text-xs text-muted-foreground">
            {lang === "te" ? "ఫోటో ఆసుపత్రిలో తీసిన తర్వాత వస్తుంది." : "A photograph comes after a morning at the hospital."}
          </p>
        </div>
        <div className="lg:col-span-8">
          <p className="text-xs tracking-[0.18em] text-clay uppercase">{doctor.role[lang]}</p>
          <h1 className="mt-3 font-heading text-5xl tracking-tight sm:text-6xl">{doctor.name[lang]}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{doctor.focus[lang]}</p>
          {doctor.degrees.length > 0 ? (
            <p className="mt-4 text-sm">{doctor.degrees.join(" · ")}</p>
          ) : (
            <p className="mt-4 rounded-2xl bg-blush px-4 py-3 text-sm">
              {lang === "te"
                ? "డిగ్రీ ఇంకా ముద్రించలేదు. ప్రారంభానికి ముందు వైద్యుడి పత్రాల నుంచి చేర్చుతాం."
                : "A degree is not printed yet. It will be added from the doctor’s certificates before launch."}
            </p>
          )}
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
              ? "ది హన్స్ ఇండియా 2026లో పేర్కొన్నవి, మరియు 2022 ఐకాన్ ఆఫ్ ఇండియా."
              : "Named by The Hans India in 2026, plus the 2022 Icon of India."}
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
