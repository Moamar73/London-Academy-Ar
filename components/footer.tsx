import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram, MessageCircle } from "lucide-react"

export default function Footer() {
  const cities = ["لندن", "دبي", "اسطنبول", "باريس", "روما", "برشلونة", "مدريد", "البندقية"]

  const courses = [
    "التواصل المؤسسي",
    "المراسم والاتكيت",
    "الإدارة الإعلامية",
    "التسويق والعلامة التجارية",
    "الذكاء الاصطناعي",
    "التصميم والمونتاج",
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-royal-500 to-crimson-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">LA</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">أكاديمية لندن</h3>
                <p className="text-sm text-gray-400">للإعلام والعلاقات العامة</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed">
              نقدم دورات تدريبية احترافية متخصصة في الإعلام والعلاقات العامة والتسويق في 8 مدن عالمية مع خبراء دوليين
              معتمدين.
            </p>

            <div className="flex gap-4">
              <Button
                variant="outline"
                size="icon"
                className="border-gray-600 text-gray-400 hover:text-white hover:border-royal-500 bg-transparent"
              >
                <Facebook className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-gray-600 text-gray-400 hover:text-white hover:border-royal-500 bg-transparent"
              >
                <Twitter className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-gray-600 text-gray-400 hover:text-white hover:border-royal-500 bg-transparent"
              >
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-gray-600 text-gray-400 hover:text-white hover:border-royal-500 bg-transparent"
              >
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-royal-400">روابط سريعة</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-royal-400 transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-gray-300 hover:text-royal-400 transition-colors">
                  جميع الدورات
                </Link>
              </li>
              <li>
                <Link href="/cities" className="text-gray-300 hover:text-royal-400 transition-colors">
                  المدن
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-gray-300 hover:text-royal-400 transition-colors">
                  المقالات
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-royal-400 transition-colors">
                  اتصل بنا
                </Link>
              </li>
              <li>
                <Link href="/training-method" className="text-gray-300 hover:text-royal-400 transition-colors">
                  أسلوبنا التدريبي
                </Link>
              </li>
            </ul>
          </div>

          {/* Course Categories */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-royal-400">أقسام الدورات</h4>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <Link
                    href={`/courses?category=${course}`}
                    className="text-gray-300 hover:text-royal-400 transition-colors"
                  >
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-royal-400">تواصل معنا</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-royal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">المكتب الرئيسي</p>
                  <p className="text-sm text-gray-400">123 Oxford Street, London, UK</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-royal-400" />
                <div>
                  <p className="text-gray-300">+44 20 7123 4567</p>
                  <p className="text-sm text-gray-400">الخط الساخن</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-royal-400" />
                <div>
                  <p className="text-gray-300">info@london-academy.com</p>
                  <p className="text-sm text-gray-400">البريد الإلكتروني</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-royal-400" />
                <div>
                  <p className="text-gray-300">+44 7123 456789</p>
                  <p className="text-sm text-gray-400">واتساب</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cities Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <h4 className="text-lg font-bold mb-6 text-royal-400 text-center">مدننا حول العالم</h4>
          <div className="flex flex-wrap justify-center gap-4">
            {cities.map((city, index) => (
              <Link
                key={index}
                href={`/cities/${city}`}
                className="px-4 py-2 bg-gray-800 rounded-full text-sm text-gray-300 hover:bg-royal-600 hover:text-white transition-all duration-300"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2024 أكاديمية لندن للإعلام والعلاقات العامة. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-royal-400 transition-colors">
              سياسة الخصوصية
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-royal-400 transition-colors">
              الشروط والأحكام
            </Link>
            <Link href="/sitemap" className="text-gray-400 hover:text-royal-400 transition-colors">
              خريطة الموقع
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
