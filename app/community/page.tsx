import type { Metadata } from "next"
import { CommunityView } from "@/components/community-view"

export const metadata: Metadata = {
  alternates: { canonical: "/community" },
  title: "Community",
  description: "YUVAM, SRIKA, and blood donation connected to Kurapati Children’s Hospital, Khammam.",
}

export default function Page() {
  return <CommunityView />
}
