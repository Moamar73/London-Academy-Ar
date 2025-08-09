import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Calendar } from "lucide-react"
import Link from "next/link"

const cities = [
  {
    name: "لندن",
    country: "المملكة المتحدة",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "GMT",
    nextCourse: "15 يناير 2025",
  },
  {
    name: "دبي",
    country: "الإمارات العربية المتحدة",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "GST",
    nextCourse: "22 يناير 2025",
  },
  {
    name: "اسطنبول",
    country: "تركيا",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "TRT",
    nextCourse: "29 يناير 2025",
  },
  {
    name: "باريس",
    country: "فرنسا",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "CET",
    nextCourse: "5 فبراير 2025",
  },
  {
    name: "روما",
    country: "إيطاليا",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "CET",
    nextCourse: "12 فبراير 2025",
  },
  {
    name: "برشلونة",
    country: "إسبانيا",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "CET",
    nextCourse: "19 فبراير 2025",
  },
  {
    name: "مدريد",
    country: "إسبانيا",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "CET",
    nextCourse: "26 فبراير 2025",
  },
  {
    name: "البندقية",
    country: "إيطاليا",
    image: "/placeholder.svg?height=300&width=400",
    timezone: "CET",
    nextCourse: "5 مارس 2025",
  },
]

export default function Cities() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-slate-100 relative overflow-hidden">
      <div className="absolute top-20 right-20 w-72 h-72 bg-royal-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-crimson-200/30 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">مدن الأكاديمية حول العالم</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            نقدم دوراتنا التدريبية في 8 مدن عالمية مختارة بعناية لتوفير تجربة تعليمية استثنائية
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/90 backdrop-blur-sm overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={city.image || "/placeholder.svg"}
                  alt={`${city.name} - ${city.country}`}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{city.name}</h3>
                  <p className="text-sm opacity-90">{city.country}</p>
                </div>
              </div>

              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-royal-500" />
                  <span>التوقيت: {city.timezone}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 text-royal-500" />
                  <span>الدورة القادمة: {city.nextCourse}</span>
                </div>

                <div className="pt-2">
                  <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-royal-400 to-crimson-500 rounded-full animate-pulse"
                      style={{ width: "60%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">مقاعد محدودة متاحة</p>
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
      </div>
    </section>
  )
}
