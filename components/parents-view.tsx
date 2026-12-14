"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { PageIntro } from "@/components/page-intro"
import { guides, phones, type Guide } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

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
      />
      <div className="mx-auto mt-8 grid max-w-6xl gap-4 px-5 md:grid-cols-2">
        {guides.map((guide) => (
          <Link key={guide.slug} href={`/parents/${guide.slug}`} className="rounded-[1.6rem] border border-border bg-card p-6 hover:border-leaf/40">
            <p className="font-heading text-3xl text-clay">{guide.index}</p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight">{guide.title[lang]}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{guide.lede[lang]}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function GuideView({ guide }: { guide: Guide }) {
  const { lang } = useLang()
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 pb-20">
      <Link href="/parents" className="text-sm underline decoration-clay underline-offset-4">
        {lang === "te" ? "తల్లిదండ్రుల గైడ్లు" : "All parent notes"}
      </Link>
      <p className="mt-6 font-heading text-3xl text-clay">{guide.index}</p>
      <h1 className="mt-3 font-heading text-5xl tracking-tight">{guide.title[lang]}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{guide.lede[lang]}</p>
      {guide.slug === "tonight" ? (
        <a href={`tel:${phones.emergency.tel}`} className={cn(buttonVariants(), "mt-6 h-12 rounded-full px-5 text-base")}>
          {lang === "te" ? `కాల్ ${phones.emergency.display}` : `Call ${phones.emergency.display}`}
        </a>
      ) : null}
      {guide.sections.map((section) => (
        <section key={section.heading.en} className="mt-10">
          <h2 className="font-heading text-3xl tracking-tight">{section.heading[lang]}</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.en.slice(0, 32)}>{paragraph[lang]}</p>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
