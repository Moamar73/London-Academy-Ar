"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Play, Star, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

const heroImages = [
  {
    id: 1,
    image: "/placeholder.svg?height=600&width=500&text=Training+Session+London",
    alt: "جلسة تدريبية في لندن",
  },
  {
    id: 2,
    image: "/placeholder.svg?height=600&width=500&text=Dubai+Workshop",
    alt: "ورشة عمل في دبي",
  },
  {
    id: 3,
    image: "/placeholder.svg?height=600&width=500&text=Istanbul+Conference",
    alt: "مؤتمر في اسطنبول",
  },
  {
    id: 4,
    image: "/placeholder.svg?height=600&width=500&text=Paris+Seminar",
    alt: "سيمنار في باريس",
  },
  {
    id: 5,
    image: "/placeholder.svg?height=600&width=500&text=Rome+Academy",
    alt: "أكاديمية في روما",
  },
  {
    id: 6,
    image: "/placeholder.svg?height=600&width=500&text=Barcelona+Training",
    alt: "تدريب في برشلونة",
  },
]

export default function HeroCarousel() {
  const [currentImage, setCurrentImage] = useState(0)
  const [showVideoModal, setShowVideoModal] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-royal-900 via-navy-800 to-royal-800 text-white">
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-32 h-32 bg-royal-400/10 rounded-full blur-xl animate-float-slow"></div>
          <div className="absolute bottom-40 left-20 w-24 h-24 bg-crimson-400/10 rounded-full blur-lg animate-float-medium"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-royal-300/10 rounded-full blur-md animate-float-fast"></div>
          <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-crimson-300/10 rounded-full blur-lg animate-float-slow"></div>
          <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-royal-200/10 rounded-full blur-sm animate-float-medium"></div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-10"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-royal-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-crimson-400/20 rounded-full blur-3xl"></div>

        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-center gap-2 text-royal-300">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-sm font-medium">الأكاديمية الرائدة في التدريب الإعلامي</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                أكاديمية لندن
                <span className="block text-royal-300">للإعلام والعلاقات العامة</span>
              </h1>

              <p className="text-xl text-gray-200 leading-relaxed max-w-2xl">
                نقدم دورات تدريبية احترافية متخصصة في الإعلام والعلاقات العامة والتسويق والذكاء الاصطناعي في 8 مدن
                عالمية مع خبراء دوليين معتمدين
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-royal-500 hover:bg-royal-600 text-white px-8 py-4 text-lg">
                  <Link href="/courses" className="flex items-center gap-2">
                    استعرض الدورات
                    <ArrowLeft className="w-5 h-5" />
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg bg-transparent"
                  onClick={() => setShowVideoModal(true)}
                >
                  <Play className="w-5 h-5 mr-2" />
                  شاهد الفيديو التعريفي
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-royal-300">500+</div>
                  <div className="text-sm text-gray-300">متدرب سنوياً</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-royal-300">8</div>
                  <div className="text-sm text-gray-300">مدن عالمية</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-royal-300">15+</div>
                  <div className="text-sm text-gray-300">سنة خبرة</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative h-96 md:h-[500px]">
                  {heroImages.map((image, index) => (
                    <img
                      key={image.id}
                      src={image.image || "/placeholder.svg"}
                      alt={image.alt}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        index === currentImage ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-200"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-200"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {/* Dots Indicator */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {heroImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImage(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          index === currentImage ? "bg-white" : "bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-royal-400/30 to-crimson-400/30 rounded-2xl blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideoModal && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="فيديو تعريفي - أكاديمية لندن"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  )
}
