import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowLeft, Clock } from "lucide-react"
import Link from "next/link"

const articles = [
  {
    id: 1,
    title: "أهمية التواصل المؤسسي في عصر الرقمنة",
    excerpt: "كيف تطورت استراتيجيات التواصل المؤسسي مع التحول الرقمي وما هي أفضل الممارسات الحديثة",
    image: "/placeholder.svg?height=250&width=400",
    author: "د. أحمد المنصوري",
    date: "15 ديسمبر 2024",
    readTime: "5 دقائق",
    category: "التواصل المؤسسي",
  },
  {
    id: 2,
    title: "دور الذكاء الاصطناعي في العلاقات العامة",
    excerpt: "استكشاف تطبيقات الذكاء الاصطناعي في مجال العلاقات العامة وتأثيرها على المستقبل",
    image: "/placeholder.svg?height=250&width=400",
    author: "سارة الزهراني",
    date: "12 ديسمبر 2024",
    readTime: "7 دقائق",
    category: "الذكاء الاصطناعي",
  },
  {
    id: 3,
    title: "فن الاتكيت في بيئة العمل الحديثة",
    excerpt: "القواعد الأساسية للاتكيت المهني وكيفية تطبيقها في بيئات العمل المختلطة والافتراضية",
    image: "/placeholder.svg?height=250&width=400",
    author: "ليلى الفارسي",
    date: "10 ديسمبر 2024",
    readTime: "4 دقائق",
    category: "المراسم والاتكيت",
  },
]

export default function Articles() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-20 w-72 h-72 bg-emerald-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">أحدث المقالات والأخبار</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            اطلع على آخر المقالات والأخبار في مجال الإعلام والعلاقات العامة من خبرائنا
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {articles.map((article) => (
            <Card
              key={article.id}
              className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/90 backdrop-blur-sm overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {article.category}
                  </span>
                </div>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors leading-tight">
                  {article.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{article.excerpt}</p>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-emerald-50 group-hover:border-emerald-300 bg-transparent"
                >
                  <Link href={`/articles/${article.id}`} className="flex items-center gap-2">
                    اقرأ المقال
                    <ArrowLeft className="w-3 h-3" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-4 text-lg border-emerald-300 text-emerald-700 hover:bg-emerald-50 bg-transparent"
          >
            <Link href="/articles" className="flex items-center gap-2">
              عرض جميع المقالات
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
