"use client"

import Image from "next/image"
import { ArrowUpRight, Droplet, GraduationCap, HandHeart, Tent } from "lucide-react"
import { CommunityScene } from "@/components/illustrations"
import { CountUp, Reveal } from "@/components/motion"
import { PageIntro } from "@/components/page-intro"
import { hospital, ui } from "@/lib/content"
import { useLang } from "@/lib/language"

const blocks = [
  {
    icon: HandHeart,
    title: { en: "YUVAM", te: "యువం" },
    body: {
      en: "Dr Pradeep presides over YUVAM. Families know it for youth guidance and blood donation.",
      te: "డా. ప్రదీప్ యువం అధ్యక్షులు. యువతకు మార్గదర్శకత్వం, రక్తదానం కోసం కుటుంబాలకు ఇది తెలుసు.",
    },
  },
  {
    icon: GraduationCap,
    title: { en: "SRIKA", te: "శ్రీక" },
    body: {
      en: "SRIKA supports the education of girls from families with little money, including sponsorship through higher study.",
      te: "తక్కువ ఆర్థిక పరిస్థితి ఉన్న అమ్మాయిల చదువుకు శ్రీక తోడ్పడుతుంది. ఉన్నత చదువు వరకు స్పాన్సర్‌షిప్ కూడా.",
    },
  },
  {
    icon: Droplet,
    title: { en: "Blood donation", te: "రక్తదానం" },
    body: {
      en: "Through blood donation and YUVAM the hospital counts 10,000+ lives reached, 15+ rural missions, and 20,000 donated units. Thalassemia is part of why this work started: a child lost during Dr Pradeep’s training.",
      te: "రక్తదానం మరియు యువం ద్వారా ఆసుపత్రి లెక్క 10,000+ మంది, 15+ గ్రామీణ కార్యక్రమాలు, 20,000 యూనిట్ల దానం. డా. ప్రదీప్ శిక్షణలో ఒక పిల్లవాడిని థలసీమియాతో కోల్పోవడం ఈ పనికి ఒక కారణం.",
    },
  },
  {
    icon: Tent,
    title: { en: "Camps", te: "శిబిరాలు" },
    body: {
      en: "The hospital runs monthly free check-ups and medical guidance in villages beyond the building. Call the desk for the next date.",
      te: "భవనం బయట గ్రామాల్లో నెలవారీ ఉచిత పరీక్షలు, వైద్య సలహా ఆసుపత్రి నిర్వహిస్తుంది. తర్వాతి తేదీ కోసం డెస్క్‌కు కాల్ చేయండి.",
    },
  },
]

const captions = {
  thalassemiaAlt: {
    en: "World Thalassemia Day gathering in Khammam hosted with TSCS and IAP Khammam PATS, with Dr Pradeep Kumar Kurapati and families; children’s faces are blurred for privacy.",
    te: "టీఎస్‌సీఎస్, ఐఏపీ ఖమ్మం పాట్స్‌తో కలిసి ఖమ్మంలో జరిగిన ప్రపంచ థలసీమియా దినోత్సవ కార్యక్రమం; గోప్యత కోసం పిల్లల ముఖాలు మసకబార్చాము.",
  },
  thalassemiaCaption: {
    en: "World Thalassemia Day in Khammam with TSCS and IAP Khammam PATS. Children’s faces are blurred for privacy.",
    te: "టీఎస్‌సీఎస్, ఐఏపీ ఖమ్మం పాట్స్‌తో ఖమ్మంలో ప్రపంచ థలసీమియా దినోత్సవం. గోప్యత కోసం పిల్లల ముఖాలు మసకబార్చాము.",
  },
  deskAlt: {
    en: "Dr Pradeep Kumar Kurapati at his desk in Khammam.",
    te: "ఖమ్మం ఆసుపత్రిలో తన డెస్క్ వద్ద డా. ప్రదీప్ కుమార్ కురపాటి.",
  },
  deskCaption: {
    en: "Dr Pradeep Kumar Kurapati, who leads the hospital’s YUVAM, SRIKA, and blood-donation work in Khammam.",
    te: "ఖమ్మంలో యువం, శ్రీక, రక్తదాన కార్యక్రమాలను నడిపిస్తున్న డా. ప్రదీప్ కుమార్ కురపాటి.",
  },
  yuvamAlt: {
    en: "YUVAM International Youth Day poster featuring Dr Pradeep Kurapati and the pillars Educate, Empower, Inspire, and Unite.",
    te: "డా. ప్రదీప్ కురపాటితో యువం అంతర్జాతీయ యువజన దినోత్సవ పోస్టర్.",
  },
  yuvamCaption: {
    en: "YUVAM International Youth Day — youth guidance, education support, and blood drives across Khammam.",
    te: "యువం అంతర్జాతీయ యువజన దినోత్సవం — ఖమ్మంలో యువత మార్గదర్శకత్వం, విద్యా తోడ్పాటు, రక్తదాన శిబిరాలు.",
  },
}

const figures = [
  { value: "10,000+", label: { en: "Lives reached", te: "చేరుకున్న ప్రజలు" } },
  { value: "15+", label: { en: "Rural missions", te: "గ్రామీణ కార్యక్రమాలు" } },
  { value: "20,000", label: { en: "Donated blood units", te: "రక్త యూనిట్ల దానం" } },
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
        art={<CommunityScene className="w-full" />}
      />

      <section className="mx-auto mt-6 grid max-w-6xl gap-5 px-5 lg:grid-cols-12">
        <Reveal as="figure" variant="left" className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-border bg-card shadow-sm transition duration-300 hover:shadow-xl hover:shadow-primary/10 lg:col-span-8">
          <div className="relative aspect-[3/2] w-full flex-1 overflow-hidden bg-muted">
            <Image
              src="/api/media/community/thalassemia-day.jpg"
              alt={captions.thalassemiaAlt[lang]}
              fill
              sizes="(min-width: 1024px) 740px, calc(100vw - 40px)"
              unoptimized
              preload
              fetchPriority="high"
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <figcaption className="px-5 py-3.5 text-sm leading-relaxed text-muted-foreground">
            {captions.thalassemiaCaption[lang]}
          </figcaption>
        </Reveal>

        <Reveal as="figure" variant="right" className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-border bg-card shadow-sm transition duration-300 hover:shadow-xl hover:shadow-primary/10 lg:col-span-4">
          <div className="relative aspect-square w-full flex-1 overflow-hidden bg-muted lg:aspect-auto">
            <Image
              src="/api/media/community/dr-pradeep-desk.jpg"
              alt={captions.deskAlt[lang]}
              fill
              sizes="(min-width: 1024px) 360px, calc(100vw - 40px)"
              unoptimized
              className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <figcaption className="px-5 py-3.5 text-sm leading-relaxed text-muted-foreground">
            {captions.deskCaption[lang]}
          </figcaption>
        </Reveal>
      </section>

      <section className="mx-auto mt-6 grid max-w-6xl items-stretch gap-5 px-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="grid flex-1 gap-4 sm:grid-cols-2">
            {blocks.map((block, index) => (
              <Reveal
                as="article"
                key={block.title.en}
                delay={(index % 2) * 110}
                className="card-glow group rounded-[1.6rem] border border-border bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-blush to-[#eadcff] text-primary transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:from-primary group-hover:to-clay group-hover:text-white">
                  <block.icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-heading text-3xl tracking-tight">{block.title[lang]}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{block.body[lang]}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="relative overflow-hidden rounded-[1.6rem] bg-linear-to-br from-leaf via-[#5a22b0] to-[#7b2f8f] p-6 text-cream shadow-xl shadow-leaf/25">
            <div
              className="aurora anim-drift -top-24 -right-16 size-64"
              style={{ "--aurora": "rgb(229 140 196 / 0.4)", "--dur": "16s" } as React.CSSProperties}
              aria-hidden="true"
            />
            <dl className="relative grid gap-5 sm:grid-cols-3">
              {figures.map((fig) => (
                <div key={fig.value}>
                  <dt className="font-heading text-4xl tracking-tight">
                    <CountUp value={fig.value} />
                  </dt>
                  <dd className="mt-1 text-sm text-cream/85">{fig.label[lang]}</dd>
                </div>
              ))}
            </dl>
            <p className="relative mt-4 text-xs text-cream/80">
              {ui.published[lang]}{" "}
              <a
                className="inline-flex items-center gap-0.5 underline decoration-blush underline-offset-4"
                href={hospital.instagram}
                target="_blank"
                rel="noreferrer"
              >
                {hospital.instagramHandle}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal as="figure" variant="right" className="flex flex-col overflow-hidden rounded-[1.6rem] border border-border bg-card shadow-sm transition duration-300 hover:shadow-xl hover:shadow-primary/10 lg:col-span-5">
          <Image
            src="/api/media/community/yuvam-youth-day.jpg"
            alt={captions.yuvamAlt[lang]}
            width={900}
            height={1197}
            sizes="(min-width: 1024px) 460px, calc(100vw - 40px)"
            unoptimized
            className="h-auto w-full"
          />
          <figcaption className="mt-auto px-5 py-3.5 text-sm leading-relaxed text-muted-foreground">
            {captions.yuvamCaption[lang]}
          </figcaption>
        </Reveal>
      </section>
    </div>
  )
}
