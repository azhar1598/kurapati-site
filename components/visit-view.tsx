"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { PageIntro } from "@/components/page-intro"
import { hospital, phones, ui } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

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
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-5 pt-8 lg:grid-cols-2">
        <section className="rounded-[1.8rem] bg-leaf p-7 text-cream">
          <p className="text-xs tracking-[0.18em] uppercase text-cream/70">{lang === "te" ? "ముందు ఈ నంబర్" : "This number first"}</p>
          <a href={`tel:${phones.emergency.tel}`} className="mt-4 block font-heading text-4xl tracking-tight sm:text-5xl">
            {phones.emergency.display}
          </a>
          <div className="mt-6 space-y-2 text-sm text-cream/80">
            <a className="block hover:underline" href={`tel:${phones.desk.tel}`}>
              {lang === "te" ? "డెస్క్" : "Desk"} · {phones.desk.display}
            </a>
            <a className="block hover:underline" href={`tel:${phones.landline.tel}`}>
              {lang === "te" ? "ల్యాండ్‌లైన్" : "Landline"} · {phones.landline.display}
            </a>
            <a className="block hover:underline" href={`mailto:${hospital.email}`}>
              {hospital.email}
            </a>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-cream/80">{ui.hours[lang]}</p>
        </section>
        <section className="rounded-[1.8rem] border border-border bg-card p-7">
          <h2 className="font-heading text-3xl tracking-tight">{lang === "te" ? "చిరునామా" : "Address"}</h2>
          <p className="mt-4 text-lg leading-relaxed">{ui.addressShort[lang]}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            {lang === "te"
              ? "పిన్ కోడ్ బహిరంగ లిస్టుల్లో 507001. మరో లిస్టు 507111 అంటుంది. గేటు మీద ఉన్నది వాడతాం."
              : "Public listings use PIN 507001. Another says 507111. We will print the one on the gate."}
          </p>
          <a
            href={hospital.maps}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants(), "mt-6 h-11 rounded-full px-5")}
          >
            {lang === "te" ? "దారి తెరవండి" : "Open directions"}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {lang === "te"
              ? "మ్యాప్ పిన్ పెట్టలేదు. పాత అక్షాంశాలు ఇంకా ముందు చిరునామాను చూపించవచ్చు. కొత్త గేటు దగ్గర నిలబడి పిన్ వేసిన తర్వాతే మ్యాప్ వస్తుంది."
              : "There is no map pin on this concept. Older coordinates may still point at the previous address. The map arrives after someone stands at the new gate and drops a pin."}
          </p>
        </section>
      </div>
      <ol className="mx-auto mt-8 grid max-w-6xl gap-4 px-5 md:grid-cols-3">
        {[
          {
            en: "Call, or ask for a visit. If the child cannot wait, do not wait for a callback.",
            te: "కాల్ చేయండి, లేదా సందర్శన అడగండి. పిల్లవాడు ఆగలేకపోతే కాల్‌బ్యాక్ కోసం ఆగకండి.",
          },
          {
            en: "OPD is Monday to Saturday, 10:00 am to 7:30 pm, as the hospital site prints it.",
            te: "ఓపీడీ సోమవారం నుండి శనివారం, ఉదయం 10:00 నుండి సాయంత్రం 7:30, ఆసుపత్రి సైట్ ముద్రించినట్లు.",
          },
          {
            en: "Bring the vaccine card if you have one, and know the child’s age.",
            te: "టీకా కార్డు ఉంటే తీసుకురండి. పిల్లవాడి వయసు తెలుసుకోండి.",
          },
        ].map((step, index) => (
          <li key={step.en} className="rounded-[1.4rem] border border-border bg-card p-5">
            <p className="font-heading text-3xl text-clay">0{index + 1}</p>
            <p className="mt-3 leading-relaxed">{step[lang]}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-8 max-w-6xl px-5">
        <Link href="/appointment" className="text-sm font-medium underline decoration-clay underline-offset-4">
          {lang === "te" ? "ఓపీడీ సందర్శన అడగండి" : "Ask for an OPD visit"}
        </Link>
      </div>
    </div>
  )
}
