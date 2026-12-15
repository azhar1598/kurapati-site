import type { Metadata } from "next"
import { ParentsView } from "@/components/parents-view"

export const metadata: Metadata = {
  alternates: { canonical: "/parents" },
  title: "For parents",
  description: "Short notes for parents in Khammam: when to come in, fever, vaccines, and the first 28 days.",
}

export default function Page() {
  return <ParentsView />
}
