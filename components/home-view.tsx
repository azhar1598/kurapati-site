"use client"

import Link from "next/link"
import { useEffect, useState, type CSSProperties } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Clock,
  HeartPulse,
  Hospital,
  MapPin,
  PhoneCall,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react"
import { DoctorPhoto } from "@/components/doctor-photo"
import { fallbackIcon, guideIcons, serviceIcons } from "@/components/icons"
import { CommunityScene, Doodles, Heartbeat, KidsScene, MapScene, NightScene, Wave } from "@/components/illustrations"
import { CountUp, Reveal, RevealLink, RiseText } from "@/components/motion"
import { buttonVariants } from "@/components/ui/button"
import { awards, doctors, guides, home, hospital, phones, services, ui } from "@/lib/content"
import { kolkataClock } from "@/lib/hours"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

const vars = (values: Record<string, string>) => values as CSSProperties
const orbit = (dur: string) =>
  ({ transformBox: "view-box", transformOrigin: "200px 200px", "--dur": dur }) as CSSProperties

const statIcons = [Hospital, Stethoscope, Users, Clock]

const focusRing =
  "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"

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
  const founder = doctors[0]

  function tonightCard() {
    return (
      <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-leaf via-[#5a22b0] to-[#7b2f8f] p-6 text-cream shadow-2xl shadow-leaf/30">
        <div
          className="aurora anim-drift -top-20 -right-16 size-64"
          style={vars({ "--aurora": "rgb(229 140 196 / 0.4)", "--dur": "16s" })}
          aria-hidden="true"
        />
        <div className="relative">
          <div className="flex items-baseline justify-between gap-3">
            <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-cream/75 uppercase">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="anim-pulse-ring absolute inset-0 rounded-full bg-sun" />
                <span className="relative size-2 rounded-full bg-sun" />
              </span>
              {t(home.tonight)}
            </p>
            <p className="font-heading text-2xl">
              {clock ? clock.label : "—"} <span className="text-sm text-cream/75">{t(home.ist)}</span>
            </p>
          </div>
          <p className="mt-4 font-heading text-3xl leading-[1.1] tracking-tight">{status}</p>
          <Heartbeat className="mt-4 h-8 w-full text-blush" />
          <a
            href={`tel:${phones.emergency.tel}`}
            className="mt-3 inline-flex items-center gap-3 rounded-md font-heading text-3xl tracking-tight hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-cream"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <PhoneCall className="size-5" aria-hidden="true" />
            </span>
            {phones.emergency.display}
          </a>
          <p className="mt-3 text-sm leading-relaxed text-cream/80">{t(ui.hours)}</p>
        </div>
      </div>
    )
  }

  function heroStage() {
    const around = [
      { doctor: doctors[1], position: "top-[5%] right-[6%]", dur: "6s", delay: "0s" },
      { doctor: doctors[2], position: "top-[41%] right-0", dur: "7s", delay: "-2s" },
      { doctor: doctors[3], position: "bottom-[4%] left-[8%]", dur: "6.5s", delay: "-4s" },
    ]
    return (
      <div className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[26rem]">
        <div
          className="aurora anim-glow inset-[6%]"
          style={vars({ "--aurora": "rgb(204 104 164 / 0.38)", "--dur": "6s" })}
          aria-hidden="true"
        />
        <svg viewBox="0 0 400 400" className="enter-fade absolute inset-0 size-full" aria-hidden="true">
          <g className="anim-spin" style={orbit("90s")}>
            <circle cx="200" cy="200" r="190" fill="none" stroke="#6c30cc" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="2 12" strokeLinecap="round" />
            <circle cx="200" cy="10" r="6" fill="#cc68a4" />
            <circle cx="390" cy="200" r="4" fill="#6c30cc" />
            <circle cx="66" cy="334" r="5" fill="#ffc56b" />
          </g>
          <g className="anim-spin-reverse" style={orbit("70s")}>
            <circle cx="200" cy="200" r="150" fill="none" stroke="#cc68a4" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="18 10" />
            <circle cx="50" cy="200" r="5" fill="#6c30cc" />
            <circle cx="306" cy="306" r="4" fill="#cc68a4" />
          </g>
        </svg>

        <div className="enter-zoom absolute inset-[24%]">
          <span className="halo absolute -inset-1.5 rounded-full" aria-hidden="true" />
          <Link href={`/doctors/${founder.slug}`} className={cn("relative block size-full rounded-full", focusRing)}>
            <DoctorPhoto
              doctor={founder}
              alt={t(founder.name)}
              sizes="(min-width: 640px) 216px, 166px"
              preload
              className="size-full shadow-2xl ring-4 ring-white"
            />
          </Link>
        </div>

        {around.map(({ doctor, position, dur, delay }, index) => (
          <div
            key={doctor.slug}
            className={cn("enter-zoom absolute size-[17%]", position)}
            style={vars({ "--d": `${500 + index * 140}ms` })}
          >
            <Link
              href={`/doctors/${doctor.slug}`}
              className={cn("anim-float block size-full rounded-full", focusRing)}
              style={vars({ "--dur": dur, "--d": delay })}
            >
              <DoctorPhoto doctor={doctor} alt={t(doctor.name)} sizes="72px" className="size-full shadow-lg ring-[3px] ring-white" />
            </Link>
          </div>
        ))}

        <div className="enter-zoom absolute top-[42%] left-0 size-[15%]" style={vars({ "--d": "900ms" })} aria-hidden="true">
          <span
            className="anim-float flex size-full items-center justify-center rounded-2xl bg-white text-primary shadow-lg shadow-primary/15"
            style={vars({ "--dur": "7.5s", "--d": "-3s" })}
          >
            <Stethoscope className="size-1/2" />
          </span>
        </div>

        <div className="enter absolute top-[1%] left-0" style={vars({ "--d": "700ms" })}>
          <div
            className="anim-float flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 py-2 pr-3.5 pl-2 shadow-lg shadow-primary/10 backdrop-blur"
            style={vars({ "--dur": "7s", "--float": "-7px" })}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-clay text-white">
              <HeartPulse className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-heading text-lg leading-none font-extrabold">{home.stats[3].value}</span>
              <span className="mt-1 block max-w-[8.5rem] text-[11px] leading-tight text-muted-foreground">
                {t(home.stats[3].label)}
              </span>
            </span>
          </div>
        </div>

        <div className="enter absolute right-0 bottom-[1%]" style={vars({ "--d": "850ms" })}>
          <div
            className="anim-float flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 py-2 pr-3.5 pl-2 shadow-lg shadow-primary/10 backdrop-blur"
            style={vars({ "--dur": "8s", "--d": "-2.5s", "--float": "-7px" })}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-clay to-primary text-white">
              <Users className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-heading text-lg leading-none font-extrabold">{home.stats[2].value}</span>
              <span className="mt-1 block max-w-[8.5rem] text-[11px] leading-tight text-muted-foreground">
                {t(home.stats[2].label)}
              </span>
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="aurora anim-drift -top-44 -right-36 size-[36rem]" style={vars({ "--aurora": "rgb(204 104 164 / 0.3)" })} />
          <div
            className="aurora anim-drift top-28 -left-52 size-[32rem]"
            style={vars({ "--aurora": "rgb(108 48 204 / 0.2)", "--dur": "28s", "--d": "-9s" })}
          />
          <div
            className="aurora anim-drift -bottom-56 left-1/3 size-[28rem]"
            style={vars({ "--aurora": "rgb(255 197 107 / 0.22)", "--dur": "34s", "--d": "-4s" })}
          />
          <div className="dot-grid absolute inset-0" />
          <Doodles className="absolute inset-0 hidden size-full lg:block" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-8 pb-12 lg:grid-cols-12 lg:gap-10 lg:pt-14 lg:pb-16">
          <div className="order-1 lg:col-span-7 lg:self-end">
            <p className="enter inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-white/75 px-3.5 py-1.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase shadow-sm backdrop-blur">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="anim-pulse-ring absolute inset-0 rounded-full bg-pink" />
                <span className="relative size-2 rounded-full bg-clay" />
              </span>
              {t(home.kicker)}
            </p>
            <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.7rem,6vw,5.1rem)] leading-[0.98] tracking-tight">
              <RiseText text={t(home.title)} accent={t(home.titleAccent)} />
            </h1>
          </div>
          <aside className="order-2 lg:col-span-5 lg:row-span-2">
            {heroStage()}
            <div className="enter mt-4 text-center" style={vars({ "--d": "900ms" })}>
              <p className="font-heading text-2xl tracking-tight">{t(founder.name)}</p>
              <p className="text-sm font-semibold text-primary">{founder.degrees.join(" · ")}</p>
            </div>
            <div className="enter mt-6 hidden lg:block" style={vars({ "--d": "1000ms" })}>
              {tonightCard()}
            </div>
          </aside>
          <div className="order-3 lg:col-span-7 lg:self-start">
            <p className="enter max-w-xl text-lg leading-relaxed text-muted-foreground" style={vars({ "--d": "450ms" })}>
              {t(home.lede)}
            </p>
            <p
              className="enter mt-5 flex max-w-xl items-start gap-3 rounded-2xl border border-primary/10 bg-white/70 px-4 py-3 text-sm leading-relaxed backdrop-blur"
              style={vars({ "--d": "560ms" })}
            >
              <Sparkles className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden="true" />
              <span>{t(home.news)}</span>
            </p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={vars({ "--d": "680ms" })}>
              <a
                href={`tel:${phones.emergency.tel}`}
                className={cn(
                  buttonVariants(),
                  "btn-shine h-12 gap-2.5 rounded-full bg-linear-to-r from-primary to-clay px-6 text-base shadow-lg shadow-primary/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40",
                )}
              >
                <PhoneCall className="ring-wiggle size-[1.15rem]" aria-hidden="true" />
                {t(ui.call)}
              </a>
              <Link
                href="/appointment"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 gap-2 rounded-full border-primary/20 bg-card px-6 text-base hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-md",
                )}
              >
                {t(ui.book)}
                <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
            <div className="enter mt-8 lg:hidden" style={vars({ "--d": "800ms" })}>
              {tonightCard()}
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap overflow-hidden border-y border-border/70 bg-white/55 py-3.5" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {services.map((service) => {
                const Icon = serviceIcons[service.id] ?? fallbackIcon
                return (
                  <li key={service.id} className="flex items-center gap-3 px-6 font-heading text-lg font-bold whitespace-nowrap text-ink/75">
                    <Icon className="size-5 text-pink" />
                    {t(service.title)}
                  </li>
                )
              })}
            </ul>
          ))}
        </div>
      </div>

      <Wave className="mt-10 -mb-px text-leaf" />
      <section className="relative overflow-hidden bg-leaf text-cream">
        <div
          className="aurora anim-drift inset-0 m-auto h-48 w-[44rem] max-w-full"
          style={vars({ "--aurora": "rgb(204 104 164 / 0.34)", "--dur": "18s" })}
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {home.stats.map((stat, index) => {
            const Icon = statIcons[index] ?? Clock
            return (
              <Reveal key={stat.value} delay={index * 110} className="border-white/15 px-5 py-6 sm:px-6 sm:py-8 lg:border-l lg:first:border-l-0">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-white/12 text-blush">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-4 font-heading text-[2rem] tracking-tight sm:text-5xl">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-2 max-w-[14rem] text-sm leading-snug text-cream/85">{t(stat.label)}</p>
              </Reveal>
            )
          })}
        </div>
        <p className="relative mx-auto max-w-6xl px-6 pb-3 text-xs text-cream/70">{t(ui.published)}</p>
      </section>
      <Wave flip className="-mt-px text-leaf" />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">{t(home.wingsTitle)}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t(home.wingsLede)}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.id] ?? fallbackIcon
            const lead = index === 0
            return (
              <RevealLink
                key={service.id}
                href={`/care#${service.id}`}
                delay={lead ? 0 : ((index - 1) % 2) * 110}
                style={lead ? vars({ "--glow": "rgb(255 255 255 / 0.12)" }) : undefined}
                className={cn(
                  "card-glow group overflow-hidden rounded-[1.6rem] border p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl",
                  focusRing,
                  lead
                    ? "border-transparent bg-linear-to-br from-ink via-[#35165c] to-[#4a1a96] text-cream shadow-ink/20 md:col-span-2 md:p-8"
                    : "border-border bg-card hover:border-primary/30 hover:shadow-primary/10",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 group-hover:-rotate-6",
                      lead
                        ? "bg-white/15 text-blush"
                        : "bg-linear-to-br from-blush to-[#eadcff] text-primary group-hover:from-primary group-hover:to-clay group-hover:text-white",
                    )}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className={cn("font-heading text-sm font-bold", lead ? "text-blush/80" : "text-clay")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className={cn("mt-5 flex items-center gap-2 font-heading tracking-tight", lead ? "text-4xl" : "text-2xl")}>
                  {t(service.title)}
                  <ArrowRight
                    className={cn(
                      "size-5 shrink-0 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100",
                      lead ? "text-blush" : "text-clay",
                    )}
                    aria-hidden="true"
                  />
                </h3>
                <p
                  className={cn(
                    "mt-3 leading-relaxed",
                    lead ? "max-w-md text-cream/85 md:max-w-sm lg:max-w-xl" : "max-w-2xl text-muted-foreground",
                  )}
                >
                  {t(service.summary)}
                </p>
                {lead ? (
                  <KidsScene className="pointer-events-none relative mx-auto mt-4 -mb-6 block w-64 md:absolute md:right-4 md:bottom-0 md:m-0 md:w-[19rem] lg:right-10 lg:w-[23rem]" />
                ) : null}
              </RevealLink>
            )
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-blush/60">
        <Doodles className="pointer-events-none absolute inset-0 hidden size-full opacity-70 md:block" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-5">
            <div className="relative mx-auto size-64 sm:size-80">
              <div className="anim-morph absolute inset-0 bg-linear-to-br from-primary/30 via-pink/35 to-sun/40" aria-hidden="true" />
              <svg viewBox="0 0 400 400" className="absolute -inset-4 size-[calc(100%+2rem)]" aria-hidden="true">
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="#6c30cc"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="3 11"
                  strokeLinecap="round"
                  className="anim-spin"
                  style={orbit("80s")}
                />
              </svg>
              <DoctorPhoto
                doctor={founder}
                alt={t(founder.name)}
                sizes="(min-width: 640px) 256px, 204px"
                className="absolute inset-[10%] size-[80%] shadow-2xl ring-4 ring-white"
              />
              <div
                className="anim-float absolute -right-2 bottom-2 flex max-w-[13.5rem] items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 py-2 pr-3.5 pl-2 shadow-lg shadow-primary/10 sm:-right-8"
                style={vars({ "--dur": "7s", "--float": "-7px" })}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-clay text-white">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs leading-tight font-semibold">{awards[0].name}</span>
                  <span className="mt-0.5 block text-[11px] leading-tight text-muted-foreground">{t(awards[0].note)}</span>
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal variant="right" className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-clay uppercase">{t(home.founderKicker)}</p>
            <h2 className="mt-3 font-heading text-4xl tracking-tight sm:text-5xl">{t(home.founderTitle)}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">{t(home.founderLede)}</p>
            <Link
              href={`/doctors/${founder.slug}`}
              className={cn(
                "group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
                focusRing,
              )}
            >
              {t(home.founderLink)}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-4xl tracking-tight">{t(home.doctorsTitle)}</h2>
          <Link
            href="/doctors"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium underline decoration-clay underline-offset-4"
          >
            {t(home.doctorsLink)}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, index) => (
            <RevealLink
              key={doctor.slug}
              href={`/doctors/${doctor.slug}`}
              delay={(index % 3) * 100}
              className={cn(
                "card-glow group rounded-[1.5rem] border border-border bg-card p-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10",
                focusRing,
              )}
            >
              <div className="flex items-start justify-between">
                <span className="rounded-full bg-linear-to-br from-blush to-[#eadcff] p-[3px] transition duration-300 group-hover:from-primary group-hover:to-pink">
                  <DoctorPhoto doctor={doctor} className="size-20 ring-2 ring-white" />
                </span>
                <span className="flex size-9 items-center justify-center rounded-full bg-blush text-primary transition duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 text-xs font-semibold text-primary">{doctor.degrees.join(" · ")}</p>
              <h3 className="mt-1 font-heading text-2xl tracking-tight">{t(doctor.name)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t(doctor.role)}</p>
            </RevealLink>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-white/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="max-w-xl font-heading text-4xl tracking-tight sm:text-5xl">{t(home.guidesTitle)}</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">{t(home.guidesLede)}</p>
            <NightScene className="mx-auto mt-6 w-full max-w-[21rem] lg:mx-0" />
          </Reveal>
          <ol className="grid content-start gap-3 lg:col-span-7">
            {guides.map((guide, index) => {
              const Icon = guideIcons[guide.slug] ?? fallbackIcon
              return (
                <Reveal as="li" key={guide.slug} delay={index * 90}>
                  <Link
                    href={`/parents/${guide.slug}`}
                    className={cn(
                      "card-glow group flex items-start gap-4 rounded-[1.4rem] border border-border bg-card p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10",
                      focusRing,
                    )}
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-blush to-[#eadcff] text-primary transition duration-300 group-hover:scale-110 group-hover:from-primary group-hover:to-clay group-hover:text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-3">
                        <span className="font-heading text-sm font-bold text-clay">{guide.index}</span>
                        <span className="font-heading text-2xl tracking-tight">{t(guide.title)}</span>
                      </span>
                      <span className="mt-1.5 block leading-relaxed text-muted-foreground">{t(guide.lede)}</span>
                    </span>
                    <ArrowRight
                      className="mt-2 size-5 shrink-0 text-clay transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </section>

      <Wave className="-mb-px text-ink" />
      <section className="relative overflow-hidden bg-ink text-cream">
        <Doodles tone="dark" className="pointer-events-none absolute inset-0 hidden size-full md:block" />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-5 pt-10 pb-16 lg:grid-cols-2">
          <Reveal className="flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 sm:p-8">
            <CommunityScene className="mx-auto w-full max-w-[17rem]" />
            <h2 className="mt-6 font-heading text-4xl tracking-tight">{t(home.communityTitle)}</h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/80">{t(home.communityLede)}</p>
            <Link
              href="/community"
              className="group mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-medium underline decoration-blush underline-offset-4"
            >
              {t(home.communityLink)}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={120} className="flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 sm:p-8">
            <MapScene
              className="mx-auto w-full max-w-[23rem] rounded-[1.6rem]"
              church={lang === "te" ? "ఆర్‌సీఎం చర్చి" : "RCM Church"}
              hospital={lang === "te" ? "కురపాటి" : "Kurapati"}
            />
            <h2 className="mt-6 font-heading text-4xl tracking-tight">{t(home.visitTitle)}</h2>
            <p className="mt-4 leading-relaxed text-cream/80">{t(home.visitLede)}</p>
            <a
              href={hospital.maps}
              className="group mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-medium underline decoration-blush underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin className="size-4" aria-hidden="true" />
              {t(home.directions)}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
