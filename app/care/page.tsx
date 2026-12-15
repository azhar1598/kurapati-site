import type { Metadata } from "next"
import { CareView } from "@/components/care-view"

export const metadata: Metadata = {
  alternates: { canonical: "/care" },
  title: "Care",
  description: "Pediatrics, neonatology, NICU, casualty, vaccination, medicine, surgery, laboratory, and pharmacy at Kurapati Hospital, Khammam.",
}

export default function Page() {
  return <CareView />
}
