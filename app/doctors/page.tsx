import type { Metadata } from "next"
import { DoctorsView } from "@/components/doctors-view"

export const metadata: Metadata = {
  alternates: { canonical: "/doctors" },
  title: "Doctors",
  description: "The doctors listed at Kurapati Children’s & Multispeciality Hospital, Khammam.",
}

export default function Page() {
  return <DoctorsView />
}
