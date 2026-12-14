"use client"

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
      />
      <div className="mx-auto max-w-6xl space-y-6 px-5 pt-8">
        {services.map((service) => (
          <article key={service.id} id={service.id} className="scroll-mt-28 rounded-[1.6rem] border border-border bg-card p-6 sm:p-8">
            <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">{service.title[lang]}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed">{service.body[lang]}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
