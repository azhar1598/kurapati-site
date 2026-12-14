import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24">
      <p className="text-xs tracking-[0.18em] text-clay uppercase">404</p>
      <h1 className="mt-3 font-heading text-5xl tracking-tight">This page is not on the ward.</h1>
      <p className="mt-4 text-muted-foreground">ఈ పేజీ లేదు. If a child is sick, call +91 92914 16573.</p>
      <Link href="/" className="mt-6 inline-flex underline decoration-clay underline-offset-4">
        Back to the hospital
      </Link>
    </div>
  )
}
