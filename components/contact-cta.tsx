import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react"
import Link from "next/link"

export default function ContactCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-royal-900 via-navy-800 to-crimson-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-5"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-royal-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-crimson-400/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">ابدأ رحلتك التدريبية معنا</h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            تواصل معنا اليوم للحصول على استشارة مجانية وتحديد البرنامج التدريبي المناسب لك أو لمؤسستك
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Phone className="w-8 h-8 mx-auto mb-4 text-royal-300" />
              <h3 className="font-bold mb-2">اتصل بنا</h3>
              <p className="text-sm text-gray-300 mb-3">تحدث مع مستشارينا مباشرة</p>
              <Button
                variant="outline"
                size="sm"
                className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              >
                +44 20 7123 4567
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Mail className="w-8 h-8 mx-auto mb-4 text-royal-300" />
              <h3 className="font-bold mb-2">راسلنا</h3>
              <p className="text-sm text-gray-300 mb-3">أرسل استفسارك عبر البريد</p>
              <Button
                variant="outline"
                size="sm"
                className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              >
                info@london-academy.com
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <MessageCircle className="w-8 h-8 mx-auto mb-4 text-royal-300" />
              <h3 className="font-bold mb-2">واتساب</h3>
              <p className="text-sm text-gray-300 mb-3">تواصل فوري عبر الواتساب</p>
              <Button
                variant="outline"
                size="sm"
                className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              >
                +44 7123 456789
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <MapPin className="w-8 h-8 mx-auto mb-4 text-royal-300" />
              <h3 className="font-bold mb-2">زرنا</h3>
              <p className="text-sm text-gray-300 mb-3">مكتبنا الرئيسي في لندن</p>
              <Button
                variant="outline"
                size="sm"
                className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              >
                <Link href="/contact">عرض العنوان</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-royal-500 hover:bg-royal-600 text-white px-8 py-4 text-lg">
              <Link href="/courses">استعرض جميع الدورات</Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg bg-transparent"
            >
              <Link href="/contact">احجز استشارة مجانية</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
