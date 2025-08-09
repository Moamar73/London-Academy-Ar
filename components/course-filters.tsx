"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, Filter, X } from "lucide-react"

const cities = ["جميع المدن", "لندن", "دبي", "اسطنبول", "باريس", "روما", "برشلونة", "مدريد", "البندقية"]

const sections = [
  "جميع الأقسام",
  "التواصل المؤسسي",
  "المراسم والاتكيت",
  "الإدارة الإعلامية",
  "التسويق والعلامة التجارية",
  "الذكاء الاصطناعي",
  "التصميم والمونتاج",
]

interface CourseFiltersProps {
  onFilterChange: (filters: { city: string; section: string; search: string }) => void
}

export default function CourseFilters({ onFilterChange }: CourseFiltersProps) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [selectedCity, setSelectedCity] = useState("جميع المدن")
  const [selectedSection, setSelectedSection] = useState("جميع الأقسام")
  const [searchTerm, setSearchTerm] = useState("")

  // Initialize from URL params only once
  useEffect(() => {
    const cityParam = searchParams.get("city")
    const sectionParam = searchParams.get("section")
    const searchParam = searchParams.get("search")

    let initialCity = "جميع المدن"
    let initialSection = "جميع الأقسام"
    let initialSearch = ""

    if (cityParam && cities.includes(cityParam)) {
      initialCity = cityParam
    }
    if (sectionParam && sections.includes(sectionParam)) {
      initialSection = sectionParam
    }
    if (searchParam) {
      initialSearch = searchParam
    }

    setSelectedCity(initialCity)
    setSelectedSection(initialSection)
    setSearchTerm(initialSearch)

    // Call onFilterChange only once during initialization
    onFilterChange({
      city: initialCity,
      section: initialSection,
      search: initialSearch,
    })
  }, []) // Empty dependency array - run only once

  const updateURL = (city: string, section: string, search: string) => {
    const params = new URLSearchParams()

    if (city !== "جميع المدن") {
      params.set("city", city)
    }
    if (section !== "جميع الأقسام") {
      params.set("section", section)
    }
    if (search) {
      params.set("search", search)
    }

    const newURL = params.toString() ? `/courses?${params.toString()}` : "/courses"
    router.push(newURL, { scroll: false })
  }

  const handleCityChange = (city: string) => {
    setSelectedCity(city)
    updateURL(city, selectedSection, searchTerm)
    onFilterChange({
      city: city,
      section: selectedSection,
      search: searchTerm,
    })
  }

  const handleSectionChange = (section: string) => {
    setSelectedSection(section)
    updateURL(selectedCity, section, searchTerm)
    onFilterChange({
      city: selectedCity,
      section: section,
      search: searchTerm,
    })
  }

  const handleSearchChange = (search: string) => {
    setSearchTerm(search)
    updateURL(selectedCity, selectedSection, search)
    onFilterChange({
      city: selectedCity,
      section: selectedSection,
      search: search,
    })
  }

  const clearFilters = () => {
    setSelectedCity("جميع المدن")
    setSelectedSection("جميع الأقسام")
    setSearchTerm("")
    router.push("/courses", { scroll: false })
    onFilterChange({
      city: "جميع المدن",
      section: "جميع الأقسام",
      search: "",
    })
  }

  return (
    <Card className="mb-8 bg-gradient-to-r from-royal-50 to-crimson-50 border border-royal-200 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Filter className="w-5 h-5 text-royal-500" />
          <h2 className="text-lg font-bold text-gray-900">فلترة الدورات</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="ابحث عن دورة..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pr-10 bg-white"
            />
          </div>

          <Select value={selectedCity} onValueChange={handleCityChange}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="اختر المدينة" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedSection} onValueChange={handleSectionChange}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="اختر القسم" />
            </SelectTrigger>
            <SelectContent>
              {sections.map((section) => (
                <SelectItem key={section} value={section}>
                  {section}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={clearFilters}
            className="flex items-center gap-2 bg-white hover:bg-gray-50"
          >
            <X className="w-4 h-4" />
            مسح الفلاتر
          </Button>
        </div>

        {(selectedCity !== "جميع المدن" || selectedSection !== "جميع الأقسام" || searchTerm) && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">الفلاتر النشطة:</span>
            {selectedCity !== "جميع المدن" && (
              <span className="px-3 py-1 bg-royal-100 text-royal-700 rounded-full text-sm">
                المدينة: {selectedCity}
              </span>
            )}
            {selectedSection !== "جميع الأقسام" && (
              <span className="px-3 py-1 bg-royal-100 text-royal-700 rounded-full text-sm">
                القسم: {selectedSection}
              </span>
            )}
            {searchTerm && (
              <span className="px-3 py-1 bg-royal-100 text-royal-700 rounded-full text-sm">البحث: {searchTerm}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
