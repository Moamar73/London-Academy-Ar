import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Calendar, MapPin, Plane } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "المدن | أكاديمية لندن للإعلام والعلاقات العامة",
  description: "اكتشف المدن العالمية الثمان التي تقدم فيها أكاديمية لندن دوراتها التدريبية المتميزة",
}

const cities = [
  {
    name: "لندن",
    country: "المملكة المتحدة",
    image: "/placeholder.svg?height=400&width=600&text=London",
    timezone: "GMT",
    nextCourse: "15 يناير 2025",
    description: "العاصمة البريطانية ومركز الأعمال والثقافة العالمية",
    highlights: ["مدينة الضباب التاريخية", "مركز الإعلام العالمي", "جامعات عريقة"],
    venue: "فندق هيلتون لندن - قاعة المؤتمرات",
    courses: 12,
  },
  {
    name: "دبي",
    country: "الإمارات العربية المتحدة",
    image: "/placeholder.svg?height=400&width=600&text=Dubai",
    timezone: "GST",
    nextCourse: "22 يناير 2025",
    description: "مدينة المستقبل ومركز الأعمال في الشرق الأوسط",
    highlights: ["مدينة الابتكار", "مركز التجارة العالمي", "بوابة الشرق والغرب"],
    venue: "فندق برج العرب - قاعة الماس",
    courses: 10,
  },
  {
    name: "اسطنبول",
    country: "تركيا",
    image: "/placeholder.svg?height=400&width=600&text=Istanbul",
    timezone: "TRT",
    nextCourse: "29 يناير 2025",
    description: "المدينة التي تربط بين قارتين وحضارتين",
    highlights: ["جسر بين الشرق والغرب", "تاريخ عريق", "ثقافة متنوعة"],
    venue: "فندق فور سيزونز البوسفور",
    courses: 8,
  },
  {
    name: "باريس",
    country: "فرنسا",
    image: "/placeholder.svg?height=400&width=600&text=Paris",
    timezone: "CET",
    nextCourse: "5 فبراير 2025",
    description: "مدينة النور وعاصمة الثقافة والفنون",
    highlights: ["عاصمة الموضة", "مركز الثقافة الأوروبية", "مدينة الرومانسية"],
    venue: "فندق لو موريس - الصالون الذهبي",
    courses: 9,
  },
  {
    name: "روما",
    country: "إيطاليا",
    image: "/placeholder.svg?height=400&width=600&text=Rome",
    timezone: "CET",
    nextCourse: "12 فبراير 2025",
    description: "المدينة الخالدة وعاصمة الإمبراطورية الرومانية",
    highlights: ["التاريخ العريق", "الفن والعمارة", "مهد الحضارة الغربية"],
    venue: "فندق هاسلر روما - قاعة الإمبراطور",
    courses: 7,
  },
  {
    name: "برشلونة",
    country: "إسبانيا",
    image: "/placeholder.svg?height=400&width=600&text=Barcelona",
    timezone: "CET",
    nextCourse: "19 فبراير 2025",
    description: "مدينة الفن المعماري والثقافة الكاتالونية",
    highlights: ["عمارة غاودي", "الثقافة المتوسطية", "الابتكار والتصميم"],
    venue: "فندق ماندارين أورينتال - قاعة البحر المتوسط",
    courses: 6,
  },
  {
    name: "مدريد",
    country: "إسبانيا",
    image: "/placeholder.svg?height=400&width=600&text=Madrid",
    timezone: "CET",
    nextCourse: "26 فبراير 2025",
    description: "العاصمة الإسبانية ومركز الثقافة الأيبيرية",
    highlights: ["العاصمة الملكية", "المتاحف العالمية", "الحياة الليلية النابضة"],
    venue: "فندق ريتز مدريد - القاعة الملكية",
    courses: 5,
  },
  {
    name: "البندقية",
    country: "إيطاليا",
    image: "/placeholder.svg?height=400&width=600&text=Venice",
    timezone: "CET",
    nextCourse: "5 مارس 2025",
    description: "مدينة القنوات المائية والجمال الأسطوري",
    highlights: ["المدينة العائمة", "الفن الإيطالي", "الرومانسية الخالدة"],
    venue: "فندق دانييلي - قاعة دوجي",
    courses: 4,
  },
]

export default function CitiesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Plane className="w-16 h-16 mx-auto mb-6 text-royal-300" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">مدننا حول العالم</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              اكتشف المدن العالمية الثمان المختارة بعناية لتقديم تجربة تدريبية استثنائية تجمع بين التعلم والثقافة
              والجمال
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Cities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {cities.map((city, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/90 backdrop-blur-sm overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={city.image || "/placeholder.svg"}
                  alt={`${city.name} - ${city.country}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">{city.name}</h3>
                  <p className="text-sm opacity-90">{city.country}</p>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-royal-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {city.courses} دورات
                  </div>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                <p className="text-gray-600 leading-relaxed">{city.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">مميزات المدينة:</h4>
                  <div className="flex flex-wrap gap-2">
                    {city.highlights.map((highlight, highlightIndex) => (
                      <span key={highlightIndex} className="px-3 py-1 bg-royal-100 text-royal-700 rounded-full text-sm">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-royal-500" />
                    <span>التوقيت: {city.timezone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-royal-500" />
                    <span>الدورة القادمة: {city.nextCourse}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-royal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">{city.venue}</span>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <Button className="w-full bg-royal-500 hover:bg-royal-600">
                    <Link href={`/courses?city=${encodeURIComponent(city.name)}`}>عرض الدورات في {city.name}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why These Cities */}
        <Card className="mt-16 bg-gradient-to-br from-royal-500 to-crimson-500 text-white border-0">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold text-center mb-8">لماذا اخترنا هذه المدن؟</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3">مواقع استراتيجية</h3>
                <p className="text-white/90">مدن عالمية مختارة بعناية لتكون مراكز للثقافة والأعمال والتعليم</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plane className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3">سهولة الوصول</h3>
                <p className="text-white/90">مطارات دولية رئيسية مع رحلات مباشرة من معظم المدن العربية</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3">بيئة مثالية</h3>
                <p className="text-white/90">أجواء محفزة للتعلم مع إمكانية الاستفادة من الثقافة المحلية</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
