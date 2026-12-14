import type { Metadata } from "next"
import { Noto_Sans_Telugu, Nunito, Outfit } from "next/font/google"
import { LanguageProvider } from "@/lib/language"
import { SiteChrome } from "@/components/site-chrome"
import "./globals.css"

const display = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-telugu",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Kurapati Children’s & Multispeciality Hospital, Khammam",
    template: "%s · Kurapati, Khammam",
  },
  description:
    "A concept site for Kurapati Children’s & Multispeciality Hospital on Wyra Road, Khammam. Pediatrics, neonatology, 24-hour casualty, in English and Telugu.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${outfit.variable} ${telugu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <SiteChrome>{children}</SiteChrome>
        </LanguageProvider>
      </body>
    </html>
  )
}
