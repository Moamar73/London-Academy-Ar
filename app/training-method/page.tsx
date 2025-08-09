import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Target, Award, Lightbulb, MessageSquare, CheckCircle, Star, Globe, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "أسلوبنا التدريبي | أكاديمية لندن للإعلام والعلاقات العامة",
  description: "تعرف على منهجية التدريب المتميزة في أكاديمية لندن والتي تجمع بين النظرية والتطبيق العملي",
}

export default function TrainingMethodPage() {
  const methods = [
    {
      icon: Users,
      title: "التعلم التفاعلي",
      description: "نعتمد على المشاركة الفعالة للمتدربين من خلال النقاشات الجماعية وورش العمل التطبيقية",
      features: ["مجموعات صغيرة", "نقاشات تفاعلية", "تبادل الخبرات"],
    },
    {
      icon: Target,
      title: "التطبيق العملي",
      description: "كل مفهوم نظري يتبعه تطبيق عملي فوري لضمان ترسيخ المعلومة وإمكانية تطبيقها",
      features: ["دراسات حالة حقيقية", "محاكاة المواقف", "مشاريع تطبيقية"],
    },
    {
      icon: BookOpen,
      title: "المحتوى المحدث",
      description: "نحرص على تحديث محتوى دوراتنا باستمرار لمواكبة أحدث التطورات في المجال",
      features: ["أحدث الاتجاهات", "أفضل الممارسات", "تقنيات حديثة"],
    },
    {
      icon: MessageSquare,
      title: "التغذية الراجعة",
      description: "نقدم تقييماً مستمراً وتغذية راجعة فورية لضمان تحقيق أقصى استفادة من التدريب",
      features: ["تقييم مستمر", "ملاحظات فورية", "خطط تطوير شخصية"],
    },
  ]

  const phases = [
    {
      phase: "المرحلة الأولى",
      title: "التقييم والتحليل",
      description: "نبدأ بتقييم مستوى المتدربين وتحديد احتياجاتهم التدريبية",
      duration: "يوم واحد",
      activities: ["اختبار تحديد المستوى", "تحليل الاحتياجات", "وضع الأهداف الشخصية"],
    },
    {
      phase: "المرحلة الثانية",
      title: "بناء الأسس النظرية",
      description: "تقديم المفاهيم الأساسية والنظريات المتخصصة في المجال",
      duration: "يومان",
      activities: ["محاضرات تفاعلية", "مواد تعليمية متقدمة", "نقاشات جماعية"],
    },
    {
      phase: "المرحلة الثالثة",
      title: "التطبيق العملي",
      description: "تطبيق المفاهيم النظرية من خلال تمارين وورش عمل متخصصة",
      duration: "يومان",
      activities: ["ورش عمل تطبيقية", "دراسات حالة", "مشاريع جماعية"],
    },
    {
      phase: "المرحلة الرابعة",
      title: "التقييم والمتابعة",
      description: "تقييم شامل للمهارات المكتسبة ووضع خطة للمتابعة",
      duration: "نصف يوم",
      activities: ["تقييم نهائي", "خطة عمل شخصية", "جلسة متابعة"],
    },
  ]

  const features = [
    {
      icon: Star,
      title: "مدربون معتمدون",
      description: "جميع مدربينا حاصلون على شهادات دولية ولديهم خبرة عملية واسعة",
    },
    {
      icon: Globe,
      title: "بيئة عالمية",
      description: "التدريب في مدن عالمية يوفر تجربة ثقافية غنية ومنظور دولي",
    },
    {
      icon: Award,
      title: "شهادات معتمدة",
      description: "شهادات معتمدة دولياً تضيف قيمة حقيقية لسيرتك الذاتية",
    },
    {
      icon: Clock,
      title: "مرونة في التوقيت",
      description: "برامج مصممة لتناسب جداول المهنيين المشغولين",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20 relative overflow-hidden">
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-24 h-24 bg-royal-400/10 rounded-full blur-xl animate-float-slow"></div>
          <div className="absolute bottom-20 left-10 w-18 h-18 bg-crimson-400/10 rounded-full blur-lg animate-float-medium"></div>
          <div className="absolute top-1/3 left-1/3 w-14 h-14 bg-royal-300/10 rounded-full blur-md animate-float-fast"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-4xl">
              <Lightbulb className="w-16 h-16 mb-6 text-royal-300" />
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">أسلوبنا التدريبي</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                منهجية تدريبية متطورة تجمع بين أحدث النظريات العلمية والتطبيق العملي المكثف لضمان تحقيق أقصى استفادة من
                التجربة التدريبية
              </p>
            </div>
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/placeholder.svg?height=400&width=600&text=Training+Method"
                  alt="أسلوبنا التدريبي"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-royal-400/30 to-crimson-400/30 rounded-2xl blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Training Philosophy */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">فلسفتنا التدريبية</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            نؤمن بأن التدريب الفعال يجب أن يكون تجربة شاملة تجمع بين التعلم النظري والتطبيق العملي في بيئة محفزة تشجع
            على الإبداع والابتكار. نحن لا نقدم مجرد معلومات، بل نبني قدرات ومهارات حقيقية.
          </p>
        </div>

        {/* Training Methods */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">أساليب التدريب</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {methods.map((method, index) => {
              const IconComponent = method.icon
              return (
                <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-royal-500" />
                      </div>
                      <CardTitle className="text-xl">{method.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{method.description}</p>
                    <div className="space-y-2">
                      {method.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-royal-500" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Training Phases */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">مراحل التدريب</h2>
          <div className="space-y-8">
            {phases.map((phase, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-4 gap-6 items-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-royal-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                        {index + 1}
                      </div>
                      <div className="text-royal-600 font-semibold text-sm">{phase.phase}</div>
                    </div>

                    <div className="md:col-span-2">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                      <p className="text-gray-600 mb-4">{phase.description}</p>
                      <div className="flex items-center gap-2 text-sm text-royal-600">
                        <Clock className="w-4 h-4" />
                        <span>المدة: {phase.duration}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">الأنشطة:</h4>
                      <ul className="space-y-1">
                        {phase.activities.map((activity, activityIndex) => (
                          <li key={activityIndex} className="flex items-center gap-2 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-royal-400 rounded-full"></div>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">مميزات تدريبنا</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <Card key={index} className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-6">
                    <IconComponent className="w-12 h-12 mx-auto mb-4 text-royal-500" />
                    <h3 className="font-bold text-lg text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Success Metrics */}
        <Card className="bg-gradient-to-br from-royal-500 to-crimson-500 text-white border-0">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold text-center mb-8">نتائج مثبتة</h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-white/90">معدل رضا المتدربين</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">88%</div>
                <div className="text-white/90">تطبيق المهارات في العمل</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">92%</div>
                <div className="text-white/90">يوصون بالدورة للآخرين</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">85%</div>
                <div className="text-white/90">حصلوا على ترقيات</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
