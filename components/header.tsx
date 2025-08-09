"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Mail, Globe } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: "الرئيسية", href: "/" },
    { name: "الدورات", href: "/courses" },
    { name: "أسلوبنا التدريبي", href: "/training-method" },
    { name: "المدن", href: "/cities" },
    { name: "المقالات", href: "/articles" },
    { name: "من نحن", href: "/about" },
    { name: "اتصل بنا", href: "/contact" },
  ]

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-gray-600 border-b border-gray-100">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-royal-500" />
              <span>+44 20 7123 4567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-royal-500" />
              <span>info@london-academy.com</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-royal-500" />
              <span>8 مدن عالمية</span>
            </div>
            <Button variant="outline" size="sm" className="text-xs bg-transparent">
              احجز استشارة مجانية
            </Button>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-royal-500 to-crimson-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">LA</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">أكاديمية لندن</h1>
              <p className="text-sm text-gray-600">للإعلام والعلاقات العامة</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-royal-600 font-medium transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-royal-500 transition-all duration-200 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Language Switcher - UK Flag */}
            <Button
              variant="outline"
              size="sm"
              className="hidden md:flex items-center gap-2 bg-transparent border-gray-300 hover:border-royal-500 hover:bg-royal-50 transition-all duration-200"
              title="Switch to English"
            >
              <Link href="/en" className="flex items-center gap-2">
                <div className="w-5 h-3 relative overflow-hidden rounded-sm">
                  {/* UK Flag */}
                  <div className="absolute inset-0 bg-blue-600"></div>
                  {/* White diagonal stripes */}
                  <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-full h-full">
                      {/* White cross */}
                      <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white transform -translate-x-1/2"></div>
                      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white transform -translate-y-1/2"></div>
                      {/* Red cross */}
                      <div className="absolute top-0 left-1/2 w-0.5 h-full bg-red-600 transform -translate-x-1/2 scale-75"></div>
                      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-600 transform -translate-y-1/2 scale-75"></div>
                      {/* Diagonal red stripes */}
                      <div className="absolute top-0 left-0 w-full h-0.5 bg-red-600 transform rotate-45 origin-left"></div>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 transform -rotate-45 origin-left"></div>
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium">English</span>
              </Link>
            </Button>

            <Button className="hidden md:flex bg-royal-500 hover:bg-royal-600 text-white">
              <Link href="/courses">تصفح الدورات</Link>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden bg-transparent"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-royal-600 font-medium py-2 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Language Switcher */}
              <div className="pt-4 border-t border-gray-100">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-transparent border-gray-300 hover:border-royal-500 hover:bg-royal-50"
                >
                  <Link href="/en" className="flex items-center gap-2">
                    <div className="w-5 h-3 relative overflow-hidden rounded-sm">
                      {/* UK Flag */}
                      <div className="absolute inset-0 bg-blue-600"></div>
                      <div className="absolute inset-0">
                        <div className="absolute top-0 left-0 w-full h-full">
                          {/* White cross */}
                          <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white transform -translate-x-1/2"></div>
                          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white transform -translate-y-1/2"></div>
                          {/* Red cross */}
                          <div className="absolute top-0 left-1/2 w-0.5 h-full bg-red-600 transform -translate-x-1/2 scale-75"></div>
                          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-600 transform -translate-y-1/2 scale-75"></div>
                        </div>
                      </div>
                    </div>
                    <span className="text-sm font-medium">Switch to English</span>
                  </Link>
                </Button>
              </div>

              <Button className="mt-4 bg-royal-500 hover:bg-royal-600 text-white">
                <Link href="/courses">تصفح الدورات</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
