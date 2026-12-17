"use client"

import { useState, type CSSProperties } from "react"
import { ArrowUpRight, Stethoscope } from "lucide-react"
import { DoctorPhoto } from "@/components/doctor-photo"
import { RevealLink } from "@/components/motion"
import { PageIntro } from "@/components/page-intro"
import { doctors, groups, type Doctor } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

const vars = (values: Record<string, string>) => values as CSSProperties

const cluster = [
  { spot: "top-[30%] left-[31%] w-[38%]", dur: "7s", delay: "0s" },
  { spot: "top-[6%] left-[6%] w-[27%]", dur: "6s", delay: "-2s" },
  { spot: "top-[2%] right-[8%] w-[24%]", dur: "8s", delay: "-4s" },
  { spot: "bottom-[2%] left-[4%] w-[22%]", dur: "6.5s", delay: "-1s" },
  { spot: "right-[2%] bottom-[6%] w-[28%]", dur: "7.5s", delay: "-3s" },
]

function DoctorsArt() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full">
      <div className="aurora inset-[4%]" style={vars({ "--aurora": "rgb(204 104 164 / 0.3)" })} aria-hidden="true" />
      <svg viewBox="0 0 400 320" className="absolute inset-0 size-full" aria-hidden="true">
        <ellipse
          cx="200"
          cy="160"
          rx="186"
          ry="146"
          fill="none"
          stroke="#6c30cc"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeDasharray="3 11"
          strokeLinecap="round"
        />
      </svg>
      {cluster.map(({ spot, dur, delay }, index) => (
        <div key={doctors[index].slug} className={cn("anim-float absolute", spot)} style={vars({ "--dur": dur, "--d": delay })}>
          <DoctorPhoto
            doctor={doctors[index]}
            sizes="160px"
            preload={index === 0}
            className="h-auto w-full shadow-xl ring-4 ring-white"
          />
        </div>
      ))}
      <span
        className="anim-float absolute top-[4%] left-[42%] flex aspect-square w-[11%] items-center justify-center rounded-2xl bg-white text-primary shadow-lg shadow-primary/15"
        style={vars({ "--dur": "7s", "--d": "-5s" })}
        aria-hidden="true"
      >
        <Stethoscope className="size-1/2" />
      </span>
    </div>
  )
}

export function DoctorsView() {
  const { lang } = useLang()
  const [group, setGroup] = useState<"all" | Doctor["group"]>("all")
  const visible = doctors.filter((doctor) => group === "all" || doctor.group === group)

  return (
    <div className="pb-20">
      <PageIntro
        kicker={{ en: "Doctors", te: "వైద్యులు" }}
        title={{ en: "The doctors you can ask for.", te: "మీరు అడగగల వైద్యులు." }}
        lede={{
          en: "Pediatricians for the children, and the other specialists in this building. If you need one of them today, call the desk and ask who is in.",
          te: "పిల్లల కోసం పిల్లల వైద్యులు, ఈ భవనంలోని ఇతర నిపుణులు. ఈ రోజు వారిలో ఎవరైనా కావాలంటే డెస్క్‌కు కాల్ చేసి ఎవరు ఉన్నారో అడగండి.",
        }}
        art={<DoctorsArt />}
      />
      <div className="enter mx-auto flex max-w-6xl flex-wrap gap-2 px-5 pt-4" style={vars({ "--d": "520ms" })}>
        {groups.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setGroup(item.id)}
            aria-pressed={group === item.id}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              group === item.id
                ? "border-transparent bg-linear-to-r from-leaf to-primary text-cream shadow-md shadow-primary/25"
                : "border-border bg-card",
            )}
          >
            {item.label[lang]}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="mx-auto max-w-6xl px-5 py-10">{lang === "te" ? "ఈ విభాగంలో వైద్యులు లేరు." : "No doctor in this group."}</p>
      ) : (
        <div className="mx-auto mt-6 grid max-w-6xl gap-4 px-5 sm:grid-cols-2">
          {visible.map((doctor, index) => (
            <RevealLink
              key={doctor.slug}
              href={`/doctors/${doctor.slug}`}
              delay={(index % 2) * 110}
              className="card-glow group rounded-[1.6rem] border border-border bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <div className="flex items-start justify-between">
                <span className="rounded-full bg-linear-to-br from-blush to-[#eadcff] p-1 transition duration-300 group-hover:from-primary group-hover:to-pink">
                  <DoctorPhoto doctor={doctor} sizes="128px" className="size-28 ring-2 ring-white sm:size-32" />
                </span>
                <span className="flex size-10 items-center justify-center rounded-full bg-blush text-primary transition duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight className="size-[1.15rem]" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold text-primary">{doctor.degrees.join(" · ")}</p>
              <h2 className="mt-1 font-heading text-3xl tracking-tight">{doctor.name[lang]}</h2>
              <p className="mt-1 text-muted-foreground">{doctor.role[lang]}</p>
            </RevealLink>
          ))}
        </div>
      )}
    </div>
  )
}
