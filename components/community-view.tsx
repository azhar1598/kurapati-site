"use client"

import { PageIntro } from "@/components/page-intro"
import { hospital, ui } from "@/lib/content"
import { useLang } from "@/lib/language"

const blocks = [
  {
    title: { en: "YUVAM", te: "యువం" },
    body: {
      en: "Dr Pradeep presides over YUVAM. A 2022 profile dates the foundation to 2019 and describes youth guidance, blood donation, and help for families during the pandemic. Confirm which of that still belongs on the wall.",
      te: "డా. ప్రదీప్ యువం అధ్యక్షులు. 2022 నాటి ఒక రచన ఫౌండేషన్‌ను 2019కి చెందినదిగా, యువత మార్గదర్శకత్వం, రక్తదానం, మహమ్మారిలో కుటుంబాల సహాయంగా వర్ణిస్తుంది. అందులో ఏది ఇప్పుడూ గోడ మీద ఉండాలో ధృవీకరించండి.",
    },
  },
  {
    title: { en: "SRIKA", te: "శ్రీక" },
    body: {
      en: "SRIKA supports the education of girls from families with little money. The Hans India, in 2026, spells it SRIKA and describes sponsorship through higher study. An earlier profile spelled it SHRIKA. The spelling on the site should match the letterhead.",
      te: "తక్కువ ఆర్థిక పరిస్థితి ఉన్న అమ్మాయిల చదువుకు శ్రీక తోడ్పడుతుంది. 2026లో ది హన్స్ ఇండియా దీన్ని SRIKA అని, ఉన్నత చదువు వరకు స్పాన్సర్‌షిప్ అని రాసింది. ముందు రచన SHRIKA అని ఉంది. సైట్ మీద స్పెల్లింగ్ లెటర్‌హెడ్‌తో సరిపోవాలి.",
    },
  },
  {
    title: { en: "Blood donation", te: "రక్తదానం" },
    body: {
      en: "The hospital already publishes 10,000+ lives reached through blood donation and YUVAM, 15+ rural missions, and 20,000 donated units. Those numbers stay labelled as the hospital’s own figures. Thalassemia care is part of the founder’s story. Whether consultation is still waived for those children is a question for this meeting, not a line we will invent.",
      te: "రక్తదానం మరియు యువం ద్వారా 10,000+ మంది, 15+ గ్రామీణ కార్యక్రమాలు, 20,000 యూనిట్ల దానం అని ఆసుపత్రి ఇప్పటికే ప్రచురిస్తోంది. ఆ సంఖ్యలు ఆసుపత్రి సొంత లెక్కలుగానే ఉంటాయి. థలసీమియా సంరక్షణ వ్యవస్థాపకుడి కథలో భాగం. ఆ పిల్లలకు కన్సల్టేషన్ ఇప్పుడూ ఉచితమేనా అనేది ఈ సమావేశపు ప్రశ్న. మేము కల్పించే వాక్యం కాదు.",
    },
  },
  {
    title: { en: "Camps", te: "శిబిరాలు" },
    body: {
      en: "The hospital site describes monthly free rural check-ups and medical guidance beyond the building. Camp dates belong on this page once someone at the desk owns the calendar.",
      te: "నెలవారీ ఉచిత గ్రామీణ పరీక్షలు, భవనం బయట వైద్య మార్గదర్శకత్వం అని ఆసుపత్రి సైట్ చెబుతుంది. డెస్క్ ఎవరైనా క్యాలెండర్ చూసుకున్నాక శిబిర తేదీలు ఈ పేజీకి వస్తాయి.",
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
          en: "Service, sincerity, and sacrifice is how Dr Pradeep has described the work. The public record is YUVAM, girls’ education, and blood.",
          te: "సేవ, చిత్తశుద్ధి, త్యాగం అని డా. ప్రదీప్ ఈ పనిని వర్ణించారు. బహిరంగ రికార్డు యువం, అమ్మాయిల చదువు, రక్తం.",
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
