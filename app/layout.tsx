import type React from "react"
import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppFloat from "@/components/whatsapp-float"

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "أكاديمية لندن للإعلام والعلاقات العامة | دورات تدريبية احترافية",
  description:
    "أكاديمية لندن للإعلام والعلاقات العامة تقدم دورات تدريبية متخصصة في التواصل المؤسسي، المراسم والاتكيت، الإدارة الإعلامية، التسويق، الذكاء الاصطناعي والتصميم في 8 مدن عالمية",
  keywords: "دورات إعلام، علاقات عامة، تدريب احترافي، لندن، دبي، اسطنبول، باريس، روما، برشلونة، مدريد، البندقية",
  authors: [{ name: "أكاديمية لندن للإعلام والعلاقات العامة" }],
  creator: "أكاديمية لندن للإعلام والعلاقات العامة",
  publisher: "أكاديمية لندن للإعلام والعلاقات العامة",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://london-academy.com",
    siteName: "أكاديمية لندن للإعلام والعلاقات العامة",
    title: "أكاديمية لندن للإعلام والعلاقات العامة",
    description: "دورات تدريبية احترافية في الإعلام والعلاقات العامة في 8 مدن عالمية",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "أكاديمية لندن للإعلام والعلاقات العامة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أكاديمية لندن للإعلام والعلاقات العامة",
    description: "دورات تدريبية احترافية في الإعلام والعلاقات العامة في 8 مدن عالمية",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "https://london-academy.com",
    languages: {
      "ar-SA": "https://london-academy.com",
      "en-GB": "https://london-academy.com/en",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.png", color: "#2563eb" }],
  },
  manifest: "/site.webmanifest",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="google-site-verification" content="your-google-verification-code" />

        {/* Favicon and Icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.png" color="#2563eb" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Preload critical resources */}
        <link rel="preload" href="/logo.png" as="image" type="image/svg+xml" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "أكاديمية لندن للإعلام والعلاقات العامة",
              alternateName: "London Academy for Media and Public Relations",
              description: "أكاديمية تدريبية متخصصة في الإعلام والعلاقات العامة",
              url: "https://london-academy.com",
              logo: "https://london-academy.com/logo.png",
              image: "https://london-academy.com/logo.png",
              address: {
                "@type": "PostalAddress",
                addressCountry: "GB",
                addressLocality: "London",
                streetAddress: "123 Oxford Street",
                postalCode: "W1D 2HX",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+44-20-7123-4567",
                contactType: "customer service",
                availableLanguage: ["Arabic", "English"],
              },
              sameAs: [
                "https://www.facebook.com/londonacademy",
                "https://www.twitter.com/londonacademy",
                "https://www.linkedin.com/company/londonacademy",
                "https://www.instagram.com/londonacademy",
              ],
              foundingDate: "2009",
              numberOfEmployees: "50-100",
              areaServed: ["London", "Dubai", "Istanbul", "Paris", "Rome", "Barcelona", "Madrid", "Venice"],
              serviceType: "Professional Training",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Training Courses",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Course",
                      name: "Corporate Communication",
                      description: "Advanced corporate communication training",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Course",
                      name: "Protocol and Etiquette",
                      description: "Professional protocol and business etiquette",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={cairo.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
        <WhatsAppFloat />
      </body>
    </html>
  )
}
