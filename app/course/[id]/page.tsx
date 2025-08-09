import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  Calendar,
  Users,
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
} from "lucide-react"
import Link from "next/link"

// Mock data - في التطبيق الحقيقي ستأتي من قاعدة البيانات
const courseData = {
  1: {
    id: 1,
    name: "إدارة التواصل المؤسسي المتقدم",
    section: "التواصل المؤسسي",
    city: "لندن",
    price: "£2,500",
    duration: "5 أيام",
    nextDate: "15 يناير 2025",
    participants: 25,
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
    ],
  },
}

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
  const course = courseData[Number.parseInt(params.id) as keyof typeof courseData]

  if (!course) {
    return {
      title: "الدورة غير موجودة | أكاديمية لندن",
    }
  }

  return {
    title: `${course.name} | أكاديمية لندن للإعلام والعلاقات العامة`,
    description: course.description,
    keywords: `${course.name}, ${course.section}, دورة تدريبية, أكاديمية لندن, ${course.city}`,
    openGraph: {
      title: course.name,
      description: course.description,
      type: "article",
      locale: "ar_SA",
    },
    alternates: {
      canonical: `https://london-academy.com/event/${course.id}`,
    },
    other: {
      "article:author": course.instructor.name,
      "article:section": course.section,
      "course:duration": course.duration,
      "course:price": course.price,
      "course:location": course.city,
    },
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = courseData[Number.parseInt(params.id) as keyof typeof courseData]
  const availableDates = getNext8Mondays()

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">الدورة غير موجودة</h1>
          <Link href="/courses">
            <Button className="bg-royal-500 hover:bg-royal-600">العودة إلى الدورات</Button>
          </Link>
        </div>
      </div>
    )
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: {
      "@type": "Organization",
      name: "أكاديمية لندن للإعلام والعلاقات العامة",
      url: "https://london-academy.com",
    },
    instructor: {
      "@type": "Person",
      name: course.instructor.name,
      jobTitle: course.instructor.title,
    },
    courseCode: course.id.toString(),
    educationalLevel: "Professional",
    timeRequired: course.duration,
    coursePrerequisites: "لا توجد متطلبات مسبقة",
    offers: {
      "@type": "Offer",
      price: course.price.replace(/[^\d]/g, ""),
      priceCurrency: course.price.includes("£") ? "GBP" : course.price.includes("$") ? "USD" : "EUR",
      availability: "https://schema.org/InStock",
    },
    location: {
      "@type": "Place",
      name: course.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: course.city,
      },
    },
    startDate: course.nextDate,
    endDate: course.nextDate,
    inLanguage: "ar",
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className={`${getSectionColor(course.section)} mb-4`}>{course.section}</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">{course.name}</h1>
              <p className="text-xl text-gray-200 mb-8">{course.description}</p>

              <div className="grid md:grid-cols-4 gap-6 mb-8">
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
                  <div className="font-semibold">مدن متعددة</div>
                  <div className="text-sm text-gray-300">المواقع</div>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 text-royal-300" />
                  <div className="font-semibold">{course.participants}</div>
                  <div className="text-sm text-gray-300">متدرب</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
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
                    {course.importance.map((item, index) => (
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
                    {course.objectives.map((objective, index) => (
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
                    {course.outcomes.map((outcome, index) => (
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
                    {course.modules.map((module, index) => (
                      <div key={index} className="border-r-4 border-royal-500 pr-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg">{module.title}</h3>
                          <Badge variant="outline">{module.duration}</Badge>
                        </div>
                        <ul className="space-y-1 text-gray-600">
                          {module.topics.map((topic, topicIndex) => (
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
                    {course.services.map((service, index) => (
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

              {/* FAQ */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>الأسئلة الشائعة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {course.faq.map((item, index) => (
                      <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                        <h4 className="font-semibold text-gray-900 mb-2">{item.question}</h4>
                        <p className="text-gray-600">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Fixed positioning removed */}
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
                      {course.includes.map((item, index) => (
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
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
