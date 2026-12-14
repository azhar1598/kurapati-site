export type KolkataClock = {
  dayIndex: number
  hour: number
  minute: number
  opdOpen: boolean
  label: string
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

/** OPD as published on the hospital site: Mon–Sat 10:00–19:30, Asia/Kolkata. */
export function kolkataClock(now: Date): KolkataClock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now)

  const bag = Object.fromEntries(
    parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]),
  )
  const weekday = bag.weekday ?? "Mon"
  const hour = Number(bag.hour)
  const minute = Number(bag.minute)
  const dayIndex = Math.max(0, WEEKDAYS.indexOf(weekday))
  const minutes = hour * 60 + minute
  const opdOpen = dayIndex >= 1 && dayIndex <= 6 && minutes >= 10 * 60 && minutes < 19 * 60 + 30

  const label = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h12",
  }).format(now)

  return { dayIndex, hour, minute, opdOpen, label }
}

export function upcomingOpdDays(now: Date, locale: string, count = 6) {
  const days: { iso: string; label: string }[] = []
  for (let offset = 0; offset < 21 && days.length < count; offset += 1) {
    const date = new Date(now.getTime() + offset * 24 * 60 * 60 * 1000)
    const clock = kolkataClock(date)
    if (clock.dayIndex === 0) continue
    if (offset === 0 && clock.hour * 60 + clock.minute >= 19 * 60 + 30) continue
    const iso = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date)
    const label = new Intl.DateTimeFormat(locale, {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      day: "numeric",
      month: "short",
    }).format(date)
    days.push({ iso, label })
  }
  return days
}
