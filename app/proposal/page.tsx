import type { Metadata } from "next"
import { ProposalView } from "@/components/proposal-view"

export const metadata: Metadata = {
  title: "How we would build this",
  description: "A client walkthrough for a new website for Kurapati Children’s & Multispeciality Hospital, Khammam.",
}

export default function Page() {
  return <ProposalView />
}
