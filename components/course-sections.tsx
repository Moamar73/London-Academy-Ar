import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Crown, Megaphone, TrendingUp, Brain, Palette, ArrowLeft } from "lucide-react"
import Link from "next/link"

const courseSections = [
  {
    id: "corporate-communication",
    title: "دورات التواصل المؤسسي",
    description: "تطوير مهارات التواصل الداخلي والخارجي للمؤسسات والشركات",
    icon: Users,
    color: "from-royal-500 to-royal-600",
    courses: ["إدارة التواصل المؤسسي", "العلاقات العامة الرقمية", "إدارة الأزمات الإعلامية"],
  },
  {
    id: "protocol-etiquette",
    title: "دورات المراسم والاتكيت",
    description: "أصول المراسم والبروتوكول الدبلوماسي والاتكيت في بيئة العمل",
    icon: Crown,
    color: "from-crimson-500 to-crimson-600",
    courses: ["البروتوكول الدبلوماسي", "اتكيت الأعمال", "فن الضيافة المؤسسية"],
  },
  {
    id: "media-management",
    title: "دورات الإدارة الإعلامية",
    description: "إدارة المحتوى الإعلامي والتخطيط الاستراتيجي للحملات الإعلامية",
    icon: Megaphone,
    color: "from-navy-500 to-navy-600",
    courses: ["التخطيط الإعلامي", "إنتاج المحتوى", "إدارة المنصات الرقمية"],
  },
  {
    id: "marketing-branding",
    title: "دورات التسويق والعلامة التجارية",
    description: "بناء وتطوير العلامات التجارية واستراتيجيات التسويق الحديثة",
    icon: TrendingUp,
    color: "from-royal-600 to-crimson-500",
    courses: ["استراتيجية العلامة التجارية", "التسويق الرقمي", "تحليل السوق"],
  },
  {
    id: "artificial-intelligence",
    title: "دورات الذكاء الاصطناعي",
    description: "تطبيقات الذكاء الاصطناعي في الإعلام والتسويق والعلاقات العامة",
    icon: Brain,
    color: "from-navy-600 to-royal-500",
    courses: ["الذكاء الاصطناعي في الإعلام", "أتمتة التسويق", "تحليل البيانات"],
  },
  {
    id: "design-editing",
    title: "دورات التصميم والمونتاج",
    description: "تصميم المحتوى البصري ومونتاج الفيديو للمنصات الرقمية",
    icon: Palette,
    color: "from-crimson-600 to-navy-500",
    courses: ["التصميم الجرافيكي", "مونتاج الفيديو", "الموشن جرافيك"],
  },
]

export default function CourseSections() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-100/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-crimson-100/50 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">أقسام الأكاديمية</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            نقدم مجموعة شاملة من الدورات التدريبية المتخصصة في مختلف مجالات الإعلام والعلاقات العامة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseSections.map((section) => {
            const IconComponent = section.icon
            return (
              <Card
                key={section.id}
                className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${section.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-royal-700 transition-colors">
                    {section.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-6">
                    {section.courses.map((course, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-2 h-2 bg-royal-400 rounded-full"></div>
                        {course}
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-royal-50 group-hover:border-royal-300 bg-transparent"
                  >
                    <Link
                      href={`/courses?section=${encodeURIComponent(section.title.replace("دورات ", ""))}`}
                      className="flex items-center gap-2"
                    >
                      استعرض الدورات
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
