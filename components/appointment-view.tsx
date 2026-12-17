"use client"

import { FormEvent, useEffect, useState, type CSSProperties } from "react"
import { ArrowRight, PhoneCall, TriangleAlert } from "lucide-react"
import { CalendarScene } from "@/components/illustrations"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PageIntro } from "@/components/page-intro"
import { ages, doctors, phones } from "@/lib/content"
import { upcomingOpdDays } from "@/lib/hours"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

type Errors = Partial<Record<"name" | "phone" | "age" | "doctor" | "day", string>>

const field =
  "h-11 rounded-xl border-input bg-card px-3 text-base md:text-base"

export function AppointmentView() {
  const { lang } = useLang()
  const te = lang === "te"
  const [days, setDays] = useState<{ iso: string; label: string }[]>([])
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState<{
    ref: string
    name: string
    phone: string
    age: string
    doctor: string
    day: string
    note: string
  } | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDays(upcomingOpdDays(new Date(), te ? "te-IN" : "en-IN"))
    }, 0)
    return () => window.clearTimeout(timer)
  }, [te])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "").slice(-10)
    const age = String(data.get("age") ?? "")
    const doctor = String(data.get("doctor") ?? "")
    const day = String(data.get("day") ?? "")
    const note = String(data.get("note") ?? "").trim().slice(0, 400)
    const next: Errors = {}
    if (name.length < 2) next.name = te ? "పేరు రాయండి." : "Write a name."
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = te ? "పది అంకెల మొబైల్ నంబర్ రాయండి." : "Write a 10-digit mobile number."
    if (!age) next.age = te ? "వయసు ఎంచుకోండి." : "Choose an age."
    if (!doctor) next.doctor = te ? "వైద్యుడిని ఎంచుకోండి." : "Choose a doctor."
    if (!day) next.day = te ? "రోజు ఎంచుకోండి." : "Choose a day."
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = (["name", "phone", "age", "doctor", "day"] as const).find((key) => next[key])
      if (first) document.getElementById(first)?.focus()
      return
    }
    const ref = `KCH-${Math.floor(1000 + Math.random() * 9000)}`
    const ageLabel = ages.find((item) => item.en === age)?.[lang] ?? age
    const doctorLabel =
      doctor === "any"
        ? te
          ? "ఎవరైనా ఖాళీగా ఉన్న వైద్యుడు"
          : "Whoever is free"
        : (doctors.find((item) => item.slug === doctor)?.name[lang] ?? doctor)
    const dayLabel = days.find((item) => item.iso === day)?.label ?? day
    setDone({ ref, name, phone, age: ageLabel, doctor: doctorLabel, day: dayLabel, note })
  }

  if (done) {
    const message = [
      te ? "కురపాటి ఓపీడీ సందర్శన" : "Kurapati OPD visit",
      done.ref,
      done.name,
      done.phone,
      done.age,
      done.doctor,
      done.day,
      done.note,
    ]
      .filter(Boolean)
      .join("\n")
    return (
      <div className="enter mx-auto max-w-xl px-5 py-14 pb-24">
        <svg viewBox="0 0 80 80" className="size-20" aria-hidden="true">
          <circle cx="40" cy="40" r="30" fill="none" stroke="#cc68a4" strokeWidth="2" className="anim-pulse-ring" />
          <circle cx="40" cy="40" r="30" fill="#6c30cc" />
          <path
            d="M27 41 l9 9 l18 -19"
            pathLength={1}
            fill="none"
            stroke="#fff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="anim-draw"
            style={{ "--d": "0.35s", "--dur": "0.7s" } as CSSProperties}
          />
        </svg>
        <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-clay uppercase">{done.ref}</p>
        <h1 className="mt-3 font-heading text-5xl tracking-tight">{te ? "ఈ తెర మీద మాత్రమే." : "On this screen only."}</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {te
            ? "ఆసుపత్రికి ఏమీ పంపలేదు. పేరు, నంబర్ ఎక్కడా భద్రపరచలేదు. నిజమైన సైట్‌లో ఇది వైరా రోడ్ డెస్క్‌కు వెళ్తుంది. ఈ రాత్రి పిల్లవాడు అనారోగ్యంతో ఉంటే కాల్ చేయండి."
            : "Nothing was sent to the hospital. The name and number were not stored. On the live site this would reach the Wyra Road desk. If the child is sick tonight, call."}
        </p>
        <dl className="mt-6 space-y-2 text-sm">
          <div className="flex justify-between gap-4 border-b border-border py-2"><dt>{te ? "పేరు" : "Name"}</dt><dd>{done.name}</dd></div>
          <div className="flex justify-between gap-4 border-b border-border py-2"><dt>{te ? "ఫోన్" : "Phone"}</dt><dd>{done.phone}</dd></div>
          <div className="flex justify-between gap-4 border-b border-border py-2"><dt>{te ? "వయసు" : "Age"}</dt><dd>{done.age}</dd></div>
          <div className="flex justify-between gap-4 border-b border-border py-2"><dt>{te ? "వైద్యుడు" : "Doctor"}</dt><dd>{done.doctor}</dd></div>
          <div className="flex justify-between gap-4 border-b border-border py-2"><dt>{te ? "రోజు" : "Day"}</dt><dd>{done.day}</dd></div>
          {done.note ? (
            <div className="flex justify-between gap-4 border-b border-border py-2"><dt>{te ? "గమనిక" : "Note"}</dt><dd className="text-right">{done.note}</dd></div>
          ) : null}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`tel:${phones.emergency.tel}`}
            className={cn(buttonVariants(), "btn-shine h-11 gap-2 rounded-full bg-linear-to-r from-primary to-clay px-5 shadow-md shadow-primary/25")}
          >
            <PhoneCall className="ring-wiggle" aria-hidden="true" />
            {te ? "ఇప్పుడు కాల్ చేయండి" : "Call now"}
          </a>
          <a
            className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-full bg-card px-5")}
            href={`https://wa.me/919291416573?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noreferrer"
          >
            {te ? "వాట్సాప్‌లో తెరవండి" : "Open in WhatsApp"}
          </a>
          <button type="button" className="text-sm underline decoration-clay underline-offset-4" onClick={() => setDone(null)}>
            {te ? "మరో అభ్యర్థన" : "Write another"}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-20">
      <PageIntro
        kicker={{ en: "OPD", te: "ఓపీడీ" }}
        title={{ en: "Ask for a visit. Do not pay on this page.", te: "సందర్శన అడగండి. ఈ పేజీలో డబ్బు చెల్లించకండి." }}
        lede={{
          en: "This is for a planned OPD visit. If your child is struggling now, call casualty. There is no fee, and nothing is sent until you choose WhatsApp on the next screen.",
          te: "ఇది ముందుగా ప్లాన్ చేసిన ఓపీడీ సందర్శన కోసం. పిల్లవాడు ఇప్పుడు ఇబ్బంది పడుతుంటే క్యాజువాలిటీకి కాల్ చేయండి. ఫీజు లేదు. తర్వాతి తెరలో మీరు వాట్సాప్ ఎంచుకునే వరకు అభ్యర్థన పంపదు.",
        }}
        art={<CalendarScene className="w-full" />}
      />
      <form
        onSubmit={onSubmit}
        className="enter mx-auto mt-6 grid max-w-xl gap-5 px-5 sm:rounded-[1.8rem] sm:border sm:border-border sm:bg-card/80 sm:p-8 sm:shadow-xl sm:shadow-primary/10"
        style={{ "--d": "500ms" } as CSSProperties}
        noValidate
      >
        <div className="flex items-start gap-3 rounded-2xl bg-blush px-4 py-3 text-sm leading-relaxed">
          <TriangleAlert className="mt-0.5 size-[1.15rem] shrink-0 text-clay" aria-hidden="true" />
          <span>
            {te
              ? "అత్యవసరమైతే ఈ ఫారం వదిలేసి +91 92914 16573కు కాల్ చేయండి."
              : "If this is an emergency, leave this form and call +91 92914 16573."}
          </span>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="name">{te ? "మీ పేరు" : "Your name"}</Label>
          <Input id="name" name="name" autoComplete="name" className={field} aria-invalid={Boolean(errors.name)} />
          {errors.name ? <p className="text-sm text-destructive">{errors.name}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">{te ? "మొబైల్" : "Mobile"}</Label>
          <Input id="phone" name="phone" inputMode="numeric" autoComplete="tel" className={field} aria-invalid={Boolean(errors.phone)} />
          {errors.phone ? <p className="text-sm text-destructive">{errors.phone}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="age">{te ? "పిల్లవాడి వయసు" : "Child’s age"}</Label>
          <select id="age" name="age" defaultValue="" className={cn(field, "w-full border bg-card")} aria-invalid={Boolean(errors.age)}>
            <option value="" disabled>
              {te ? "ఎంచుకోండి" : "Choose"}
            </option>
            {ages.map((age) => (
              <option key={age.en} value={age.en}>
                {age[lang]}
              </option>
            ))}
          </select>
          {errors.age ? <p className="text-sm text-destructive">{errors.age}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="doctor">{te ? "ఎవరిని కలవాలనుకుంటున్నారు" : "Who you hope to see"}</Label>
          <select id="doctor" name="doctor" defaultValue="" className={cn(field, "w-full border bg-card")} aria-invalid={Boolean(errors.doctor)}>
            <option value="" disabled>
              {te ? "ఎంచుకోండి" : "Choose"}
            </option>
            <option value="any">{te ? "ఎవరైనా ఖాళీగా ఉన్న వైద్యుడు" : "Whoever is free"}</option>
            {doctors.map((doctor) => (
              <option key={doctor.slug} value={doctor.slug}>
                {doctor.name[lang]}
              </option>
            ))}
          </select>
          {errors.doctor ? <p className="text-sm text-destructive">{errors.doctor}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="day">{te ? "కావలసిన రోజు" : "Preferred day"}</Label>
          <select id="day" name="day" defaultValue="" className={cn(field, "w-full border bg-card")} aria-invalid={Boolean(errors.day)} disabled={days.length === 0}>
            <option value="" disabled>
              {days.length === 0 ? (te ? "రోజులు వస్తున్నాయి" : "Loading days") : te ? "ఎంచుకోండి" : "Choose"}
            </option>
            {days.map((day) => (
              <option key={day.iso} value={day.iso}>
                {day.label}
              </option>
            ))}
          </select>
          {errors.day ? <p className="text-sm text-destructive">{errors.day}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="note">{te ? "ఏం జరుగుతోంది (ఐచ్ఛికం)" : "What is going on (optional)"}</Label>
          <Textarea id="note" name="note" maxLength={400} className="min-h-28 rounded-xl bg-card text-base" />
        </div>
        <button
          type="submit"
          className={cn(
            buttonVariants(),
            "btn-shine h-12 gap-2 rounded-full bg-linear-to-r from-primary to-clay text-base shadow-lg shadow-primary/30 hover:-translate-y-0.5",
          )}
        >
          {te ? "అభ్యర్థన చూపించు" : "Show the request"}
          <ArrowRight className="transition-transform group-hover/button:translate-x-1" aria-hidden="true" />
        </button>
        <noscript>
          <p>{te ? "కాల్ చేయండి" : "Call"} {phones.emergency.display}.</p>
        </noscript>
      </form>
    </div>
  )
}
