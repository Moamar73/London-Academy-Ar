import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  Calendar,
  Clock,
  Star,
  CheckCircle,
  Award,
  Globe,
  Phone,
  Mail,
  Target,
  TrendingUp,
  Gift,
  BookOpen,
  Lightbulb,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

// Mock data - في التطبيق الحقيقي ستأتي من قاعدة البيانات
const courseData: Record<number, any> = {
  1: {
    id: 1,
    name: "إدارة التواصل المؤسسي المتقدم",
    section: "التواصل المؤسسي",
    city: "لندن",
    price: "£2,500",
    duration: "أسبوع تدريبي",
    nextDate: "تواريخ متعددة",
    participants: "مدن متعددة",
    language: "العربية والإنجليزية",
    description:
      "دورة شاملة في إدارة التواصل المؤسسي تهدف إلى تطوير مهارات المشاركين في بناء استراتيجيات التواصل الفعالة داخل المؤسسات وخارجها.",
    importance: [
      "تطوير مهارات التواصل الاستراتيجي للمؤسسات",
      "فهم أحدث اتجاهات التواصل في العصر الرقمي",
      "بناء علاقات قوية مع الجمهور المستهدف",
      "إدارة السمعة المؤسسية بفعالية",
      "تحسين الصورة الذهنية للمؤسسة",
    ],
    outcomes: [
      "القدرة على وضع استراتيجيات تواصل شاملة",
      "إتقان استخدام أدوات التواصل الرقمي",
      "مهارات إدارة الأزمات الإعلامية",
      "تطوير المحتوى الإعلامي المؤثر",
      "قياس وتحليل فعالية حملات التواصل",
      "بناء شبكة علاقات مهنية قوية",
    ],
    services: [
      "مواد تدريبية شاملة ومحدثة",
      "ورش عمل تطبيقية مكثفة",
      "دراسات حالة من الواقع العملي",
      "جلسات استشارية فردية",
      "شبكة تواصل مع المتدربين السابقين",
      "متابعة لمدة 3 أشهر بعد انتهاء الدورة",
      "إمكانية الوصول للمواد التدريبية لمدة سنة",
      "شهادة معتمدة دولياً",
    ],
    objectives: [
      "فهم أسس التواصل المؤسسي الحديث",
      "تطوير استراتيجيات التواصل الداخلي والخارجي",
      "إدارة الأزمات الإعلامية بفعالية",
      "استخدام وسائل التواصل الاجتماعي في التواصل المؤسسي",
      "قياس فعالية حملات التواصل",
    ],
    modules: [
      {
        title: "مقدمة في التواصل المؤسسي",
        duration: "يوم واحد",
        topics: ["تعريف التواصل المؤسسي", "أهمية التواصل في المؤسسات", "أنواع التواصل المؤسسي"],
      },
      {
        title: "استراتيجيات التواصل",
        duration: "يوم واحد",
        topics: ["بناء استراتيجية التواصل", "تحديد الجمهور المستهدف", "اختيار القنوات المناسبة"],
      },
      {
        title: "التواصل الرقمي",
        duration: "يوم واحد",
        topics: ["وسائل التواصل الاجتماعي", "المحتوى الرقمي", "إدارة السمعة الإلكترونية"],
      },
      {
        title: "إدارة الأزمات",
        duration: "يوم واحد",
        topics: ["التخطيط للأزمات", "التواصل أثناء الأزمة", "استعادة السمعة"],
      },
      {
        title: "القياس والتقييم",
        duration: "يوم واحد",
        topics: ["مؤشرات الأداء", "أدوات القياس", "تحليل النتائج"],
      },
    ],
    instructor: {
      name: "د. أحمد المنصوري",
      title: "خبير التواصل المؤسسي",
      experience: "15 سنة خبرة في مجال التواصل المؤسسي",
      image: "/placeholder.svg?height=200&width=200",
    },
    certificate: "شهادة معتمدة من أكاديمية لندن للإعلام والعلاقات العامة",
    venue: "فندق هيلتون لندن - قاعة المؤتمرات الرئيسية",
    includes: [
      "المواد التدريبية",
      "وجبات الإفطار والغداء",
      "استراحات القهوة",
      "شهادة الحضور",
      "متابعة لمدة 3 أشهر بعد الدورة",
    ],
    faq: [
      {
        question: "ما هي متطلبات الحضور؟",
        answer: "لا توجد متطلبات مسبقة، الدورة مناسبة لجميع المستويات",
      },
      {
        question: "هل تشمل الدورة شهادة؟",
        answer: "نعم، ستحصل على شهادة معتمدة من أكاديمية لندن",
      },
      {
        question: "ما هي لغة التدريب؟",
        answer: "التدريب باللغة العربية مع مراجع باللغة الإنجليزية",
      },
      {
        question: "كم تبلغ مدة الدورة؟",
        answer: "أسبوع تدريبي كامل (5 أيام) بواقع 8 ساعات يومياً",
      },
      {
        question: "هل يمكن الحصول على خصم للمجموعات؟",
        answer: "نعم، نقدم خصومات خاصة للمجموعات من 3 أشخاص فأكثر",
      },
    ],
  },
  2: {
    id: 2,
    name: "أصول المراسم والبروتوكول الدبلوماسي",
    section: "المراسم والاتكيت",
    city: "دبي",
    price: "$2,200",
    duration: "أسبوع تدريبي",
    nextDate: "تواريخ متعددة",
    participants: "مدن متعددة",
    language: "العربية",
    description:
      "دورة متخصصة في أصول المراسم والبروتوكول الدبلوماسي تهدف إلى إكساب المشاركين المهارات اللازمة للتعامل مع المناسبات الرسمية والدبلوماسية.",
    importance: [
      "فهم أصول المراسم الدبلوماسية",
      "إتقان قواعد الاتكيت الدولي",
      "التعامل مع الشخصيات الرفيعة المستوى",
      "تنظيم المناسبات الرسمية",
      "إدارة البروتوكول في المؤتمرات",
    ],
    outcomes: [
      "إتقان قواعد المراسم الدبلوماسية",
      "القدرة على تنظيم المناسبات الرسمية",
      "مهارات التعامل مع كبار الشخصيات",
      "فهم البروتوكول الدولي",
      "إدارة الضيافة الرسمية",
    ],
    services: ["مواد تدريبية متخصصة", "تطبيقات عملية", "زيارات ميدانية", "شهادة معتمدة", "متابعة مستمرة"],
    objectives: ["تعلم أصول المراسم", "فهم البروتوكول الدبلوماسي", "إتقان الاتكيت الدولي", "تنظيم المناسبات الرسمية"],
    modules: [
      {
        title: "أساسيات المراسم",
        duration: "يوم واحد",
        topics: ["تعريف المراسم", "أنواع المراسم", "القواعد الأساسية"],
      },
      {
        title: "البروتوكول الدبلوماسي",
        duration: "يوم واحد",
        topics: ["قواعد البروتوكول", "الأولويات", "المراسلات الرسمية"],
      },
    ],
    instructor: {
      name: "د. فاطمة الزهراني",
      title: "خبيرة المراسم والبروتوكول",
      experience: "12 سنة خبرة في المراسم الدبلوماسية",
      image: "/placeholder.svg?height=200&width=200",
    },
    certificate: "شهادة معتمدة من أكاديمية لندن للإعلام والعلاقات العامة",
    venue: "فندق برج العرب - قاعة الماس",
    includes: [
      "المواد التدريبية",
      "وجبات الإفطار والغداء",
      "استراحات القهوة",
      "شهادة الحضور",
      "متابعة لمدة 3 أشهر بعد الدورة",
    ],
    faq: [
      {
        question: "ما هي متطلبات الحضور؟",
        answer: "يفضل وجود خبرة في العمل الإداري أو الدبلوماسي",
      },
      {
        question: "هل تشمل الدورة شهادة؟",
        answer: "نعم، ستحصل على شهادة معتمدة من أكاديمية لندن",
      },
    ],
  },
}

// Related courses data
const relatedCourses = [
  {
    id: 7,
    name: "إدارة الأزمات الإعلامية والتواصل في الأزمات",
    section: "التواصل المؤسسي",
    city: "مدريد",
    price: "€2,200",
    image: "/placeholder.svg?height=150&width=250&text=Crisis+Management",
  },
  {
    id: 9,
    name: "استراتيجيات التسويق الرقمي المتقدم",
    section: "التواصل المؤسسي",
    city: "لندن",
    price: "£2,400",
    image: "/placeholder.svg?height=150&width=250&text=Digital+Marketing",
  },
  {
    id: 11,
    name: "العلاقات العامة الرقمية",
    section: "التواصل المؤسسي",
    city: "دبي",
    price: "$2,300",
    image: "/placeholder.svg?height=150&width=250&text=Digital+PR",
  },
  {
    id: 12,
    name: "التواصل الاستراتيجي للمؤسسات",
    section: "التواصل المؤسسي",
    city: "باريس",
    price: "€2,100",
    image: "/placeholder.svg?height=150&width=250&text=Strategic+Communication",
  },
]

// Generate next 8 Mondays
function getNext8Mondays() {
  const mondays = []
  const today = new Date()
  const daysUntilMonday = (1 + 7 - today.getDay()) % 7 || 7
  const nextMonday = new Date(today.getTime() + daysUntilMonday * 24 * 60 * 60 * 1000)

  for (let i = 0; i < 8; i++) {
    const monday = new Date(nextMonday.getTime() + i * 7 * 24 * 60 * 60 * 1000)
    mondays.push({
      value: monday.toISOString().split("T")[0],
      label: monday.toLocaleDateString("ar-SA", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    })
  }
  return mondays
}

const cities = ["لندن", "دبي", "اسطنبول", "باريس", "روما", "برشلونة", "مدريد", "البندقية"]

interface CoursePageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const courseId = Number.parseInt(params.id)
  const course = courseData[courseId]

  if (!course) {
    return {
      title: "الدورة غير موجودة | أكاديمية لندن",
    }
  }

  return {
    title: `${course.name} في ${course.city} | أكاديمية لندن للإعلام والعلاقات العامة`,
    description: `${course.description} - دورة تدريبية احترافية في ${course.city} مع شهادة معتمدة دولياً. سجل الآن!`,
    keywords: `${course.name}, ${course.section}, دورة تدريبية, أكاديمية لندن, ${course.city}, شهادة معتمدة, تدريب احترافي`,
    authors: [{ name: course.instructor.name }],
    openGraph: {
      title: `${course.name} في ${course.city}`,
      description: course.description,
      type: "article",
      locale: "ar_SA",
      siteName: "أكاديمية لندن للإعلام والعلاقات العامة",
      images: [
        {
          url: `/placeholder.svg?height=630&width=1200&text=${encodeURIComponent(course.name)}`,
          width: 1200,
          height: 630,
          alt: course.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${course.name} في ${course.city}`,
      description: course.description,
    },
    alternates: {
      canonical: `https://london-academy.com/event/${course.id}`,
    },
  }
}

export default function EventPage({ params }: CoursePageProps) {
  const courseId = Number.parseInt(params.id)
  const course = courseData[courseId]
  const availableDates = getNext8Mondays()

  if (!course) {
    notFound()
  }

  const getSectionColor = (section: string) => {
    switch (section) {
      case "التواصل المؤسسي":
        return "bg-royal-100 text-royal-700"
      case "المراسم والاتكيت":
        return "bg-crimson-100 text-crimson-700"
      case "الإدارة الإعلامية":
        return "bg-navy-100 text-navy-700"
      case "التسويق والعلامة التجارية":
        return "bg-royal-100 text-royal-700"
      case "الذكاء الاصطناعي":
        return "bg-navy-100 text-navy-700"
      case "التصميم والمونتاج":
        return "bg-crimson-100 text-crimson-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  // Enhanced JSON-LD for better SEO and Featured Snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: {
      "@type": "EducationalOrganization",
      name: "أكاديمية لندن للإعلام والعلاقات العامة",
      url: "https://london-academy.com",
      logo: "https://london-academy.com/logo.png",
      address: {
        "@type": "PostalAddress",
        addressCountry: "GB",
        addressLocality: "London",
        streetAddress: "123 Oxford Street",
      },
    },
    instructor: {
      "@type": "Person",
      name: course.instructor.name,
      jobTitle: course.instructor.title,
      worksFor: {
        "@type": "Organization",
        name: "أكاديمية لندن للإعلام والعلاقات العامة",
      },
    },
    courseCode: `LA-${course.id}`,
    educationalLevel: "Professional",
    timeRequired: course.duration,
    coursePrerequisites: "لا توجد متطلبات مسبقة",
    inLanguage: "ar",
    availableLanguage: ["ar", "en"],
    offers: {
      "@type": "Offer",
      price: course.price.replace(/[^\d]/g, ""),
      priceCurrency: course.price.includes("£") ? "GBP" : course.price.includes("$") ? "USD" : "EUR",
      availability: "https://schema.org/InStock",
      validFrom: new Date().toISOString(),
      category: course.section,
    },
    location: {
      "@type": "Place",
      name: course.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: course.city,
        addressCountry: course.city === "لندن" ? "GB" : course.city === "دبي" ? "AE" : "EU",
      },
    },
    startDate: availableDates[0]?.value,
    endDate: availableDates[0]?.value,
    duration: "P5D",
    courseMode: "Blended",
    educationalCredentialAwarded: course.certificate,
    teaches: course.objectives,
    syllabusSections: course.modules.map((module: any) => ({
      "@type": "Syllabus",
      name: module.title,
      timeRequired: module.duration,
      description: module.topics.join(", "),
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
    review: [
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: "أحمد محمد",
        },
        reviewBody: "دورة ممتازة ومفيدة جداً، المدرب محترف والمحتوى عملي",
      },
    ],
  }

  // FAQ JSON-LD for Featured Snippets
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: course.faq.map((item: any) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
        {/* Enhanced Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-24 h-24 bg-gradient-to-br from-royal-200/10 to-royal-300/5 rounded-full blur-2xl animate-float-slow shadow-lg"></div>
          <div className="absolute bottom-20 left-10 w-20 h-20 bg-gradient-to-br from-crimson-200/10 to-crimson-300/5 rounded-full blur-xl animate-float-medium shadow-md"></div>
          <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-gradient-to-br from-royal-300/8 to-royal-400/3 rounded-full blur-lg animate-float-fast shadow-sm"></div>
          <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-gradient-to-br from-crimson-300/8 to-crimson-400/3 rounded-full blur-2xl animate-float-slow shadow-lg"></div>
          <div className="absolute top-2/3 right-1/4 w-18 h-18 bg-gradient-to-br from-royal-200/8 to-royal-300/4 rounded-full blur-md animate-float-medium shadow-md"></div>
          <div className="absolute top-1/4 right-1/2 w-14 h-14 bg-gradient-to-br from-crimson-200/6 to-crimson-300/3 rounded-full blur-lg animate-float-fast shadow-sm"></div>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className={`${getSectionColor(course.section)} mb-4`}>{course.section}</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">{course.name}</h1>
              <p className="text-xl text-gray-200 mb-8">{course.description}</p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <Calendar className="w-8 h-8 mx-auto mb-2 text-royal-300" />
                  <div className="font-semibold">تواريخ متعددة</div>
                  <div className="text-sm text-gray-300">التواريخ</div>
                </div>
                <div className="text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-royal-300" />
                  <div className="font-semibold">أسبوع تدريبي</div>
                  <div className="text-sm text-gray-300">المدة</div>
                </div>
                <div className="text-center">
                  <MapPin className="w-8 h-8 mx-auto mb-2 text-royal-300" />
                  <div className="font-semibold">{course.city}</div>
                  <div className="text-sm text-gray-300">المدينة</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Course Importance */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-6 h-6 text-royal-500" />
                    أهمية الدورة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    في عالم الأعمال اليوم، يعتبر التواصل المؤسسي الفعال أحد أهم العوامل المحددة لنجاح أي مؤسسة. هذه
                    الدورة تزودك بالمهارات والأدوات اللازمة لتطوير استراتيجيات تواصل مؤثرة.
                  </p>
                  <ul className="space-y-3">
                    {course.importance.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-royal-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Course Objectives */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-6 h-6 text-royal-500" />
                    أهداف الدورة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {course.objectives.map((objective: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-royal-500 mt-0.5 flex-shrink-0" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Course Outcomes */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-royal-500" />
                    مخرجات الدورة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 leading-relaxed">بعد إتمام هذه الدورة بنجاح، ستكون قادراً على:</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {course.outcomes.map((outcome: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-royal-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Course Modules */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-royal-500" />
                    محاور الدورة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {course.modules.map((module: any, index: number) => (
                      <div key={index} className="border-r-4 border-royal-500 pr-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg">{module.title}</h3>
                          <Badge variant="outline">{module.duration}</Badge>
                        </div>
                        <ul className="space-y-1 text-gray-600">
                          {module.topics.map((topic: string, topicIndex: number) => (
                            <li key={topicIndex} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-royal-400 rounded-full"></div>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Services */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="w-6 h-6 text-royal-500" />
                    الخدمات المرافقة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    نحرص على تقديم تجربة تدريبية شاملة تتضمن مجموعة من الخدمات المتميزة:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {course.services.map((service: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-royal-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{service}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Instructor */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>المدرب</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <img
                      src={course.instructor.image || "/placeholder.svg"}
                      alt={course.instructor.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-lg">{course.instructor.name}</h3>
                      <p className="text-royal-600 font-medium">{course.instructor.title}</p>
                      <p className="text-gray-600 mt-1">{course.instructor.experience}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ - Enhanced for Featured Snippets */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>الأسئلة الشائعة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {course.faq.map((item: any, index: number) => (
                      <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                        <h3 className="font-semibold text-gray-900 mb-3 text-lg">{item.question}</h3>
                        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {/* Booking Form */}
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>حجز الدورة</CardTitle>
                      <div className="text-2xl font-bold text-royal-600">{course.price}</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">اختر التاريخ</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر تاريخ الدورة" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableDates.map((date) => (
                              <SelectItem key={date.value} value={date.value}>
                                {date.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">اختر المدينة</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر المدينة" />
                          </SelectTrigger>
                          <SelectContent>
                            {cities.map((city) => (
                              <SelectItem key={city} value={city}>
                                {city}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">الاسم *</label>
                        <Input placeholder="أدخل اسمك الكامل" required />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني *</label>
                        <Input type="email" placeholder="your@email.com" required />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف *</label>
                        <Input type="tel" placeholder="+966 50 123 4567" required />
                      </div>

                      <Button className="w-full bg-crimson-500 hover:bg-crimson-600 text-white py-3 text-lg">
                        احجز الآن
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Course Info */}
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>معلومات الدورة</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-royal-500" />
                      <div>
                        <div className="font-medium">لغة التدريب</div>
                        <div className="text-sm text-gray-600">{course.language}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-royal-500" />
                      <div>
                        <div className="font-medium">مكان الانعقاد</div>
                        <div className="text-sm text-gray-600">{course.venue}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-royal-500" />
                      <div>
                        <div className="font-medium">الشهادة</div>
                        <div className="text-sm text-gray-600">{course.certificate}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* What's Included */}
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>تشمل الدورة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {course.includes.map((item: string, index: number) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-royal-500" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Contact */}
                <Card className="bg-gradient-to-br from-royal-500 to-crimson-500 text-white border-0">
                  <CardHeader>
                    <CardTitle>هل تحتاج مساعدة؟</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5" />
                      <span>+44 20 7123 4567</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5" />
                      <span>info@london-academy.com</span>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full border-white/30 text-white hover:bg-white/10 bg-transparent"
                    >
                      تواصل معنا
                    </Button>
                  </CardContent>
                </Card>

                {/* Related Courses - Enhanced */}
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-royal-500" />
                      دورات ذات صلة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {relatedCourses.map((relatedCourse) => (
                        <Link key={relatedCourse.id} href={`/event/${relatedCourse.id}`}>
                          <div className="group cursor-pointer border rounded-lg p-3 hover:shadow-md transition-all duration-300 hover:border-royal-300">
                            <div className="flex gap-3">
                              <img
                                src={relatedCourse.image || "/placeholder.svg"}
                                alt={relatedCourse.name}
                                className="w-16 h-12 object-cover rounded flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-gray-900 group-hover:text-royal-600 transition-colors text-sm leading-tight mb-2 line-clamp-2">
                                  {relatedCourse.name}
                                </h4>
                                <div className="flex items-center justify-between text-xs text-gray-500">
                                  <div className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    <span>{relatedCourse.city}</span>
                                  </div>
                                  <span className="font-medium text-royal-600">{relatedCourse.price}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Link
                          href={`/courses?section=${encodeURIComponent(course.section)}`}
                          className="flex items-center gap-2"
                        >
                          عرض جميع دورات {course.section}
                          <ArrowLeft className="w-3 h-3" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
