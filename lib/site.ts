import { doctors, phones, hospital } from "@/lib/content"

/** Set SITE_URL when the site moves to the hospital's own domain. */
export const siteUrl = (process.env.SITE_URL ?? "https://wyra-road.apps.grok.bot").replace(/\/$/, "")

export const siteName = "Kurapati Children’s & Multispeciality Hospital"

export function hospitalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    image: `${siteUrl}${doctors[0].photo}`,
    telephone: phones.emergency.tel,
    email: hospital.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Old Abhaya building, opposite RCM Church, Wyra Road",
      addressLocality: "Khammam",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    medicalSpecialty: ["Pediatric", "Emergency"],
    availableLanguage: ["en", "te"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:30",
      },
    ],
    sameAs: [hospital.instagram, hospital.facebook],
  }
}
