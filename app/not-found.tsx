import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Search, BookOpen, ArrowLeft, AlertCircle } from "lucide-react"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
      {/* Enhanced Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-royal-200/8 to-royal-300/4 rounded-full blur-2xl animate-float-slow shadow-lg"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-br from-crimson-200/8 to-crimson-300/4 rounded-full blur-xl animate-float-medium shadow-md"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-gradient-to-br from-royal-300/6 to-royal-400/3 rounded-full blur-lg animate-float-fast shadow-sm"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-gradient-to-br from-crimson-300/6 to-crimson-400/3 rounded-full blur-xl animate-float-slow shadow-md"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-gradient-to-br from-royal-200/6 to-royal-300/3 rounded-full blur-md animate-float-medium shadow-sm"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* 404 Hero */}
          <div className="mb-12">
            <div className="relative inline-block">
              <div className="text-9xl lg:text-[12rem] font-bold text-transparent bg-gradient-to-br from-royal-500 to-crimson-500 bg-clip-text leading-none">
                404
              </div>
              <div className="absolute inset-0 text-9xl lg:text-[12rem] font-bold text-royal-200/20 blur-sm leading-none">
                404
              </div>
            </div>
          </div>

          {/* Error Message */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl mb-12">
            <CardContent className="p-12">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-royal-500 to-crimson-500 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-white" />
                </div>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">الصفحة غير موجودة</h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                عذراً، لا يمكننا العثور على الصفحة التي تبحث عنها. ربما تم نقلها أو حذفها، أو أنك كتبت الرابط بشكل خاطئ.
              </p>

              {/* Quick Actions */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <Card className="bg-royal-50 border-royal-200 hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-6 text-center">
                    <Home className="w-8 h-8 mx-auto mb-3 text-royal-500 group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold text-gray-900 mb-2">العودة للرئيسية</h3>
                    <p className="text-sm text-gray-600 mb-4">ابدأ من جديد من الصفحة الرئيسية</p>
                    <Button className="w-full bg-royal-500 hover:bg-royal-600">
                      <Link href="/" className="flex items-center gap-2">
                        الصفحة الرئيسية
                        <ArrowLeft className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-crimson-50 border-crimson-200 hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-6 text-center">
                    <BookOpen className="w-8 h-8 mx-auto mb-3 text-crimson-500 group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold text-gray-900 mb-2">تصفح الدورات</h3>
                    <p className="text-sm text-gray-600 mb-4">اكتشف دوراتنا التدريبية المتنوعة</p>
                    <Button className="w-full bg-crimson-500 hover:bg-crimson-600">
                      <Link href="/courses" className="flex items-center gap-2">
                        جميع الدورات
                        <ArrowLeft className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-navy-50 border-navy-200 hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-6 text-center">
                    <Search className="w-8 h-8 mx-auto mb-3 text-navy-500 group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold text-gray-900 mb-2">ابحث في الموقع</h3>
                    <p className="text-sm text-gray-600 mb-4">ابحث عن المحتوى الذي تريده</p>
                    <Button
                      variant="outline"
                      className="w-full border-navy-300 text-navy-700 hover:bg-navy-50 bg-transparent"
                    >
                      <Link href="/courses" className="flex items-center gap-2">
                        البحث المتقدم
                        <Search className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Popular Links */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">الصفحات الأكثر زيارة</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link
                  href="/courses"
                  className="p-4 rounded-lg border border-gray-200 hover:border-royal-300 hover:bg-royal-50 transition-all duration-300 group"
                >
                  <div className="text-center">
                    <BookOpen className="w-6 h-6 mx-auto mb-2 text-royal-500 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-900">جدول الدورات</span>
                  </div>
                </Link>

                <Link
                  href="/cities"
                  className="p-4 rounded-lg border border-gray-200 hover:border-royal-300 hover:bg-royal-50 transition-all duration-300 group"
                >
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 text-royal-500 group-hover:scale-110 transition-transform">
                      🌍
                    </div>
                    <span className="text-sm font-medium text-gray-900">المدن العالمية</span>
                  </div>
                </Link>

                <Link
                  href="/about"
                  className="p-4 rounded-lg border border-gray-200 hover:border-royal-300 hover:bg-royal-50 transition-all duration-300 group"
                >
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 text-royal-500 group-hover:scale-110 transition-transform">
                      ℹ️
                    </div>
                    <span className="text-sm font-medium text-gray-900">من نحن</span>
                  </div>
                </Link>

                <Link
                  href="/contact"
                  className="p-4 rounded-lg border border-gray-200 hover:border-royal-300 hover:bg-royal-50 transition-all duration-300 group"
                >
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 text-royal-500 group-hover:scale-110 transition-transform">
                      📞
                    </div>
                    <span className="text-sm font-medium text-gray-900">اتصل بنا</span>
                  </div>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Help Text */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">
              إذا كنت تعتقد أن هذا خطأ، يرجى{" "}
              <Link href="/contact" className="text-royal-600 hover:text-royal-700 underline">
                التواصل معنا
              </Link>
            </p>
            <p className="text-sm text-gray-400">
              أو يمكنك العودة إلى{" "}
              <Link href="/" className="text-royal-600 hover:text-royal-700 underline">
                الصفحة الرئيسية
              </Link>{" "}
              والبدء من جديد
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
