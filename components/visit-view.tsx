"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowRight, ArrowUpRight, Mail, MapPin, Navigation, PhoneCall } from "lucide-react"
import { Heartbeat, MapScene } from "@/components/illustrations"
import { Reveal } from "@/components/motion"
import { buttonVariants } from "@/components/ui/button"
import { PageIntro } from "@/components/page-intro"
import { hospital, phones, ui } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

const vars = (values: Record<string, string>) => values as CSSProperties

export function VisitView() {
  const { lang } = useLang()
  return (
    <div className="pb-20">
      <PageIntro
        kicker={{ en: "Visit", te: "రండి" }}
        title={{ en: "Opposite RCM Church. Not the petrol bunk.", te: "ఆర్‌సీఎం చర్చి ఎదురు. పెట్రోల్ బంక్ కాదు." }}
        lede={{
          en: "The campus to visit is the old Abhaya building on Wyra Road, Balaji Nagar, Khammam. Older directories still send people beside Babu Rao petrol bunk.",
          te: "రావల్సిన క్యాంపస్ వైరా రోడ్, బాలాజీ నగర్, ఖమ్మంలోని పాత అభయ భవనం. పాత డైరెక్టరీలు ఇంకా బాబురావు పెట్రోల్ బంక్ పక్కకు పంపుతున్నాయి.",
        }}
        art={
          <MapScene
            className="w-full rounded-[1.8rem] shadow-xl shadow-primary/10"
            church={lang === "te" ? "ఆర్‌సీఎం చర్చి" : "RCM Church"}
            hospital={lang === "te" ? "కురపాటి" : "Kurapati"}
          />
        }
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-5 pt-6 lg:grid-cols-2">
        <Reveal
          as="section"
          variant="left"
          className="relative overflow-hidden rounded-[1.8rem] bg-linear-to-br from-leaf via-[#5a22b0] to-[#7b2f8f] p-7 text-cream shadow-xl shadow-leaf/25"
        >
          <div
            className="aurora anim-drift -top-24 -right-20 size-72"
            style={vars({ "--aurora": "rgb(229 140 196 / 0.4)", "--dur": "16s" })}
            aria-hidden="true"
          />
          <div className="relative">
            <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-cream/75 uppercase">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="anim-pulse-ring absolute inset-0 rounded-full bg-sun" />
                <span className="relative size-2 rounded-full bg-sun" />
              </span>
              {lang === "te" ? "ముందు ఈ నంబర్" : "This number first"}
            </p>
            <a
              href={`tel:${phones.emergency.tel}`}
              className="mt-4 flex items-center gap-3 font-heading text-4xl tracking-tight hover:underline sm:text-5xl"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                <PhoneCall className="size-6" aria-hidden="true" />
              </span>
              {phones.emergency.display}
            </a>
            <Heartbeat className="mt-5 h-8 w-full text-blush" />
            <div className="mt-4 space-y-2 text-sm text-cream/85">
              <a className="block hover:underline" href={`tel:${phones.desk.tel}`}>
                {lang === "te" ? "డెస్క్" : "Desk"} · {phones.desk.display}
              </a>
              <a className="block hover:underline" href={`tel:${phones.landline.tel}`}>
                {lang === "te" ? "ల్యాండ్‌లైన్" : "Landline"} · {phones.landline.display}
              </a>
              <a className="flex items-center gap-2 hover:underline" href={`mailto:${hospital.email}`}>
                <Mail className="size-4" aria-hidden="true" />
                {hospital.email}
              </a>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-cream/85">{ui.hours[lang]}</p>
          </div>
        </Reveal>
        <Reveal
          as="section"
          variant="right"
          className="card-glow rounded-[1.8rem] border border-border bg-card p-7 shadow-sm transition duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
        >
          <h2 className="flex items-center gap-3 font-heading text-3xl tracking-tight">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-linear-to-br from-blush to-[#eadcff] text-primary">
              <MapPin className="size-[1.4rem]" aria-hidden="true" />
            </span>
            {lang === "te" ? "చిరునామా" : "Address"}
          </h2>
          <p className="mt-4 text-lg leading-relaxed">{ui.addressShort[lang]}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            {lang === "te"
              ? "మ్యాప్ లేక పాత లిస్టు మిమ్మల్ని బాబురావు పెట్రోల్ బంక్ పక్కకు పంపితే అది ముందు చిరునామా. చర్చి వరకు వెళ్లండి."
              : "If a map or an old listing sends you beside Babu Rao petrol bunk, that is the previous address. Keep going to the church."}
          </p>
          <a
            href={hospital.maps}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants(),
              "btn-shine mt-6 h-11 gap-2 rounded-full bg-linear-to-r from-primary to-clay px-5 shadow-md shadow-primary/25 hover:-translate-y-0.5",
            )}
          >
            <Navigation aria-hidden="true" />
            {lang === "te" ? "దారి తెరవండి" : "Open directions"}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {lang === "te"
              ? "దారి ఆసుపత్రి పేరుతో వెతుకుతుంది. పిన్ తప్పుగా కనిపిస్తే పెట్రోల్ బంక్ కాదు, చర్చిని గుర్తుగా పెట్టుకోండి."
              : "Directions search for the hospital by name. If the pin looks wrong, use the church as the landmark, not the petrol bunk."}
          </p>
        </Reveal>
      </div>
      <ol className="mx-auto mt-8 grid max-w-6xl gap-4 px-5 md:grid-cols-3">
        {[
          {
            en: "Call, or ask for a visit. If the child cannot wait, do not wait for a callback.",
            te: "కాల్ చేయండి, లేదా సందర్శన అడగండి. పిల్లవాడు ఆగలేకపోతే కాల్‌బ్యాక్ కోసం ఆగకండి.",
          },
          {
            en: "OPD is Monday to Saturday, 10:00 am to 7:30 pm.",
            te: "ఓపీడీ సోమవారం నుండి శనివారం, ఉదయం 10:00 నుండి సాయంత్రం 7:30.",
          },
          {
            en: "Bring the vaccine card if you have one, and know the child’s age.",
            te: "టీకా కార్డు ఉంటే తీసుకురండి. పిల్లవాడి వయసు తెలుసుకోండి.",
          },
        ].map((step, index) => (
          <Reveal
            as="li"
            key={step.en}
            delay={index * 110}
            className="card-glow group rounded-[1.4rem] border border-border bg-card p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
          >
            <p className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-blush to-[#eadcff] font-heading text-xl font-bold text-primary transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
              0{index + 1}
            </p>
            <p className="mt-4 leading-relaxed">{step[lang]}</p>
          </Reveal>
        ))}
      </ol>
      <div className="mx-auto mt-8 max-w-6xl px-5">
        <Link
          href="/appointment"
          className="group inline-flex items-center gap-1.5 text-sm font-medium underline decoration-clay underline-offset-4"
        >
          {lang === "te" ? "ఓపీడీ సందర్శన అడగండి" : "Ask for an OPD visit"}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
