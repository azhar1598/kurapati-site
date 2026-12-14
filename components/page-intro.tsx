"use client"

import type { Copy } from "@/lib/content"
import { useLang } from "@/lib/language"

export function PageIntro({ kicker, title, lede }: { kicker: Copy; title: Copy; lede: Copy }) {
  const { lang } = useLang()
  return (
    <header className="mx-auto max-w-6xl px-5 pt-14 pb-4">
      <p className="text-xs font-medium tracking-[0.2em] text-clay uppercase">{kicker[lang]}</p>
      <h1 className="mt-3 max-w-3xl font-heading text-5xl leading-[1.02] tracking-tight sm:text-6xl">{title[lang]}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lede[lang]}</p>
    </header>
  )
}
