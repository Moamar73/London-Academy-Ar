"use client";

import { useState, Suspense } from "react";
import CoursesTable from "@/components/courses-table";
import CourseFilters from "@/components/course-filters";

export default function CoursesPage() {
  const [filters, setFilters] = useState({
    city: "جميع المدن",
    section: "جميع الأقسام",
    search: "",
  });

  const handleFilterChange = (newFilters: { city: string; section: string; search: string }) => {
    setFilters(newFilters);
  };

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

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">جدول الدورات التدريبية</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            اختر الدورة التدريبية المناسبة لك من مجموعة واسعة من البرامج المتخصصة في 8 مدن عالمية
          </p>
        </div>

        {/* لفّ المكونات التي قد تستخدم useSearchParams داخل Suspense */}
        <Suspense fallback={<div>جارٍ تحميل المرشحات…</div>}>
          <CourseFilters onFilterChange={handleFilterChange} />
        </Suspense>

        <Suspense fallback={<div>جارٍ تحميل الجدول…</div>}>
          <CoursesTable filters={filters} />
        </Suspense>
      </div>
    </main>
  );
}
