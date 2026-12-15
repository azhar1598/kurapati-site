import type { Metadata } from "next"
import { VisitView } from "@/components/visit-view"

export const metadata: Metadata = {
  alternates: { canonical: "/visit" },
  title: "Visit",
  description: "Old Abhaya building, opposite RCM Church, Wyra Road, Khammam. Casualty open all night.",
}

export default function Page() {
  return <VisitView />
}
