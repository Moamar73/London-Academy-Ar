import { Card, CardContent } from "@/components/ui/card"

const accreditations = [
  { name: "ISO 9001:2015", logo: "/placeholder.svg?height=60&width=140&text=ISO+9001" },
  { name: "British Council", logo: "/placeholder.svg?height=60&width=140&text=British+Council" },
  { name: "CPD Certified", logo: "/placeholder.svg?height=60&width=140&text=CPD+Certified" },
  { name: "CIPD Approved", logo: "/placeholder.svg?height=60&width=140&text=CIPD+Approved" },
  { name: "City & Guilds", logo: "/placeholder.svg?height=60&width=140&text=City+Guilds" },
]

export default function InternationalAccreditations() {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-gray-100 border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">الاعتمادات الدولية</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            حاصلون على اعتمادات من أرقى المؤسسات التعليمية والمهنية العالمية
          </p>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
              {accreditations.map((accreditation, index) => (
                <div key={index} className="flex flex-col items-center group">
                  <div className="relative overflow-hidden rounded-lg p-6 bg-white shadow-sm group-hover:shadow-md transition-all duration-300 w-full">
                    <img
                      src={accreditation.logo || "/placeholder.svg"}
                      alt={accreditation.name}
                      className="h-12 w-full object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                  <span className="text-xs text-gray-600 mt-3 text-center font-medium">{accreditation.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
