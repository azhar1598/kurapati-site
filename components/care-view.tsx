"use client"

import { fallbackIcon, serviceIcons } from "@/components/icons"
import { CareScene } from "@/components/illustrations"
import { Reveal } from "@/components/motion"
import { PageIntro } from "@/components/page-intro"
import { services } from "@/lib/content"
import { useLang } from "@/lib/language"

export function CareView() {
  const { lang } = useLang()
  return (
    <div className="pb-20">
      <PageIntro
        kicker={{ en: "Care", te: "సేవలు" }}
        title={{
          en: "Children first. A wider hospital around them.",
          te: "ముందు పిల్లలు. చుట్టూ విశాలమైన ఆసుపత్రి.",
        }}
        lede={{
          en: "Pediatrics and neonatology are why most families come. The same building also looks after adults: medicine, surgery, hormones, the nervous system, and critical care that stays open.",
          te: "కుటుంబాలు ఇక్కడికి పిల్లల వైద్యం, నవజాత శిశు సంరక్షణ కోసమే వస్తాయి. అదే భవనం పెద్దలను కూడా చూస్తుంది. మెడిసిన్, శస్త్రచికిత్స, హార్మోన్లు, నాడీ వ్యవస్థ, రాత్రంతా తెరిచి ఉండే క్రిటికల్ కేర్.",
        }}
        art={<CareScene className="w-full" />}
      />
      <div className="mx-auto max-w-6xl space-y-5 px-5 pt-6">
        {services.map((service, index) => {
          const Icon = serviceIcons[service.id] ?? fallbackIcon
          return (
            <Reveal
              as="article"
              key={service.id}
              id={service.id}
              variant={index % 2 === 0 ? "left" : "right"}
              className="card-glow group relative scroll-mt-32 overflow-hidden rounded-[1.6rem] border border-border bg-card p-6 shadow-sm transition duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 sm:p-8"
            >
              <Icon
                className="pointer-events-none absolute -right-6 -bottom-8 size-44 text-primary/[0.05] transition duration-500 group-hover:-rotate-12 group-hover:text-primary/[0.09]"
                aria-hidden="true"
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:gap-7">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-blush to-[#eadcff] text-primary transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:from-primary group-hover:to-clay group-hover:text-white">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-clay">{String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-1 font-heading text-3xl tracking-tight sm:text-4xl">{service.title[lang]}</h2>
                  <p className="mt-4 max-w-3xl text-lg leading-relaxed">{service.body[lang]}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
