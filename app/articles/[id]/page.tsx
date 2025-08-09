import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Clock, ArrowLeft, Share2, BookOpen } from "lucide-react"
import Link from "next/link"

// Mock data - في التطبيق الحقيقي ستأتي من قاعدة البيانات
const articlesData = {
  1: {
    id: 1,
    title: "أهمية التواصل المؤسسي في عصر الرقمنة",
    excerpt:
      "كيف تطورت استراتيجيات التواصل المؤسسي مع التحول الرقمي وما هي أفضل الممارسات الحديثة لبناء علاقات قوية مع الجمهور",
    content: `
      <p>في عصر التحول الرقمي الذي نعيشه اليوم، أصبح التواصل المؤسسي أكثر أهمية من أي وقت مضى. لم تعد الشركات والمؤسسات قادرة على الاعتماد على الطرق التقليدية في التواصل مع جمهورها، بل باتت مضطرة لتبني استراتيجيات رقمية متطورة تواكب التطورات التكنولوجية المتسارعة.</p>

      <h2>التحديات الجديدة في التواصل المؤسسي</h2>
      <p>مع انتشار وسائل التواصل الاجتماعي والمنصات الرقمية، واجهت المؤسسات تحديات جديدة في إدارة سمعتها والتواصل مع جمهورها. أصبح الجمهور أكثر تفاعلاً وقدرة على التعبير عن آرائه، مما يتطلب من المؤسسات أن تكون أكثر شفافية واستجابة.</p>

      <h2>الاستراتيجيات الحديثة للتواصل المؤسسي</h2>
      <p>تشمل الاستراتيجيات الحديثة للتواصل المؤسسي عدة عناصر أساسية:</p>
      <ul>
        <li><strong>التواصل متعدد القنوات:</strong> استخدام منصات متنوعة للوصول إلى الجمهور المستهدف</li>
        <li><strong>المحتوى التفاعلي:</strong> إنشاء محتوى يشجع على المشاركة والتفاعل</li>
        <li><strong>الاستجابة السريعة:</strong> التفاعل مع استفسارات وتعليقات الجمهور بسرعة</li>
        <li><strong>الشفافية:</strong> تقديم معلومات واضحة وصادقة حول أنشطة المؤسسة</li>
      </ul>

      <h2>دور التكنولوجيا في تطوير التواصل المؤسسي</h2>
      <p>لعبت التكنولوجيا دوراً محورياً في تطوير أساليب التواصل المؤسسي. من خلال أدوات التحليل المتقدمة، أصبح بإمكان المؤسسات فهم جمهورها بشكل أفضل وتخصيص رسائلها وفقاً لاحتياجاتهم وتفضيلاتهم.</p>

      <h2>أفضل الممارسات في التواصل المؤسسي الرقمي</h2>
      <p>لتحقيق النجاح في التواصل المؤسسي الرقمي، يجب على المؤسسات اتباع أفضل الممارسات التالية:</p>
      <ol>
        <li>وضع استراتيجية واضحة للتواصل الرقمي</li>
        <li>تدريب الفرق على استخدام الأدوات الرقمية</li>
        <li>مراقبة وقياس فعالية حملات التواصل</li>
        <li>التكيف مع التغييرات والتطورات التكنولوجية</li>
        <li>بناء علاقات طويلة المدى مع الجمهور</li>
      </ol>

      <h2>الخلاصة</h2>
      <p>إن التواصل المؤسسي في عصر الرقمنة يتطلب نهجاً شاملاً ومتكاملاً يجمع بين الاستراتيجية والتكنولوجيا والإبداع. المؤسسات التي تستطيع التكيف مع هذه التطورات وتبني أفضل الممارسات ستكون قادرة على بناء علاقات قوية ومستدامة مع جمهورها.</p>
    `,
    image: "/placeholder.svg?height=400&width=800&text=Corporate+Communication",
    author: "د. أحمد المنصوري",
    date: "15 ديسمبر 2024",
    readTime: "5 دقائق",
    category: "التواصل المؤسسي",
    tags: ["التواصل المؤسسي", "الرقمنة", "وسائل التواصل الاجتماعي", "استراتيجية"],
  },
  2: {
    id: 2,
    title: "دور الذكاء الاصطناعي في العلاقات العامة",
    excerpt: "استكشاف تطبيقات الذكاء الاصطناعي في مجال العلاقات العامة وتأثيرها على مستقبل الصناعة",
    content: `
      <p>يشهد مجال العلاقات العامة تطوراً جذرياً مع دخول تقنيات الذكاء الاصطناعي، حيث تعيد هذه التقنيات تشكيل الطريقة التي نفهم بها الجمهور ونتواصل معه ونقيس تأثير حملاتنا الإعلامية.</p>

      <h2>تطبيقات الذكاء الاصطناعي في العلاقات العامة</h2>
      <p>تتنوع تطبيقات الذكاء الاصطناعي في مجال العلاقات العامة لتشمل:</p>
      <ul>
        <li><strong>تحليل المشاعر:</strong> فهم ردود أفعال الجمهور تجاه العلامة التجارية</li>
        <li><strong>إنشاء المحتوى:</strong> كتابة البيانات الصحفية والمحتوى التسويقي</li>
        <li><strong>التنبؤ بالاتجاهات:</strong> توقع الموضوعات التي ستحظى باهتمام الجمهور</li>
        <li><strong>إدارة الأزمات:</strong> الكشف المبكر عن المشاكل المحتملة</li>
      </ul>

      <h2>فوائد استخدام الذكاء الاصطناعي</h2>
      <p>يوفر الذكاء الاصطناعي العديد من الفوائد لممارسي العلاقات العامة، منها تحسين الكفاءة، وزيادة دقة التحليل، وتوفير الوقت والجهد في المهام الروتينية.</p>

      <h2>التحديات والاعتبارات الأخلاقية</h2>
      <p>رغم الفوائد العديدة، يواجه استخدام الذكاء الاصطناعي في العلاقات العامة تحديات تتعلق بالخصوصية والشفافية والحاجة إلى الحفاظ على اللمسة الإنسانية في التواصل.</p>
    `,
    image: "/placeholder.svg?height=400&width=800&text=AI+in+PR",
    author: "سارة الزهراني",
    date: "12 ديسمبر 2024",
    readTime: "7 دقائق",
    category: "الذكاء الاصطناعي",
    tags: ["الذكاء الاصطناعي", "العلاقات العامة", "تحليل البيانات", "التكنولوجيا"],
  },
}

interface ArticlePageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = articlesData[Number.parseInt(params.id) as keyof typeof articlesData]

  if (!article) {
    return {
      title: "المقال غير موجود | أكاديمية لندن",
    }
  }

  return {
    title: `${article.title} | أكاديمية لندن للإعلام والعلاقات العامة`,
    description: article.excerpt,
    keywords: article.tags.join(", "),
    authors: [{ name: article.author }],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      locale: "ar_SA",
      images: [
        {
          url: article.image,
          width: 800,
          height: 400,
          alt: article.title,
        },
      ],
    },
    alternates: {
      canonical: `https://london-academy.com/articles/${article.id}`,
    },
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = articlesData[Number.parseInt(params.id) as keyof typeof articlesData]

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">المقال غير موجود</h1>
          <Link href="/articles">
            <Button className="bg-royal-500 hover:bg-royal-600">العودة إلى المقالات</Button>
          </Link>
        </div>
      </div>
    )
  }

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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "أكاديمية لندن للإعلام والعلاقات العامة",
      logo: {
        "@type": "ImageObject",
        url: "https://london-academy.com/logo.png",
      },
    },
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://london-academy.com/articles/${article.id}`,
    },
    articleSection: article.category,
    keywords: article.tags.join(", "),
    wordCount: article.content.replace(/<[^>]*>/g, "").split(" ").length,
    timeRequired: `PT${article.readTime.replace(" دقائق", "")}M`,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-6">
                <Badge className={getCategoryColor(article.category)}>{article.category}</Badge>
                <div className="flex items-center gap-4 text-sm text-gray-300">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">{article.title}</h1>
              <p className="text-xl text-gray-200 leading-relaxed">{article.excerpt}</p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg mb-8">
                <div className="relative overflow-hidden">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-64 md:h-80 object-cover"
                  />
                </div>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-8">
                  <div
                    className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-p:leading-relaxed prose-ul:text-gray-700 prose-ol:text-gray-700 prose-strong:text-gray-900"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                  />

                  {/* Tags */}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">الكلمات المفتاحية</h3>
                    <div className="flex flex-wrap gap-2">
                      {article.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-royal-600 border-royal-300">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Share */}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">شارك المقال</h3>
                      <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                        <Share2 className="w-4 h-4" />
                        مشاركة
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Author Info */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-royal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-royal-500" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{article.author}</h3>
                  <p className="text-gray-600 text-sm mb-4">خبير في {article.category}</p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    عرض المقالات الأخرى
                  </Button>
                </CardContent>
              </Card>

              {/* Related Articles */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-royal-500" />
                    مقالات ذات صلة
                  </h3>
                  <div className="space-y-4">
                    {Object.values(articlesData)
                      .filter((a) => a.id !== article.id)
                      .slice(0, 3)
                      .map((relatedArticle) => (
                        <Link key={relatedArticle.id} href={`/articles/${relatedArticle.id}`}>
                          <div className="group cursor-pointer">
                            <h4 className="font-medium text-gray-900 group-hover:text-royal-600 transition-colors text-sm leading-tight mb-2">
                              {relatedArticle.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Calendar className="w-3 h-3" />
                              <span>{relatedArticle.date}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="bg-gradient-to-br from-royal-500 to-crimson-500 text-white border-0">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg mb-3">اشترك في نشرتنا</h3>
                  <p className="text-white/90 text-sm mb-4">احصل على أحدث المقالات والأخبار</p>
                  <Button
                    variant="outline"
                    className="w-full border-white/30 text-white hover:bg-white/10 bg-transparent"
                  >
                    اشترك الآن
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-12 flex justify-between">
            <Link href="/articles">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <ArrowLeft className="w-4 h-4" />
                العودة إلى المقالات
              </Button>
            </Link>

            <div className="flex gap-4">
              {article.id > 1 && (
                <Link href={`/articles/${article.id - 1}`}>
                  <Button variant="outline">المقال السابق</Button>
                </Link>
              )}
              {Object.keys(articlesData).length > article.id && (
                <Link href={`/articles/${article.id + 1}`}>
                  <Button variant="outline">المقال التالي</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
