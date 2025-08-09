"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

const galleryImages = [
  {
    id: 1,
    image: "/placeholder.svg?height=400&width=600&text=London+Training+Session",
    alt: "دورة تدريبية في لندن",
  },
  {
    id: 2,
    image: "/placeholder.svg?height=400&width=600&text=Dubai+Workshop",
    alt: "ورشة عمل في دبي",
  },
  {
    id: 3,
    image: "/placeholder.svg?height=400&width=600&text=Istanbul+Seminar",
    alt: "سيمنار في اسطنبول",
  },
  {
    id: 4,
    image: "/placeholder.svg?height=400&width=600&text=Paris+Conference",
    alt: "مؤتمر في باريس",
  },
  {
    id: 5,
    image: "/placeholder.svg?height=400&width=600&text=Barcelona+Training",
    alt: "تدريب في برشلونة",
  },
  {
    id: 6,
    image: "/placeholder.svg?height=400&width=600&text=Rome+Academy",
    alt: "أكاديمية في روما",
  },
]

export default function CourseGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const openGallery = (index: number) => {
    setSelectedImage(index)
  }

  const closeGallery = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") closeGallery()
    if (e.key === "ArrowRight") nextImage()
    if (e.key === "ArrowLeft") prevImage()
  }

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-royal-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-crimson-100/40 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">لحظات من دوراتنا السابقة</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              شاهد صور من الدورات التدريبية التي أقمناها في مختلف المدن العالمية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((item, index) => (
              <Card
                key={item.id}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/90 backdrop-blur-sm overflow-hidden cursor-pointer"
                onClick={() => openGallery(index)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.alt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path
                          fillRule="evenodd"
                          d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Popup */}
      {selectedImage !== null && (
        <div
          className="gallery-overlay"
          onClick={closeGallery}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
        >
          <div className="gallery-content" onClick={(e) => e.stopPropagation()}>
            <button className="gallery-close" onClick={closeGallery} aria-label="إغلاق">
              <X className="w-8 h-8" />
            </button>

            <img
              src={galleryImages[selectedImage].image || "/placeholder.svg"}
              alt={galleryImages[selectedImage].alt}
              className="gallery-image"
            />

            <button className="gallery-nav prev" onClick={prevImage} aria-label="الصورة السابقة">
              <ChevronRight className="w-6 h-6" />
            </button>

            <button className="gallery-nav next" onClick={nextImage} aria-label="الصورة التالية">
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
              <p className="text-lg font-semibold mb-1">{galleryImages[selectedImage].alt}</p>
              <p className="text-sm opacity-75">
                {selectedImage + 1} من {galleryImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
