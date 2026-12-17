"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowLeft, Award, CalendarCheck, PhoneCall } from "lucide-react"
import { DoctorPhoto } from "@/components/doctor-photo"
import { Reveal, RiseText } from "@/components/motion"
import { buttonVariants } from "@/components/ui/button"
import { awards, phones, ui, type Doctor } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

const vars = (values: Record<string, string>) => values as CSSProperties

export function DoctorView({ doctor }: { doctor: Doctor }) {
  const { lang } = useLang()
  const founder = doctor.slug === "pradeep-kumar-kurapati"

  return (
    <article className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]" aria-hidden="true">
        <div className="aurora anim-drift -top-40 -left-40 size-[32rem]" style={vars({ "--aurora": "rgb(204 104 164 / 0.26)" })} />
        <div
          className="aurora anim-drift -top-24 -right-40 size-[26rem]"
          style={vars({ "--aurora": "rgb(108 48 204 / 0.16)", "--dur": "28s", "--d": "-8s" })}
        />
        <div className="dot-grid absolute inset-0" />
      </div>
      <div className="mx-auto max-w-6xl px-5 py-12 pb-20">
        <Link
          href="/doctors"
          className="enter group inline-flex items-center gap-1.5 text-sm underline decoration-clay underline-offset-4"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          {lang === "te" ? "వైద్యులందరూ" : "All doctors"}
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="enter-zoom relative mx-auto size-52 sm:size-64 lg:mx-0">
              <div className="anim-morph absolute -inset-3 bg-linear-to-br from-primary/30 via-pink/35 to-sun/40" aria-hidden="true" />
              <span className="halo absolute inset-[5%] rounded-full" aria-hidden="true" />
              <DoctorPhoto
                doctor={doctor}
                alt={doctor.name[lang]}
                sizes="(min-width: 640px) 236px, 192px"
                preload
                className="absolute inset-[7%] size-[86%] shadow-2xl ring-4 ring-white"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            {doctor.degrees.length > 0 ? (
              <p className="enter text-sm font-semibold text-primary">{doctor.degrees.join(" · ")}</p>
            ) : null}
            <h1 className="mt-2 font-heading text-5xl tracking-tight sm:text-6xl">
              <RiseText text={doctor.name[lang]} />
            </h1>
            <p className="enter mt-3 text-xs font-semibold tracking-[0.18em] text-clay uppercase" style={vars({ "--d": "350ms" })}>
              {doctor.role[lang]}
            </p>
            <p className="enter mt-4 text-lg text-muted-foreground" style={vars({ "--d": "430ms" })}>
              {doctor.focus[lang]}
            </p>
            <div className="enter mt-6 flex flex-wrap gap-3" style={vars({ "--d": "520ms" })}>
              <Link
                href="/appointment"
                className={cn(
                  buttonVariants(),
                  "btn-shine h-11 gap-2 rounded-full bg-linear-to-r from-primary to-clay px-5 shadow-md shadow-primary/25 hover:-translate-y-0.5",
                )}
              >
                <CalendarCheck aria-hidden="true" />
                {ui.book[lang]}
              </Link>
              <a
                href={`tel:${phones.desk.tel}`}
                className={cn(buttonVariants({ variant: "outline" }), "h-11 gap-2 rounded-full border-primary/20 bg-card px-5 hover:-translate-y-0.5")}
              >
                <PhoneCall aria-hidden="true" />
                {phones.desk.display}
              </a>
            </div>
            <div className="mt-8 space-y-4 text-lg leading-relaxed">
              {doctor.paragraphs[lang].map((paragraph, index) => (
                <Reveal as="p" key={paragraph.slice(0, 24)} delay={index * 80}>
                  {paragraph}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        {founder ? (
          <section className="mt-14 border-t border-border pt-10">
            <Reveal>
              <h2 className="font-heading text-3xl tracking-tight">{lang === "te" ? "సన్మానాలు" : "Honours"}</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                {lang === "te"
                  ? "పిల్లల వైద్యానికి, దాని చుట్టూ ఉన్న సామాజిక పనికి."
                  : "For the pediatric work, and the community work around it."}
              </p>
            </Reveal>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {awards.map((award, index) => (
                <Reveal
                  as="li"
                  key={award.name}
                  delay={(index % 3) * 90}
                  className="card-glow group flex items-start gap-3.5 rounded-2xl border border-border bg-card px-4 py-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blush to-[#eadcff] text-primary transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Award className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-medium">{award.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{award.note[lang]}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}
