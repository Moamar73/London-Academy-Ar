import type { Metadata } from "next"
import HeroCarousel from "@/components/hero-carousel"
import CourseSections from "@/components/course-sections"
import Cities from "@/components/cities"
import ClientsStrip from "@/components/clients-strip"
import InternationalAccreditations from "@/components/international-accreditations"
import CourseGallery from "@/components/course-gallery"
import Articles from "@/components/articles"
import ContactCTA from "@/components/contact-cta"
import WhatsAppFloat from "@/components/whatsapp-float"

export const metadata: Metadata = {
  title: "أكاديمية لندن للإعلام والعلاقات العامة | دورات تدريبية احترافية",
  description:
    "أكاديمية لندن للإعلام والعلاقات العامة تقدم دورات تدريبية متخصصة في التواصل المؤسسي، المراسم والاتكيت، الإدارة الإعلامية، التسويق، الذكاء الاصطناعي والتصميم في 8 مدن عالمية",
  keywords: "دورات إعلام، علاقات عامة، تدريب احترافي، لندن، دبي، اسطنبول، باريس، روما، برشلونة، مدريد، البندقية",
  openGraph: {
    title: "أكاديمية لندن للإعلام والعلاقات العامة",
    description: "دورات تدريبية احترافية في الإعلام والعلاقات العامة في 8 مدن عالمية",
    type: "website",
    locale: "ar_SA",
  },
  alternates: {
    canonical: "https://london-academy.com",
  },
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <HeroCarousel />
      <CourseSections />
      <Cities />
      <ClientsStrip />
      <InternationalAccreditations />
      <CourseGallery />
      <Articles />
      <ContactCTA />
      <WhatsAppFloat />
    </main>
  )
}
