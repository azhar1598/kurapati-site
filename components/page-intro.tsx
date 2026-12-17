"use client"

import type { CSSProperties, ReactNode } from "react"
import { RiseText } from "@/components/motion"
import type { Copy } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

const vars = (values: Record<string, string>) => values as CSSProperties

export function PageIntro({
  kicker,
  title,
  lede,
  art,
}: {
  kicker: Copy
  title: Copy
  lede: Copy
  /** An illustration for the right of the heading. Sits under the text on phones. */
  art?: ReactNode
}) {
  const { lang } = useLang()
  return (
    <header className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="aurora anim-drift -top-40 -right-32 size-[30rem]" style={vars({ "--aurora": "rgb(204 104 164 / 0.26)" })} />
        <div
          className="aurora anim-drift -top-24 -left-48 size-[26rem]"
          style={vars({ "--aurora": "rgb(108 48 204 / 0.16)", "--dur": "28s", "--d": "-8s" })}
        />
        <div className="dot-grid absolute inset-0" />
      </div>
      <div className={cn("mx-auto grid max-w-6xl items-center gap-6 px-5 pt-12 pb-6", art && "lg:grid-cols-12 lg:gap-10")}>
        <div className={cn(art && "lg:col-span-7")}>
          <p className="enter inline-flex items-center gap-2.5 rounded-full border border-clay/15 bg-white/75 px-3.5 py-1.5 text-xs font-semibold tracking-[0.2em] text-clay uppercase shadow-sm backdrop-blur">
            <span className="size-1.5 rounded-full bg-clay" aria-hidden="true" />
            {kicker[lang]}
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-5xl leading-[1.04] tracking-tight sm:text-6xl">
            <RiseText text={title[lang]} />
          </h1>
          <p className="enter mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground" style={vars({ "--d": "420ms" })}>
            {lede[lang]}
          </p>
        </div>
        {art ? (
          <div className="enter-zoom mx-auto w-full max-w-[17rem] lg:col-span-5 lg:max-w-[24rem]" style={vars({ "--d": "250ms" })}>
            {art}
          </div>
        ) : null}
      </div>
    </header>
  )
}
