"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Suspense, useState } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { hospital, nav, phones, ui } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

function Mark() {
  return (
    <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
      <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
        <circle cx="12" cy="11" r="3.1" fill="currentColor" />
        <circle cx="20.5" cy="12.5" r="2.2" fill="currentColor" />
        <path
          d="M6.5 24.5c.8-5 3.2-7.6 6.2-7.6 1.8 0 3.1.7 4.3 1.8 1.1-1.5 2.3-2.3 3.8-2.3 2.4 0 4.2 2.2 5 5.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

function DesktopNav() {
  const pathname = usePathname()
  const { lang } = useLang()
  const t = (copy: { en: string; te: string }) => copy[lang]
  return (
    <nav className="ml-auto hidden items-center gap-6 lg:flex">
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "text-sm text-foreground/80 hover:text-foreground",
            pathname === item.href && "text-foreground underline decoration-clay decoration-2 underline-offset-8",
          )}
        >
          {t(item.label)}
        </Link>
      ))}
    </nav>
  )
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const { lang, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const t = (copy: { en: string; te: string }) => copy[lang]

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-cream focus:px-4 focus:py-2"
      >
        {t(ui.skip)}
      </a>
      <div className="sticky top-0 z-40">
        <div className="bg-ink text-cream">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2 text-xs leading-snug sm:text-sm">
            <p>{t(ui.concept)}</p>
            <Link href="/proposal" className="shrink-0 font-medium text-blush underline-offset-4 hover:underline">
              {t(ui.walkthrough)}
            </Link>
          </div>
        </div>
        <header className="border-b border-border/80 bg-cream/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
            <Link href="/" className="flex min-w-0 items-center gap-3">
              <Mark />
              <span className="min-w-0 text-primary">
                <span className="block text-[11px] leading-none">కురపాటి</span>
                <span className="mt-0.5 block font-heading text-xl leading-none font-extrabold lowercase">kurapati</span>
              </span>
            </Link>
            <Suspense fallback={<span className="ml-auto hidden lg:block" />}>
              <DesktopNav />
            </Suspense>
            <div className="ml-auto flex items-center gap-2 lg:ml-4">
              <Button variant="outline" size="sm" onClick={toggle} aria-label={t(ui.languageName)} className="h-9 px-3">
                {t(ui.language)}
              </Button>
              <a
                href={`tel:${phones.emergency.tel}`}
                className={cn(buttonVariants({ size: "sm" }), "hidden h-9 px-3 sm:inline-flex")}
              >
                {t(ui.call)}
              </a>
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                  render={<Button variant="outline" size="icon" className="lg:hidden" aria-label={t(ui.menu)} />}
                >
                  <Menu />
                </SheetTrigger>
                <SheetContent side="right" className="bg-cream">
                  <SheetHeader>
                    <SheetTitle className="font-heading text-2xl">Kurapati</SheetTitle>
                    <SheetDescription>{t(ui.addressShort)}</SheetDescription>
                  </SheetHeader>
                  <nav className="flex flex-col gap-1 px-4">
                    {nav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="rounded-xl px-3 py-3 text-lg hover:bg-blush"
                      >
                        {t(item.label)}
                      </Link>
                    ))}
                    <Link
                      href="/appointment"
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-3 py-3 text-lg hover:bg-blush"
                    >
                      {t(ui.book)}
                    </Link>
                    <Link
                      href="/proposal"
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-3 py-3 text-lg hover:bg-blush"
                    >
                      {t(ui.walkthrough)}
                    </Link>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>
      </div>
      <main id="content" className="flex-1">
        {children}
      </main>
      <footer className="border-t border-border bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-32 md:grid-cols-4 md:pb-14">
          <div className="md:col-span-2">
            <p className="font-heading text-3xl font-extrabold tracking-tight lowercase">kurapati</p>
            <p className="mt-1 text-sm text-primary">కురపాటి</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/75">{t(ui.addressShort)}</p>
            <p className="mt-3 text-sm text-cream/75">{t(ui.hours)}</p>
          </div>
          <div className="space-y-2 text-sm">
            <a className="block hover:underline" href={`tel:${phones.emergency.tel}`}>
              {phones.emergency.display}
            </a>
            <a className="block text-cream/75 hover:underline" href={`tel:${phones.desk.tel}`}>
              {phones.desk.display}
            </a>
            <a className="block text-cream/75 hover:underline" href={`tel:${phones.landline.tel}`}>
              {phones.landline.display}
            </a>
            <a className="block text-cream/75 hover:underline" href={`mailto:${hospital.email}`}>
              {hospital.email}
            </a>
          </div>
          <div className="space-y-2 text-sm">
            <a className="block hover:underline" href={hospital.instagram} target="_blank" rel="noreferrer">
              {hospital.instagramHandle}
            </a>
            <a className="block text-cream/75 hover:underline" href={hospital.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <Link className="block text-cream/75 hover:underline" href="/proposal">
              {t(ui.walkthrough)}
            </Link>
          </div>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-cream/95 p-3 backdrop-blur md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a href={`tel:${phones.emergency.tel}`} className={cn(buttonVariants(), "h-11")}>
            {t(ui.call)}
          </a>
          <Link href="/appointment" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-card")}>
            {t(ui.book)}
          </Link>
        </div>
      </div>
    </>
  )
}
