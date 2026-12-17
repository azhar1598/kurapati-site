"use client"

import Link from "next/link"
import {
  useEffect,
  useRef,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react"
import { cn } from "@/lib/utils"

type Variant = "up" | "left" | "right" | "zoom" | "fade"

let sharedObserver: IntersectionObserver | null = null

function observeReveal(node: HTMLElement) {
  if (typeof IntersectionObserver === "undefined") {
    node.dataset.revealed = "true"
    return () => {}
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          ;(entry.target as HTMLElement).dataset.revealed = "true"
          sharedObserver?.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    )
  }
  sharedObserver.observe(node)
  return () => sharedObserver?.unobserve(node)
}

let sceneObserver: IntersectionObserver | null = null

/**
 * Marks an illustration `data-inview` only while it is near the viewport.
 * The CSS pauses its animations otherwise, so off-screen scenes cost nothing.
 */
export function useScene<T extends Element>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") {
      node.setAttribute("data-inview", "")
      return
    }
    if (!sceneObserver) {
      sceneObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) entry.target.toggleAttribute("data-inview", entry.isIntersecting)
        },
        { rootMargin: "120px 0px" },
      )
    }
    sceneObserver.observe(node)
    return () => sceneObserver?.unobserve(node)
  }, [])
  return ref
}

function delayStyle(delay: number | undefined, style?: CSSProperties): CSSProperties | undefined {
  if (!delay) return style
  return { ...style, "--reveal-delay": `${delay}ms` } as CSSProperties
}

type RevealTag = "div" | "section" | "article" | "figure" | "li" | "p" | "header"

/** Fades its content in the first time it scrolls into view. Visible without script. */
export function Reveal({
  as = "div",
  variant = "up",
  delay,
  className,
  style,
  id,
  children,
}: {
  as?: RevealTag
  variant?: Variant
  delay?: number
  className?: string
  style?: CSSProperties
  id?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (ref.current) return observeReveal(ref.current)
  }, [])
  // Every allowed tag takes the same props here, so one element type stands in for all.
  const Tag = as as "div"
  return (
    <Tag ref={ref} id={id} className={className} style={delayStyle(delay, style)} data-reveal={variant}>
      {children}
    </Tag>
  )
}

export function RevealLink({
  variant = "up",
  delay,
  style,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; delay?: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (ref.current) return observeReveal(ref.current)
  }, [])
  return <Link ref={ref} data-reveal={variant} style={delayStyle(delay, style)} {...props} />
}

/** Counts up to a published figure such as "50,000+" when it scrolls into view. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    const match = value.match(/^([\d,]+)(.*)$/)
    if (!node || !match || typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const grouped = match[1].includes(",")
    const target = Number(match[1].replace(/,/g, ""))
    const suffix = match[2]
    // A year reads better arriving from a few years back than from zero.
    const isYear = !grouped && !suffix && target >= 1900 && target <= 2100
    const start = isYear ? target - 12 : 0
    const format = (n: number) => (grouped ? n.toLocaleString("en-US") : String(n)) + suffix

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const began = performance.now()
        const duration = 1600
        const step = (now: number) => {
          const progress = Math.min(1, (now - began) / duration)
          const eased = 1 - Math.pow(1 - progress, 4)
          node.textContent = format(Math.round(start + (target - start) * eased))
          if (progress < 1) frame = requestAnimationFrame(step)
        }
        frame = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      node.textContent = value
    }
  }, [value])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {value}
    </span>
  )
}

/** Heading text that rises in word by word. `accent` marks one word for the gradient and underline. */
export function RiseText({ text, accent }: { text: string; accent?: string }) {
  const words = text.split(" ")
  return (
    <>
      {words.map((word, index) => {
        const isAccent = accent != null && word.replace(/[.,!?]/g, "") === accent
        return (
          <span key={`${word}-${index}`}>
            <span className="rise-word" style={{ "--i": index } as CSSProperties}>
              {isAccent ? (
                <span className="accent-word">
                  <span className="text-gradient">{word}</span>
                  <svg className="accent-underline" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      d="M3 13 C 40 3, 70 3, 100 10 S 165 17, 197 6"
                      pathLength={1}
                      fill="none"
                      stroke="#cc68a4"
                      strokeWidth="5"
                      strokeLinecap="round"
                      className="anim-draw"
                      style={{ "--d": `${index * 70 + 700}ms` } as CSSProperties}
                    />
                  </svg>
                </span>
              ) : (
                word
              )}
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        )
      })}
    </>
  )
}

/** Feeds the pointer position to `.card-glow` cards for their hover sheen. */
export function PointerGlow() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      const card = (event.target as Element | null)?.closest?.<HTMLElement>(".card-glow")
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`)
      card.style.setProperty("--my", `${event.clientY - rect.top}px`)
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => document.removeEventListener("pointermove", onMove)
  }, [])
  return null
}
