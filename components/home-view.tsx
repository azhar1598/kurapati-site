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

  function tonightCard() {
    return (
      <div className="rounded-[2rem] bg-leaf p-6 text-cream shadow-xl shadow-leaf/20">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs tracking-[0.18em] text-cream/70 uppercase">{t(home.tonight)}</p>
          <p className="font-heading text-2xl">
            {clock ? clock.label : "—"} <span className="text-sm text-cream/70">{t(home.ist)}</span>
          </p>
        </div>
        <p className="mt-4 font-heading text-3xl leading-[1.1] tracking-tight">{status}</p>
        <a
          href={`tel:${phones.emergency.tel}`}
          className="mt-5 block rounded-md font-heading text-3xl tracking-tight hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-cream"
        >
          {phones.emergency.display}
        </a>
        <p className="mt-3 text-sm leading-relaxed text-cream/75">{t(ui.hours)}</p>
      </div>
    )
  }

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-8 pb-8 lg:grid-cols-12 lg:gap-10 lg:pt-16">
        <div className="order-1 lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">{t(home.kicker)}</p>
          <h1 className="mt-4 max-w-4xl font-heading text-[clamp(2.7rem,6vw,5.1rem)] leading-[0.95] tracking-tight">
            {t(home.title)}
          </h1>
        </div>
        <aside className="order-2 lg:col-span-5 lg:row-span-2">
          <div className="flex items-end gap-4">
            <Link
              href="/doctors/pradeep-kumar-kurapati"
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-primary"
            >
              <DoctorPhoto
                doctor={doctors[0]}
                alt={t(doctors[0].name)}
                sizes="(min-width: 640px) 208px, 144px"
                preload
                className="size-36 shadow-2xl ring-4 ring-white sm:size-52"
              />
            </Link>
            <div className="flex flex-row gap-2 pb-1 sm:flex-col">
              {doctors.slice(1, 4).map((doctor) => (
                <Link
                  key={doctor.slug}
                  href={`/doctors/${doctor.slug}`}
                  className="rounded-full focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <DoctorPhoto doctor={doctor} alt={t(doctor.name)} sizes="56px" className="size-12 shadow-md ring-2 ring-white sm:size-14" />
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-primary">{doctors[0].degrees.join(" · ")}</p>
          <p className="font-heading text-2xl tracking-tight">{t(doctors[0].name)}</p>
          <div className="mt-5 hidden lg:block">
            {tonightCard()}
          </div>
        </aside>
        <div className="order-3 lg:col-span-7">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{t(home.lede)}</p>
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
          <div className="mt-8 lg:hidden">
            {tonightCard()}
          </div>
        </div>
      </section>

      <section className="bg-leaf text-cream">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
          {home.stats.map((stat) => (
            <div key={stat.value} className="border-white/15 px-6 py-9 sm:border-l sm:first:border-l-0">
              <p className="font-heading text-5xl tracking-tight">{stat.value}</p>
              <p className="mt-2 max-w-[14rem] text-sm leading-snug text-cream/80">{t(stat.label)}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto max-w-6xl px-6 pb-5 text-xs text-cream/60">{t(ui.published)}</p>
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
                "group rounded-[1.6rem] border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                index === 0
                  ? "border-transparent bg-ink text-cream shadow-ink/20 md:col-span-2 md:p-8"
                  : "border-border bg-card hover:border-primary/30",
              )}
            >
              <span
                className={cn(
                  "inline-flex size-10 items-center justify-center rounded-full font-heading text-sm",
                  index === 0 ? "bg-white/15 text-blush" : "bg-blush text-primary",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={cn("mt-5 font-heading tracking-tight", index === 0 ? "text-4xl" : "text-2xl")}>
                {t(service.title)}
              </h3>
              <p className={cn("mt-3 max-w-2xl leading-relaxed", index === 0 ? "text-cream/80" : "text-muted-foreground")}>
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
            <DoctorPhoto
              doctor={doctors[0]}
              alt={t(doctors[0].name)}
              sizes="(min-width: 640px) 192px, 144px"
              className="mt-4 size-36 shadow-xl ring-4 ring-white sm:size-48"
            />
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
            <Link
              key={doctor.slug}
              href={`/doctors/${doctor.slug}`}
              className="rounded-[1.5rem] border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <DoctorPhoto doctor={doctor} className="size-20 ring-2 ring-blush" />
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
                <Link
                  href={`/parents/${guide.slug}`}
                  className="grid gap-2 rounded-xl px-2 py-6 transition hover:bg-blush/50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:grid-cols-12 sm:items-baseline"
                >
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
