import type { Metadata, Viewport } from "next"
import { Noto_Sans_Telugu, Nunito, Outfit } from "next/font/google"
import { LanguageProvider } from "@/lib/language"
import { hospitalJsonLd, siteName, siteUrl } from "@/lib/site"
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
  // Only fetched once a page switches to Telugu; English readers never download it.
  preload: false,
})

const description =
  "Kurapati Children’s & Multispeciality Hospital on Wyra Road, Khammam. Pediatrics, neonatology, and a casualty open all night, in English and Telugu."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kurapati Children’s & Multispeciality Hospital, Khammam",
    template: "%s · Kurapati, Khammam",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["te_IN"],
    siteName,
    title: "Kurapati Children’s & Multispeciality Hospital, Khammam",
    description,
    images: [{ url: "/doctors/pradeep.jpg", width: 640, height: 640, alt: "Dr Pradeep Kumar Kurapati" }],
  },
  twitter: { card: "summary" },
}

export const viewport: Viewport = {
  themeColor: "#6237C9",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${outfit.variable} ${telugu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd()).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <SiteChrome>{children}</SiteChrome>
        </LanguageProvider>
      </body>
    </html>
  )
}
