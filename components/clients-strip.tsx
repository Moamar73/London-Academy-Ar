"use client"

const clients = [
  { name: "شركة أرامكو السعودية", logo: "/placeholder.svg?height=80&width=160" },
  { name: "مجموعة الإمارات", logo: "/placeholder.svg?height=80&width=160" },
  { name: "بنك الراجحي", logo: "/placeholder.svg?height=80&width=160" },
  { name: "شركة سابك", logo: "/placeholder.svg?height=80&width=160" },
  { name: "مجموعة ماجد الفطيم", logo: "/placeholder.svg?height=80&width=160" },
  { name: "بنك الإمارات دبي الوطني", logo: "/placeholder.svg?height=80&width=160" },
  { name: "شركة الاتصالات السعودية", logo: "/placeholder.svg?height=80&width=160" },
  { name: "مجموعة أبوظبي الأول", logo: "/placeholder.svg?height=80&width=160" },
]

export default function ClientsStrip() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">يثق بنا كبرى الشركات والمؤسسات</h2>
          <p className="text-gray-600">أكثر من 200 شركة ومؤسسة اختارت أكاديمية لندن لتدريب موظفيها</p>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...clients, ...clients].map((client, index) => (
              <div key={index} className="flex-shrink-0 mx-8 flex items-center justify-center">
                <img
                  src={client.logo || "/placeholder.svg"}
                  alt={client.name}
                  className="h-16 w-auto opacity-60 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
