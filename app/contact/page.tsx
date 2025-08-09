import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin, MessageCircle, Clock, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "اتصل بنا | أكاديمية لندن للإعلام والعلاقات العامة",
  description:
    "تواصل مع أكاديمية لندن للإعلام والعلاقات العامة للاستفسار عن الدورات التدريبية والحصول على استشارة مجانية",
}

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "اتصل بنا",
      details: ["+44 20 7123 4567", "+971 4 123 4567"],
      description: "متاح 24/7 للرد على استفساراتكم",
    },
    {
      icon: Mail,
      title: "راسلنا",
      details: ["info@london-academy.com", "training@london-academy.com"],
      description: "سنرد عليك خلال 24 ساعة",
    },
    {
      icon: MessageCircle,
      title: "واتساب",
      details: ["+44 7123 456789"],
      description: "تواصل فوري عبر الواتساب",
    },
    {
      icon: MapPin,
      title: "المكتب الرئيسي",
      details: ["123 Oxford Street", "London, UK W1D 2HX"],
      description: "مكتبنا الرئيسي في قلب لندن",
    },
  ]

  const offices = [
    { city: "لندن", address: "123 Oxford Street, London W1D 2HX", phone: "+44 20 7123 4567" },
    { city: "دبي", address: "برج خليفة، الطابق 45، دبي", phone: "+971 4 123 4567" },
    { city: "اسطنبول", address: "ليفنت، اسطنبول، تركيا", phone: "+90 212 123 4567" },
    { city: "باريس", address: "الشانزليزيه، باريس، فرنسا", phone: "+33 1 23 45 67 89" },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">اتصل بنا</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              نحن هنا لمساعدتك في اختيار البرنامج التدريبي المناسب لك أو لمؤسستك. تواصل معنا اليوم واحصل على استشارة
              مجانية من خبرائنا.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">أرسل لنا رسالة</CardTitle>
                <p className="text-gray-600">املأ النموذج وسنتواصل معك خلال 24 ساعة</p>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الأول *</label>
                      <Input placeholder="أدخل اسمك الأول" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الأخير *</label>
                      <Input placeholder="أدخل اسمك الأخير" required />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني *</label>
                    <Input type="email" placeholder="your@email.com" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف *</label>
                    <Input type="tel" placeholder="+966 50 123 4567" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">المؤسسة/الشركة</label>
                    <Input placeholder="اسم المؤسسة أو الشركة" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">المدينة المفضلة للتدريب</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-royal-500">
                      <option value="">اختر المدينة</option>
                      <option value="london">لندن</option>
                      <option value="dubai">دبي</option>
                      <option value="istanbul">اسطنبول</option>
                      <option value="paris">باريس</option>
                      <option value="rome">روما</option>
                      <option value="barcelona">برشلونة</option>
                      <option value="madrid">مدريد</option>
                      <option value="venice">البندقية</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة *</label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-royal-500 h-32"
                      placeholder="أخبرنا عن احتياجاتك التدريبية..."
                      required
                    ></textarea>
                  </div>

                  <Button className="w-full bg-royal-500 hover:bg-royal-600 text-white py-3">إرسال الرسالة</Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon
              return (
                <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-royal-500" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 mb-2">{info.title}</h3>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-gray-700 font-medium">
                            {detail}
                          </p>
                        ))}
                        <p className="text-gray-600 text-sm mt-1">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            {/* Working Hours */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-royal-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">ساعات العمل</h3>
                    <div className="space-y-1 text-gray-700">
                      <p>الأحد - الخميس: 9:00 ص - 6:00 م</p>
                      <p>الجمعة: 9:00 ص - 1:00 م</p>
                      <p>السبت: مغلق</p>
                    </div>
                    <p className="text-gray-600 text-sm mt-1">توقيت لندن (GMT)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Offices */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">مكاتبنا حول العالم</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <Globe className="w-8 h-8 mx-auto mb-4 text-royal-500" />
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{office.city}</h3>
                  <p className="text-gray-600 text-sm mb-3">{office.address}</p>
                  <p className="text-royal-600 font-medium">{office.phone}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Card className="mt-16 bg-gradient-to-br from-royal-500 to-crimson-500 text-white border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">جاهز للبدء؟</h2>
            <p className="text-xl text-white/90 mb-8">
              احجز استشارة مجانية مع خبرائنا لتحديد البرنامج التدريبي المناسب لك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              >
                احجز استشارة مجانية
              </Button>
              <Button size="lg" className="bg-white text-royal-600 hover:bg-gray-100">
                تصفح الدورات
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
