"use client"

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-24">
      <h1 className="font-heading text-5xl tracking-tight">This page did not open.</h1>
      <p className="mt-4 text-muted-foreground">Call casualty on +91 92914 16573. The page can be tried again.</p>
      <button type="button" onClick={reset} className="mt-6 underline decoration-clay underline-offset-4">
        Try again
      </button>
    </div>
  )
}
