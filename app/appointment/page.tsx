import type { Metadata } from "next"
import { AppointmentView } from "@/components/appointment-view"

export const metadata: Metadata = {
  alternates: { canonical: "/appointment" },
  title: "Ask for a visit",
  description: "Request an OPD visit at Kurapati Children’s Hospital. Emergencies should call casualty.",
}

export default function Page() {
  return <AppointmentView />
}
