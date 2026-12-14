"use client"

import Link from "next/link"
import { useState } from "react"
import { DoctorPhoto } from "@/components/doctor-photo"
import { PageIntro } from "@/components/page-intro"
import { doctors, groups, ui, type Doctor } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

export function DoctorsView() {
  const { lang } = useLang()
  const [group, setGroup] = useState<"all" | Doctor["group"]>("all")
  const visible = doctors.filter((doctor) => group === "all" || doctor.group === group)

  return (
    <div className="pb-20">
      <PageIntro
        kicker={{ en: "Doctors", te: "వైద్యులు" }}
        title={{ en: "The doctors on the hospital’s posters.", te: "ఆసుపత్రి పోస్టర్ల మీద వైద్యులు." }}
        lede={{
          en: "The degree line above each name is what those posters print.",
          te: "పేరు పైన ఉన్న డిగ్రీ ఆ పోస్టర్లు ముద్రించినది.",
        }}
      />
      <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 pt-6">
        {groups.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setGroup(item.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition hover:border-primary/40 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              group === item.id ? "border-leaf bg-leaf text-cream" : "border-border bg-card",
            )}
          >
            {item.label[lang]}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-6xl px-5 text-sm text-muted-foreground">{ui.portraits[lang]}</p>
      {visible.length === 0 ? (
        <p className="mx-auto max-w-6xl px-5 py-10">{lang === "te" ? "ఈ విభాగంలో వైద్యులు లేరు." : "No doctor in this group."}</p>
      ) : (
        <div className="mx-auto mt-6 grid max-w-6xl gap-4 px-5 sm:grid-cols-2">
          {visible.map((doctor) => (
            <Link
              key={doctor.slug}
              href={`/doctors/${doctor.slug}`}
              className="rounded-[1.6rem] border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <DoctorPhoto doctor={doctor} className="size-28 ring-4 ring-blush sm:size-32" />
              <p className="mt-5 text-xs font-semibold text-primary">{doctor.degrees.join(" · ")}</p>
              <h2 className="mt-1 font-heading text-3xl tracking-tight">{doctor.name[lang]}</h2>
              <p className="mt-1 text-muted-foreground">{doctor.role[lang]}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
