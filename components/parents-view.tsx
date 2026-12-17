"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowLeft, ArrowRight, PhoneCall } from "lucide-react"
import { fallbackIcon, guideIcons } from "@/components/icons"
import { NightScene } from "@/components/illustrations"
import { Reveal, RevealLink, RiseText } from "@/components/motion"
import { buttonVariants } from "@/components/ui/button"
import { PageIntro } from "@/components/page-intro"
import { guides, phones, type Guide } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

const vars = (values: Record<string, string>) => values as CSSProperties

export function ParentsView() {
  const { lang } = useLang()
  return (
    <div className="pb-20">
      <PageIntro
        kicker={{ en: "For parents", te: "తల్లిదండ్రులకు" }}
        title={{ en: "Read this before you decide to wait.", te: "ఆగాలని నిర్ణయించే ముందు ఇది చదవండి." }}
        lede={{
          en: "Four notes a parent can use at midnight. They are not a diagnosis. If the child is frightening you, call casualty.",
          te: "అర్ధరాత్రి తల్లిదండ్రులు వాడగల నాలుగు సూచనలు. ఇవి రోగ నిర్ధారణ కాదు. పిల్లవాడు భయపెడుతుంటే క్యాజువాలిటీకి కాల్ చేయండి.",
        }}
        art={<NightScene className="w-full" />}
      />
      <div className="mx-auto mt-6 grid max-w-6xl gap-4 px-5 md:grid-cols-2">
        {guides.map((guide, index) => {
          const Icon = guideIcons[guide.slug] ?? fallbackIcon
          return (
            <RevealLink
              key={guide.slug}
              href={`/parents/${guide.slug}`}
              delay={(index % 2) * 110}
              className="card-glow group relative overflow-hidden rounded-[1.6rem] border border-border bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Icon
                className="pointer-events-none absolute -right-5 -bottom-7 size-36 text-primary/[0.05] transition duration-500 group-hover:-rotate-12 group-hover:text-primary/[0.09]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-blush to-[#eadcff] text-primary transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:from-primary group-hover:to-clay group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-2xl font-bold text-clay">{guide.index}</span>
                </div>
                <h2 className="mt-5 flex items-center gap-2 font-heading text-3xl tracking-tight">
                  {guide.title[lang]}
                  <ArrowRight
                    className="size-5 shrink-0 -translate-x-2 text-clay opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{guide.lede[lang]}</p>
              </div>
            </RevealLink>
          )
        })}
      </div>
    </div>
  )
}

export function GuideView({ guide }: { guide: Guide }) {
  const { lang } = useLang()
  const Icon = guideIcons[guide.slug] ?? fallbackIcon
  return (
    <article className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]" aria-hidden="true">
        <div className="aurora anim-drift -top-40 -right-32 size-[30rem]" style={vars({ "--aurora": "rgb(204 104 164 / 0.24)" })} />
        <div
          className="aurora anim-drift -top-24 -left-48 size-[26rem]"
          style={vars({ "--aurora": "rgb(108 48 204 / 0.15)", "--dur": "28s", "--d": "-8s" })}
        />
        <div className="dot-grid absolute inset-0" />
      </div>
      <div className="mx-auto max-w-3xl px-5 py-12 pb-20">
        <Link
          href="/parents"
          className="enter group inline-flex items-center gap-1.5 text-sm underline decoration-clay underline-offset-4"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          {lang === "te" ? "తల్లిదండ్రుల గైడ్లు" : "All parent notes"}
        </Link>
        <div className="enter mt-7 flex items-center gap-4" style={vars({ "--d": "100ms" })}>
          <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-clay text-white shadow-lg shadow-primary/25">
            <Icon className="size-7" aria-hidden="true" />
          </span>
          <p className="font-heading text-3xl font-bold text-clay">{guide.index}</p>
        </div>
        <h1 className="mt-4 font-heading text-5xl tracking-tight">
          <RiseText text={guide.title[lang]} />
        </h1>
        <p className="enter mt-5 text-lg leading-relaxed text-muted-foreground" style={vars({ "--d": "420ms" })}>
          {guide.lede[lang]}
        </p>
        {guide.slug === "tonight" ? (
          <a
            href={`tel:${phones.emergency.tel}`}
            className={cn(
              buttonVariants(),
              "enter btn-shine mt-6 h-12 gap-2.5 rounded-full bg-linear-to-r from-primary to-clay px-6 text-base shadow-lg shadow-primary/30",
            )}
            style={vars({ "--d": "520ms" })}
          >
            <PhoneCall className="ring-wiggle size-[1.15rem]" aria-hidden="true" />
            {lang === "te" ? `కాల్ ${phones.emergency.display}` : `Call ${phones.emergency.display}`}
          </a>
        ) : null}
        {guide.sections.map((section) => (
          <Reveal as="section" key={section.heading.en} className="mt-10">
            <h2 className="flex items-center gap-3 font-heading text-3xl tracking-tight">
              <span className="h-7 w-1.5 shrink-0 rounded-full bg-linear-to-b from-primary to-pink" aria-hidden="true" />
              {section.heading[lang]}
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.en.slice(0, 32)}>{paragraph[lang]}</p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </article>
  )
}
