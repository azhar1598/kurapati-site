import { Globe, Lock, MessageCircle, Phone } from "lucide-react"

export function AccessDenied() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-5 py-16">
      <div className="w-full max-w-md rounded-[2rem] border border-border bg-card p-8 text-center shadow-xl shadow-primary/5 sm:p-10">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Lock className="size-6" aria-hidden="true" />
        </div>

        <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Private Preview
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          You don&apos;t have access
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          This demo site is protected with a private access link. Open the link or scan the QR code shared with you, or contact Storekode to request access.
        </p>

        <div className="mt-7 rounded-2xl border border-border bg-background/70 p-5 text-left">
          <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            Contact for access
          </p>
          <p className="mt-1.5 font-heading text-xl font-bold text-foreground">Storekode</p>

          <div className="mt-4 flex flex-col gap-2.5 text-sm">
            <a
              href="tel:+917386957627"
              className="flex items-center gap-2.5 font-medium text-foreground transition-colors hover:text-primary"
            >
              <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>+91-7386957627</span>
            </a>
            <a
              href="https://storekode.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 font-medium text-foreground transition-colors hover:text-primary"
            >
              <Globe className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>storekode.com</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <a
            href="tel:+917386957627"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:flex-1"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call Storekode
          </a>
          <a
            href="https://wa.me/917386957627"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:flex-1"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </main>
  )
}
