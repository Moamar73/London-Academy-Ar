import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowLeft, Clock, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export const metadata: Metadata = {
  title: "المقالات | أكاديمية لندن للإعلام والعلاقات العامة",
  description: "اطلع على أحدث المقالات والأخبار في مجال الإعلام والعلاقات العامة من خبراء أكاديمية لندن",
}

const articles = [
  {
    id: 1,
    title: "أهمية التواصل المؤسسي في عصر الرقمنة",
    excerpt:
      "كيف تطورت استراتيجيات التواصل المؤسسي مع التحول الرقمي وما هي أفضل الممارسات الحديثة لبناء علاقات قوية مع الجمهور",
    image: "/placeholder.svg?height=300&width=500&text=Corporate+Communication",
    author: "د. أحمد المنصوري",
    date: "15 ديسمبر 2024",
    readTime: "5 دقائق",
    category: "التواصل المؤسسي",
    featured: true,
  },
  {
    id: 2,
    title: "دور الذكاء الاصطناعي في العلاقات العامة",
    excerpt: "استكشاف تطبيقات الذكاء الاصطناعي في مجال العلاقات العامة وتأثيرها على مستقبل الصناعة",
    image: "/placeholder.svg?height=300&width=500&text=AI+in+PR",
    author: "سارة الزهراني",
    date: "12 ديسمبر 2024",
    readTime: "7 دقائق",
    category: "الذكاء الاصطناعي",
    featured: true,
  },
  {
    id: 3,
    title: "فن الاتكيت في بيئة العمل الحديثة",
    excerpt: "القواعد الأساسية للاتكيت المهني وكيفية تطبيقها في بيئات العمل المختلطة والافتراضية",
    image: "/placeholder.svg?height=300&width=500&text=Business+Etiquette",
    author: "ليلى الفارسي",
    date: "10 ديسمبر 2024",
    readTime: "4 دقائق",
    category: "المراسم والاتكيت",
    featured: false,
  },
  {
    id: 4,
    title: "استراتيجيات التسويق الرقمي للمؤسسات الحكومية",
    excerpt: "كيف يمكن للمؤسسات الحكومية الاستفادة من أدوات التسويق الرقمي لتحسين التواصل مع المواطنين",
    image: "/placeholder.svg?height=300&width=500&text=Digital+Marketing",
    author: "محمد العتيبي",
    date: "8 ديسمبر 2024",
    readTime: "6 دقائق",
    category: "التسويق الرقمي",
    featured: false,
  },
  {
    id: 5,
    title: "إدارة الأزمات الإعلامية في عصر وسائل التواصل الاجتماعي",
    excerpt: "التحديات الجديدة في إدارة الأزمات الإعلامية وكيفية التعامل معها بفعالية في البيئة الرقمية",
    image: "/placeholder.svg?height=300&width=500&text=Crisis+Management",
    author: "فاطمة الشامي",
    date: "5 ديسمبر 2024",
    readTime: "8 دقائق",
    category: "إدارة الأزمات",
    featured: false,
  },
  {
    id: 6,
    title: "مستقبل الإعلام في المنطقة العربية",
    excerpt: "نظرة على التطورات المتوقعة في صناعة الإعلام العربي والفرص الجديدة للمهنيين",
    image: "/placeholder.svg?height=300&width=500&text=Media+Future",
    author: "د. خالد الراشد",
    date: "3 ديسمبر 2024",
    readTime: "10 دقائق",
    category: "الإعلام",
    featured: false,
  },
]

const categories = [
  "جميع المقالات",
  "التواصل المؤسسي",
  "الذكاء الاصطناعي",
  "المراسم والاتكيت",
  "التسويق الرقمي",
  "إدارة الأزمات",
  "الإعلام",
]

const getCategoryColor = (category: string) => {
  switch (category) {
    case "التواصل المؤسسي":
      return "bg-royal-100 text-royal-700"
    case "الذكاء الاصطناعي":
      return "bg-navy-100 text-navy-700"
    case "المراسم والاتكيت":
      return "bg-crimson-100 text-crimson-700"
    case "التسويق الرقمي":
      return "bg-royal-100 text-royal-700"
    case "إدارة الأزمات":
      return "bg-crimson-100 text-crimson-700"
    case "الإعلام":
      return "bg-navy-100 text-navy-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

export default function ArticlesPage() {
  const featuredArticles = articles.filter((article) => article.featured)
  const regularArticles = articles.filter((article) => !article.featured)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">المقالات والأخبار</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              اطلع على أحدث المقالات والأخبار في مجال الإعلام والعلاقات العامة من خبراء أكاديمية لندن
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Search and Filter */}
        <div className="mb-12">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input placeholder="ابحث في المقالات..." className="pr-10" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category, index) => (
                    <Button
                      key={index}
                      variant={index === 0 ? "default" : "outline"}
                      size="sm"
                      className={index === 0 ? "bg-royal-500 hover:bg-royal-600" : ""}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">المقالات المميزة</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/90 backdrop-blur-sm overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className={getCategoryColor(article.category)}>{article.category}</Badge>
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-royal-500 text-white">مميز</Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-royal-700 transition-colors leading-tight mb-3">
                      {article.title}
                    </h3>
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
                      className="w-full group-hover:bg-royal-50 group-hover:border-royal-300 bg-transparent"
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
          </div>
        )}

        {/* Regular Articles */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">جميع المقالات</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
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
                    <Badge className={getCategoryColor(article.category)}>{article.category}</Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-royal-700 transition-colors leading-tight mb-3">
                    {article.title}
                  </h3>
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
                    className="w-full group-hover:bg-royal-50 group-hover:border-royal-300 bg-transparent"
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
        </div>

        {/* Newsletter Signup */}
        <Card className="mt-16 bg-gradient-to-br from-royal-500 to-crimson-500 text-white border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">اشترك في نشرتنا الإخبارية</h2>
            <p className="text-xl text-white/90 mb-8">
              احصل على أحدث المقالات والأخبار في مجال الإعلام والعلاقات العامة
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                placeholder="أدخل بريدك الإلكتروني"
                className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
              />
              <Button className="bg-white text-royal-600 hover:bg-gray-100">اشترك الآن</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
