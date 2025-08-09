"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

const allCourses = [
  {
    id: 1,
    name: "إدارة التواصل المؤسسي المتقدم",
    section: "التواصل المؤسسي",
    city: "لندن",
    price: "£2,500",
    duration: "5 أيام",
    nextDate: "15 يناير 2025",
    participants: 25,
    language: "العربية والإنجليزية",
  },
  {
    id: 2,
    name: "أصول المراسم والبروتوكول الدبلوماسي",
    section: "المراسم والاتكيت",
    city: "دبي",
    price: "$2,200",
    duration: "5 أيام",
    nextDate: "22 يناير 2025",
    participants: 30,
    language: "العربية",
  },
  {
    id: 3,
    name: "استراتيجيات الإدارة الإعلامية الحديثة",
    section: "الإدارة الإعلامية",
    city: "اسطنبول",
    price: "€2,000",
    duration: "5 أيام",
    nextDate: "29 يناير 2025",
    participants: 20,
    language: "العربية والتركية",
  },
  {
    id: 4,
    name: "بناء العلامة التجارية والتسويق الرقمي",
    section: "التسويق والعلامة التجارية",
    city: "باريس",
    price: "€2,300",
    duration: "5 أيام",
    nextDate: "5 فبراير 2025",
    participants: 35,
    language: "العربية والفرنسية",
  },
  {
    id: 5,
    name: "الذكاء الاصطناعي في الإعلام والعلاقات العامة",
    section: "الذكاء الاصطناعي",
    city: "برشلونة",
    price: "€2,400",
    duration: "5 أيام",
    nextDate: "12 فبراير 2025",
    participants: 28,
    language: "العربية والإنجليزية",
  },
  {
    id: 6,
    name: "التصميم الجرافيكي ومونتاج الفيديو",
    section: "التصميم والمونتاج",
    city: "روما",
    price: "€2,100",
    duration: "5 أيام",
    nextDate: "19 فبراير 2025",
    participants: 22,
    language: "العربية والإيطالية",
  },
  {
    id: 7,
    name: "إدارة الأزمات الإعلامية والتواصل في الأزمات",
    section: "التواصل المؤسسي",
    city: "مدريد",
    price: "€2,200",
    duration: "5 أيام",
    nextDate: "26 فبراير 2025",
    participants: 30,
    language: "العربية والإسبانية",
  },
  {
    id: 8,
    name: "فن الضيافة المؤسسية والاتكيت الدولي",
    section: "المراسم والاتكيت",
    city: "البندقية",
    price: "€2,350",
    duration: "5 أيام",
    nextDate: "5 مارس 2025",
    participants: 25,
    language: "العربية والإيطالية",
  },
  {
    id: 9,
    name: "استراتيجيات التسويق الرقمي المتقدم",
    section: "التسويق والعلامة التجارية",
    city: "لندن",
    price: "£2,400",
    duration: "5 أيام",
    nextDate: "10 مارس 2025",
    participants: 20,
    language: "العربية والإنجليزية",
  },
  {
    id: 10,
    name: "تطبيقات الذكاء الاصطناعي في التسويق",
    section: "الذكاء الاصطناعي",
    city: "دبي",
    price: "$2,600",
    duration: "5 أيام",
    nextDate: "15 مارس 2025",
    participants: 18,
    language: "العربية",
  },
]

interface CoursesTableProps {
  filters: { city: string; section: string; search: string }
}

export default function CoursesTable({ filters }: CoursesTableProps) {
  const [filteredCourses, setFilteredCourses] = useState(allCourses)

  useEffect(() => {
    let filtered = allCourses

    // Filter by city
    if (filters.city && filters.city !== "جميع المدن") {
      filtered = filtered.filter((course) => course.city === filters.city)
    }

    // Filter by section
    if (filters.section && filters.section !== "جميع الأقسام") {
      filtered = filtered.filter((course) => course.section === filters.section)
    }

    // Filter by search term
    if (filters.search) {
      filtered = filtered.filter(
        (course) =>
          course.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          course.section.toLowerCase().includes(filters.search.toLowerCase()) ||
          course.city.toLowerCase().includes(filters.search.toLowerCase()),
      )
    }

    setFilteredCourses(filtered)
  }, [filters])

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

  if (filteredCourses.length === 0) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardContent className="p-12 text-center">
          <div className="text-gray-500 text-lg">لا توجد دورات تطابق معايير البحث</div>
          <p className="text-gray-400 mt-2">جرب تغيير الفلاتر أو البحث بكلمات مختلفة</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results Count */}
      <div className="text-gray-600">
        عرض {filteredCourses.length} من أصل {allCourses.length} دورة
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-right py-4 px-6 font-bold text-gray-900">اسم الدورة</th>
                    <th className="text-right py-4 px-6 font-bold text-gray-900">القسم</th>
                    <th className="text-right py-4 px-6 font-bold text-gray-900">المدينة</th>
                    <th className="text-right py-4 px-6 font-bold text-gray-900">السعر</th>
                    <th className="text-center py-4 px-6 font-bold text-gray-900">الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{course.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>أسبوع تدريبي</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              <span>تواريخ متعددة</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={getSectionColor(course.section)}>{course.section}</Badge>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-royal-500" />
                          <span className="font-medium">{course.city}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-lg font-bold text-royal-600">{course.price}</span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <Button size="sm" className="bg-royal-500 hover:bg-royal-600">
                          <Link href={`/event/${course.id}`} className="flex items-center gap-2">
                            عرض التفاصيل
                            <ArrowLeft className="w-3 h-3" />
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{course.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className={getSectionColor(course.section)}>{course.section}</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-royal-500" />
                    <span>{course.city}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-royal-500" />
                    <span>أسبوع تدريبي</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-royal-500" />
                    <span>تواريخ متعددة</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xl font-bold text-royal-600">{course.price}</span>
                  <Button className="bg-royal-500 hover:bg-royal-600">
                    <Link href={`/event/${course.id}`} className="flex items-center gap-2">
                      عرض التفاصيل
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8">
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            السابق
          </Button>
          <Button className="bg-royal-500 hover:bg-royal-600">1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
          <Button variant="outline">التالي</Button>
        </div>
      </div>
    </div>
  )
}
