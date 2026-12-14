"use client"

import { PageIntro } from "@/components/page-intro"
import { hospital, ui } from "@/lib/content"
import { useLang } from "@/lib/language"

const blocks = [
  {
    title: { en: "YUVAM", te: "యువం" },
    body: {
      en: "Dr Pradeep presides over YUVAM. Families know it for youth guidance and blood donation.",
      te: "డా. ప్రదీప్ యువం అధ్యక్షులు. యువతకు మార్గదర్శకత్వం, రక్తదానం కోసం కుటుంబాలకు ఇది తెలుసు.",
    },
  },
  {
    title: { en: "SRIKA", te: "శ్రీక" },
    body: {
      en: "SRIKA supports the education of girls from families with little money, including sponsorship through higher study.",
      te: "తక్కువ ఆర్థిక పరిస్థితి ఉన్న అమ్మాయిల చదువుకు శ్రీక తోడ్పడుతుంది. ఉన్నత చదువు వరకు స్పాన్సర్‌షిప్ కూడా.",
    },
  },
  {
    title: { en: "Blood donation", te: "రక్తదానం" },
    body: {
      en: "Through blood donation and YUVAM the hospital counts 10,000+ lives reached, 15+ rural missions, and 20,000 donated units. Thalassemia is part of why this work started: a child lost during Dr Pradeep’s training.",
      te: "రక్తదానం మరియు యువం ద్వారా ఆసుపత్రి లెక్క 10,000+ మంది, 15+ గ్రామీణ కార్యక్రమాలు, 20,000 యూనిట్ల దానం. డా. ప్రదీప్ శిక్షణలో ఒక పిల్లవాడిని థలసీమియాతో కోల్పోవడం ఈ పనికి ఒక కారణం.",
    },
  },
  {
    title: { en: "Camps", te: "శిబిరాలు" },
    body: {
      en: "The hospital runs monthly free check-ups and medical guidance in villages beyond the building. Call the desk for the next date.",
      te: "భవనం బయట గ్రామాల్లో నెలవారీ ఉచిత పరీక్షలు, వైద్య సలహా ఆసుపత్రి నిర్వహిస్తుంది. తర్వాతి తేదీ కోసం డెస్క్‌కు కాల్ చేయండి.",
    },
  },
]

export function CommunityView() {
  const { lang } = useLang()
  return (
    <div className="pb-20">
      <PageIntro
        kicker={{ en: "Community", te: "సమాజం" }}
        title={{ en: "The hospital does not end at the gate.", te: "ఆసుపత్రి గేటు దగ్గర ఆగదు." }}
        lede={{
          en: "Service, sincerity, and sacrifice is how Dr Pradeep has described the work. Families already know YUVAM, girls’ education, and blood donation.",
          te: "సేవ, చిత్తశుద్ధి, త్యాగం అని డా. ప్రదీప్ ఈ పనిని వర్ణించారు. కుటుంబాలకు ఇప్పటికే తెలిసింది యువం, అమ్మాయిల చదువు, రక్తదానం.",
        }}
      />
      <div className="mx-auto mt-8 grid max-w-6xl gap-4 px-5 md:grid-cols-2">
        {blocks.map((block) => (
          <article key={block.title.en} className="rounded-[1.6rem] border border-border bg-card p-6">
            <h2 className="font-heading text-3xl tracking-tight">{block.title[lang]}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{block.body[lang]}</p>
          </article>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-6xl px-5 text-sm text-muted-foreground">
        {ui.published[lang]}{" "}
        <a className="underline decoration-clay underline-offset-4" href={hospital.instagram} target="_blank" rel="noreferrer">
          {hospital.instagramHandle}
        </a>
      </p>
    </div>
  )
}
