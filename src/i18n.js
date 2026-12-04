export const ROLES = ["admin", "student", "parent", "teacher", "owner"]

export const ROLE_PAGES = {
  admin: ["overview", "inbox", "schedule"],
  student: ["overview", "results", "schedule"],
  parent: ["overview", "results", "inbox"],
  teacher: ["overview", "exams"],
  owner: ["overview", "money"],
}

export const UI = {
  en: {
    roles: {
      admin: "Admin desk",
      student: "Student",
      parent: "Parent",
      teacher: "Teacher",
      owner: "Owner",
    },
    pages: {
      overview: "Overview",
      results: "Results",
      exams: "Exams",
      inbox: "Messages",
      schedule: "Timetable",
      money: "Revenue",
    },
    viewAs: "View as",
    assistant: "AI assistant",
    assistantNote: "Assistant note",
    demo: "Demo data, not real school records",
    comingSoon: "Coming soon",
    date: "Friday, 4 December 2026",
  },
  ar: {
    roles: {
      admin: "لوحة الإدارة",
      student: "الطالب",
      parent: "ولي الأمر",
      teacher: "المدرس",
      owner: "صاحب المنصة",
    },
    pages: {
      overview: "نظرة عامة",
      results: "النتيجة",
      exams: "الامتحانات",
      inbox: "الرسائل",
      schedule: "الجدول",
      money: "الإيراد",
    },
    viewAs: "عرض كـ",
    assistant: "المساعد الذكي",
    assistantNote: "ملاحظة المساعد الذكي",
    demo: "بيانات تجريبية للعرض فقط",
    comingSoon: "قريبًا",
    date: "الجمعة، ٤ ديسمبر ٢٠٢٦",
  },
}
