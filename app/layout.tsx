import type { Metadata, Viewport } from "next"
import { cookies } from "next/headers"
import { Noto_Sans_Telugu, Nunito, Outfit } from "next/font/google"
import { AccessDenied } from "@/components/access-denied"
import { SiteChrome } from "@/components/site-chrome"
import { ACCESS_COOKIE_NAME, verifySessionCookieValue } from "@/lib/access"
import { LanguageProvider } from "@/lib/language"
import { hospitalJsonLd, siteName, siteUrl } from "@/lib/site"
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
  preload: false,
})

const description =
  "Kurapati Children’s & Multispeciality Hospital on Wyra Road, Khammam. Pediatrics, neonatology, and a casualty open all night, in English and Telugu."

async function isAuthorized(): Promise<boolean> {
  const cookieStore = await cookies()
  return verifySessionCookieValue(cookieStore.get(ACCESS_COOKIE_NAME)?.value)
}

export async function generateMetadata(): Promise<Metadata> {
  const authorized = await isAuthorized()
  if (!authorized) {
    return {
      title: "Private Preview · Storekode",
      description: "Private preview link required. Contact Storekode (+91-7386957627 · storekode.com) for access.",
      robots: { index: false, follow: false },
    }
  }

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "Kurapati Children’s & Multispeciality Hospital, Khammam",
      template: "%s · Kurapati, Khammam",
    },
    description,
    alternates: { canonical: "/" },
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "en_IN",
      alternateLocale: ["te_IN"],
      siteName,
      title: "Kurapati Children’s & Multispeciality Hospital, Khammam",
      description,
    },
    twitter: { card: "summary" },
  }
}

export const viewport: Viewport = {
  themeColor: "#6237C9",
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const authorized = await isAuthorized()

  return (
    <html
      lang="en"
      className={`${display.variable} ${outfit.variable} ${telugu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {authorized ? (
          <>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd()).replace(/</g, "\\u003c") }}
            />
            <LanguageProvider>
              <SiteChrome>{children}</SiteChrome>
            </LanguageProvider>
          </>
        ) : (
          <AccessDenied />
        )}
      </body>
    </html>
  )
}
