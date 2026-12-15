"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Suspense, useRef } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { hospital, nav, phones, ui } from "@/lib/content"
import { useLang } from "@/lib/language"
import { cn } from "@/lib/utils"

function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname()
  const { lang } = useLang()
  const t = (copy: { en: string; te: string }) => copy[lang]
  const itemClass =
    "rounded-xl px-3 py-3 text-lg hover:bg-blush focus-visible:bg-blush focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
  return (
    <nav className="flex flex-col gap-1 px-4">
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={cn(itemClass, pathname === item.href && "bg-blush font-semibold")}
          aria-current={pathname === item.href ? "page" : undefined}
        >
          {t(item.label)}
        </Link>
      ))}
      <Link href="/appointment" onClick={onNavigate} className={itemClass}>
        {t(ui.book)}
      </Link>
      <Link href="/proposal" onClick={onNavigate} className={itemClass}>
        {t(ui.walkthrough)}
      </Link>
    </nav>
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
            "rounded-md px-1 py-1 text-sm text-foreground/80 hover:text-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
            pathname === item.href && "font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-8",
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
  const menuRef = useRef<HTMLDialogElement>(null)
  const closeMenu = () => menuRef.current?.close()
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
        <header className="border-b border-border/80 bg-cream/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
            <Link
              href="/"
              aria-label="Kurapati Children's and Multispeciality Hospital"
              className="min-w-0 rounded-md focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Logo />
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
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label={t(ui.menu)}
                aria-haspopup="dialog"
                onClick={() => menuRef.current?.showModal()}
              >
                <Menu />
              </Button>
              <dialog
                ref={menuRef}
                aria-labelledby="mobile-menu-title"
                onClick={(event) => {
                  if (event.target === event.currentTarget) closeMenu()
                }}
                className="mobile-menu fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-3/4 max-w-sm border-l border-border bg-cream p-0 text-sm text-foreground shadow-lg"
              >
                <div className="flex h-full flex-col gap-4">
                  <div className="flex items-start justify-between gap-3 p-4">
                    <div>
                      <h2 id="mobile-menu-title" className="font-heading text-2xl">Kurapati</h2>
                      <p className="mt-0.5 text-sm text-muted-foreground">{t(ui.addressShort)}</p>
                    </div>
                    <Button variant="ghost" size="icon-sm" onClick={closeMenu} aria-label={t(ui.close)}>
                      <X />
                    </Button>
                  </div>
                  <Suspense fallback={null}>
                    <MobileNav onNavigate={closeMenu} />
                  </Suspense>
                </div>
              </dialog>
            </div>
          </div>
        </header>
      </div>
      <main id="content" className="flex-1">
        {children}
      </main>
      <footer className="border-t border-border bg-card text-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-32 md:grid-cols-4 md:pb-14">
          <div className="md:col-span-2">
            <Logo large />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{t(ui.addressShort)}</p>
            <p className="mt-3 text-sm text-muted-foreground">{t(ui.hours)}</p>
          </div>
          <div className="space-y-2 text-sm">
            <a className="block hover:underline" href={`tel:${phones.emergency.tel}`}>
              {phones.emergency.display}
            </a>
            <a className="block text-muted-foreground hover:underline" href={`tel:${phones.desk.tel}`}>
              {phones.desk.display}
            </a>
            <a className="block text-muted-foreground hover:underline" href={`tel:${phones.landline.tel}`}>
              {phones.landline.display}
            </a>
            <a className="block text-muted-foreground hover:underline" href={`mailto:${hospital.email}`}>
              {hospital.email}
            </a>
          </div>
          <div className="space-y-2 text-sm">
            <a className="block hover:underline" href={hospital.instagram} target="_blank" rel="noreferrer">
              {hospital.instagramHandle}
            </a>
            <a className="block text-muted-foreground hover:underline" href={hospital.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <Link className="block text-muted-foreground hover:underline" href="/proposal">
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
