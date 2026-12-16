import type { Metadata } from "next"
import { AccessDenied } from "@/components/access-denied"

export const metadata: Metadata = {
  title: "Access Restricted · Storekode",
  description: "Private preview link required. Contact Storekode for access.",
  robots: { index: false, follow: false },
}

export default function NoAccessPage() {
  return <AccessDenied />
}
