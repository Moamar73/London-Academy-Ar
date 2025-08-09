import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Award, Globe, Target, Eye, Heart } from "lucide-react"

export const metadata: Metadata = {
  title: "من نحن | أكاديمية لندن للإعلام والعلاقات العامة",
  description: "تعرف على أكاديمية لندن للإعلام والعلاقات العامة، رؤيتنا، رسالتنا، وقيمنا في تقديم التدريب الاحترافي",
}

export default function AboutPage() {
  const stats = [
    { icon: Users, number: "500+", label: "متدرب سنوياً" },
    { icon: Globe, number: "8", label: "مدن عالمية" },
    { icon: Award, number: "15+", label: "سنة خبرة" },
    { icon: Target, number: "200+", label: "شركة ومؤسسة" },
  ]

  const values = [
    {
      icon: Award,
      title: "التميز",
      description: "نسعى لتقديم أعلى معايير الجودة في التدريب والتطوير المهني",
    },
    {
      icon: Users,
      title: "الشراكة",
      description: "نؤمن بأهمية بناء شراكات استراتيجية مع عملائنا لتحقيق النجاح المشترك",
    },
    {
      icon: Globe,
      title: "العالمية",
      description: "نقدم خدماتنا في 8 مدن عالمية لنكون قريبين من عملائنا في كل مكان",
    },
    {
      icon: Heart,
      title: "الالتزام",
      description: "نلتزم بتقديم تجربة تدريبية استثنائية تلبي احتياجات وتطلعات المتدربين",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20 relative overflow-hidden">
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-20 h-20 bg-royal-400/10 rounded-full blur-xl animate-float-slow"></div>
          <div className="absolute bottom-20 left-10 w-16 h-16 bg-crimson-400/10 rounded-full blur-lg animate-float-medium"></div>
          <div className="absolute top-1/3 left-1/4 w-12 h-12 bg-royal-300/10 rounded-full blur-md animate-float-fast"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-4xl">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">من نحن</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                أكاديمية لندن للإعلام والعلاقات العامة هي مؤسسة تدريبية رائدة تأسست لتقديم برامج تدريبية متخصصة في
                مجالات الإعلام والعلاقات العامة والتسويق في أرقى المدن العالمية
              </p>
            </div>
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/placeholder.svg?height=400&width=600&text=About+Us+Academy"
                  alt="عن أكاديمية لندن"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-royal-400/30 to-crimson-400/30 rounded-2xl blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <IconComponent className="w-12 h-12 mx-auto mb-4 text-royal-500" />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Our Story */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">قصتنا</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                تأسست أكاديمية لندن للإعلام والعلاقات العامة عام 2009 برؤية واضحة: تقديم تدريب عالي الجودة في مجالات
                الإعلام والعلاقات العامة للمهنيين العرب في أرقى المدن العالمية.
              </p>
              <p>
                بدأنا رحلتنا في لندن، ثم توسعنا لنصل إلى 8 مدن عالمية، حيث قدمنا أكثر من 500 دورة تدريبية لأكثر من 7500
                متدرب من مختلف أنحاء العالم العربي.
              </p>
              <p>
                اليوم، نفخر بكوننا الخيار الأول للمؤسسات والأفراد الساعين للتميز في مجالات الإعلام والعلاقات العامة
                والتسويق.
              </p>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="space-y-8">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-6 h-6 text-royal-500" />
                  رؤيتنا
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  أن نكون الأكاديمية الرائدة عالمياً في تقديم برامج التدريب المتخصصة في الإعلام والعلاقات العامة، ونساهم
                  في بناء جيل من المهنيين المتميزين القادرين على قيادة التغيير في مؤسساتهم ومجتمعاتهم.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-6 h-6 text-royal-500" />
                  رسالتنا
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  نقدم برامج تدريبية متميزة ومبتكرة في مجالات الإعلام والعلاقات العامة والتسويق، من خلال خبراء دوليين
                  معتمدين، في بيئة تعليمية محفزة تجمع بين النظرية والتطبيق العملي.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">قيمنا</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <Card
                  key={index}
                  className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <CardContent className="p-6">
                    <IconComponent className="w-12 h-12 mx-auto mb-4 text-royal-500" />
                    <h3 className="font-bold text-lg text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Why Choose Us */}
        <Card className="bg-gradient-to-br from-royal-500 to-crimson-500 text-white border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">لماذا تختار أكاديمية لندن؟</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div>
                <h3 className="font-bold text-xl mb-3">خبراء دوليون</h3>
                <p className="text-white/90">مدربون معتمدون من أفضل الجامعات والمؤسسات العالمية</p>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-3">مدن عالمية</h3>
                <p className="text-white/90">دورات في 8 مدن عالمية مختارة بعناية لتوفير تجربة استثنائية</p>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-3">شهادات معتمدة</h3>
                <p className="text-white/90">شهادات معتمدة دولياً تعزز من مسيرتك المهنية</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
