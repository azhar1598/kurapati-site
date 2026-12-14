"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { DoctorPhoto } from "@/components/doctor-photo"
import { buttonVariants } from "@/components/ui/button"
import { doctors, guides, home, hospital, phones, services, ui } from "@/lib/content"
import { kolkataClock } from "@/lib/hours"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

export function HomeView() {
  const { lang } = useLang()
  const t = (copy: { en: string; te: string }) => copy[lang]
  const [clock, setClock] = useState<ReturnType<typeof kolkataClock> | null>(null)

  useEffect(() => {
    const tick = () => setClock(kolkataClock(new Date()))
    tick()
    const id = window.setInterval(tick, 30000)
    return () => window.clearInterval(id)
  }, [])

  const status = clock == null ? t(home.opdWaiting) : clock.opdOpen ? t(home.opdOpen) : t(home.opdClosed)

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 pt-12 pb-8 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-[0.22em] text-clay uppercase">{t(home.kicker)}</p>
          <h1 className="mt-4 max-w-4xl font-heading text-[clamp(3rem,7.4vw,6.1rem)] leading-[0.92] tracking-tight">
            {t(home.title)}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t(home.lede)}</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed">{t(home.news)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${phones.emergency.tel}`} className={cn(buttonVariants(), "h-12 rounded-full px-5 text-base")}>
              {t(ui.call)}
            </a>
            <Link
              href="/appointment"
              className={cn(buttonVariants({ variant: "outline" }), "h-12 rounded-full bg-card px-5 text-base")}
            >
              {t(ui.book)}
            </Link>
          </div>
        </div>
        <aside className="rounded-[2rem] bg-leaf p-6 text-cream shadow-xl shadow-leaf/15 lg:col-span-5 lg:p-8">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xs tracking-[0.18em] uppercase text-cream/70">{t(home.tonight)}</p>
            <p className="font-heading text-2xl">
              {clock ? clock.label : "—"} <span className="text-sm text-cream/70">{t(home.ist)}</span>
            </p>
          </div>
          <p className="mt-6 font-heading text-4xl leading-[1.05] tracking-tight">{status}</p>
          <a href={`tel:${phones.emergency.tel}`} className="mt-8 block font-heading text-4xl tracking-tight hover:underline">
            {phones.emergency.display}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-cream/75">{t(ui.hours)}</p>
        </aside>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
          {home.stats.map((stat) => (
            <div key={stat.value} className="border-border px-5 py-8 sm:border-l sm:first:border-l-0">
              <p className="font-heading text-4xl tracking-tight">{stat.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{t(stat.label)}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto max-w-6xl px-5 pb-4 text-xs text-muted-foreground">{t(ui.published)}</p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-2xl">
          <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">{t(home.wingsTitle)}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t(home.wingsLede)}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Link
              key={service.id}
              href={`/care#${service.id}`}
              className={cn(
                "group rounded-[1.6rem] border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:border-leaf/40",
                index === 0 && "md:row-span-1 bg-ink text-cream border-ink",
              )}
            >
              <p className={cn("text-xs tracking-[0.16em] uppercase", index === 0 ? "text-blush" : "text-clay")}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-heading text-3xl tracking-tight">{t(service.title)}</h3>
              <p className={cn("mt-3 leading-relaxed", index === 0 ? "text-cream/75" : "text-muted-foreground")}>
                {t(service.summary)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-blush/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.18em] text-clay uppercase">{t(home.founderKicker)}</p>
            <DoctorPhoto doctor={doctors[0]} alt={t(doctors[0].name)} className="mt-4 size-36 sm:size-44" />
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">{t(home.founderTitle)}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">{t(home.founderLede)}</p>
            <Link href="/doctors/pradeep-kumar-kurapati" className="mt-6 inline-flex text-sm font-medium underline decoration-clay underline-offset-4">
              {t(home.founderLink)}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-4xl tracking-tight">{t(home.doctorsTitle)}</h2>
          <Link href="/doctors" className="text-sm underline decoration-clay underline-offset-4">
            {t(home.doctorsLink)}
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <Link key={doctor.slug} href={`/doctors/${doctor.slug}`} className="rounded-[1.5rem] border border-border bg-card p-5 hover:border-leaf/40">
              <DoctorPhoto doctor={doctor} className="size-16" />
              <p className="mt-4 text-xs font-semibold text-primary">{doctor.degrees.join(" · ")}</p>
              <h3 className="mt-1 font-heading text-2xl tracking-tight">{t(doctor.name)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t(doctor.role)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="max-w-xl font-heading text-4xl tracking-tight sm:text-5xl">{t(home.guidesTitle)}</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{t(home.guidesLede)}</p>
          <ol className="mt-8 divide-y divide-border border-y border-border">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/parents/${guide.slug}`} className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-heading text-2xl text-clay sm:col-span-1">{guide.index}</span>
                  <span className="font-heading text-2xl tracking-tight sm:col-span-5">{t(guide.title)}</span>
                  <span className="text-muted-foreground sm:col-span-6">{t(guide.lede)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">{t(home.communityTitle)}</h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/75">{t(home.communityLede)}</p>
            <Link href="/community" className="mt-6 inline-flex text-sm underline decoration-blush underline-offset-4">
              {t(home.communityLink)}
            </Link>
          </div>
          <div>
            <h2 className="font-heading text-4xl tracking-tight">{t(home.visitTitle)}</h2>
            <p className="mt-4 leading-relaxed text-cream/75">{t(home.visitLede)}</p>
            <a href={hospital.maps} className="mt-6 inline-flex text-sm underline decoration-blush underline-offset-4" target="_blank" rel="noreferrer">
              {t(home.directions)}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
