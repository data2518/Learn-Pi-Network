import { APP_CONFIG } from "@/lib/app-config"
import type { Dictionary } from "./en"

const SLOGAN = "«عدّن Pi، اصنع الفرص، وابنِ مستقبل الاقتصاد التايلاندي»"

export const ar: Dictionary = {
  "app.slogan": SLOGAN,

  "nav.menu": "القائمة الرئيسية",
  "nav.home": "الرئيسية",
  "nav.chat": "الدردشة",
  "nav.history": "السجل",
  "nav.profile": "الملف الشخصي",

  "lang.open": "تغيير اللغة",
  "lang.title": "اللغة",
  "lang.close": "إغلاق",

  "tab.group": "فئات الصفحة الرئيسية",
  "tab.general": "معلومات عامة",
  "tab.knowledge": "قاعدة المعرفة",

  "common.back": "رجوع",
  "common.next": "التالي",
  "common.backHome": "العودة إلى الرئيسية",
  "common.retry": "إعادة المحاولة",

  "sec.org-name.title": "اسم المنظمة",
  "sec.org-name.sub": "الاسم ومعناه",
  "sec.org-name.b1h": "الاسم بالتايلاندية",
  "sec.org-name.b1b": APP_CONFIG.NAME as string,
  "sec.org-name.b2h": "الفكرة الأساسية",
  "sec.org-name.b2b": SLOGAN,

  "sec.objectives.title": "أهداف الجمعية",
  "sec.objectives.sub": "ما نسعى إليه",
  "sec.objectives.b1h": "تعزيز المعرفة",
  "sec.objectives.b1b":
    "نشر المعرفة حول Pi Network والاقتصاد الرقمي والاستخدام الآمن بين الأعضاء والجمهور.",
  "sec.objectives.b2h": "تنمية المجتمعات",
  "sec.objectives.b2b":
    "دعم المجتمعات في استخدام شبكة Pi أداةً لتنشيط التجارة والتبادل والدخل المحلي.",

  "sec.roles.title": "الأدوار والمهام",
  "sec.roles.sub": "ما تقوم به الجمعية",
  "sec.roles.b1h": "التعليم والتدريب",
  "sec.roles.b1b": "إعداد متحدثين متطوعين لنقل المعرفة إلى المجتمعات.",
  "sec.roles.b2h": "مركز التنسيق",
  "sec.roles.b2b": "ربط الأعضاء ورواد الأعمال والجهات المهتمة.",

  "sec.scope.title": "نطاق العمل",
  "sec.scope.sub": "المناطق والأنشطة",
  "sec.scope.b1h": "منطقة العمل",
  "sec.scope.b1b": "نبدأ بمجتمعات سام تشوك في سوفانبوري ثم نتوسع إلى مجتمعات أخرى في أنحاء تايلاند.",
  "sec.scope.b2h": "الأنشطة الرئيسية",
  "sec.scope.b2b": "التدريب والأجنحة وأنشطة التوعية بالنظام البيئي لـ Pi.",

  "sec.key-strengths.title": "نقاط القوة الرئيسية",
  "sec.key-strengths.sub": "ما يميزنا",
  "sec.key-strengths.b1h": "شبكة الأعضاء",
  "sec.key-strengths.b1b": "مجتمع من الأعضاء يتبادلون المعرفة والخبرات باستمرار.",
  "sec.key-strengths.b2h": "القرب من المجتمعات",
  "sec.key-strengths.b2b": "نعمل مباشرة مع المجتمعات المحلية ونفهم واقعها واحتياجاتها الحقيقية.",

  "sec.partnership.title": "فرص الشراكة",
  "sec.partnership.sub": "نصنع معًا",
  "sec.partnership.b1h": "الجهات الحكومية والمحلية",
  "sec.partnership.b1b": "تنظيم أنشطة معرفية مشتركة ودعم اقتصاد المجتمع.",
  "sec.partnership.b2h": "القطاع الخاص ورواد الأعمال",
  "sec.partnership.b2b": "تجربة Pi معًا في البيع والشراء وبناء أسواق مجتمعية.",

  "sec.strategic-statement.title": "البيان الاستراتيجي",
  "sec.strategic-statement.sub": "اتجاه المستقبل",
  "sec.strategic-statement.b1h": "الاتجاه",
  "sec.strategic-statement.b1b":
    "عدّن Pi، اصنع الفرص، وابنِ مستقبل الاقتصاد التايلاندي بالمعرفة والتعاون ومجتمعات قوية.",

  "kb.organic-farming.title": "الزراعة العضوية",
  "kb.organic-farming.sub": "معرفة لمجتمعات زراعية مستدامة",
  "kb.digital-economy.title": "الاقتصاد الرقمي",
  "kb.digital-economy.sub": "واكب عالم المال الجديد",
  "kb.news.title": "الأخبار",
  "kb.news.sub": "آخر المستجدات",

  "vol.text": "إعداد متحدثين متطوعين لدفع المعرفة نحو الاقتصاد المجتمعي التايلاندي بشكل مستدام",
  "vol.cta": "انضم كمتطوع",

  "line.title": "غرفة اجتماعات تطبيق جمعية Pi",
  "line.subtitle": "انضم إلى غرفة اجتماعات جمعية Pi",
  "line.join": "ادخل غرفة اجتماعات LINE",
  "line.fallbackTitle": "إذا لم يفتح الرابط",
  "line.step1": "اضغط «نسخ الرابط»",
  "line.step2": "افتح تطبيق LINE",
  "line.step3": "الصق الرابط في أي محادثة ثم اضغط عليه",
  "line.step4": "اضغط «انضمام»",
  "line.copy": "نسخ الرابط",
  "line.copied": "تم النسخ ✓",
  "line.qrCaption": "امسح الرمز بتطبيق LINE من جهاز آخر",
  "line.qrTitle": "رمز QR لرابط غرفة اجتماعات LINE",

  "chat.placeholder": "اكتب رسالتك...",
  "chat.send": "إرسال الرسالة",
  "history.title": "سجل المحادثات",
  "history.empty": "لا يوجد سجل محادثات بعد",
  "history.you": "أنت",
  "history.ai": "AI",
  "profile.title": "الملف الشخصي",
  "profile.connected": "متصل بـ Pi Network",
  "profile.about": "حول هذا التطبيق",

  "gallery.title": "صور أنشطة الجمعية",
  "gallery.select": "اختر صورة",
  "gallery.slide": "{n} من {total}",
  "gallery.open": "فتح بملء الشاشة: {caption}",
  "gallery.goTo": "الانتقال إلى الصورة {n}",
  "gallery.view": "عرض بملء الشاشة: {caption}",
  "gallery.close": "إغلاق ملء الشاشة",
  "gallery.prev": "الصورة السابقة",
  "gallery.next": "الصورة التالية",
  "gallery.cap.master-plan": "المخطط العام لقرية جمعية Pi",
  "gallery.cap.ecosystem-infographic": "النظام البيئي لـ Pi Browser ودعوة فعالية 27 نوفمبر 2569 (التقويم البوذي)",
  "gallery.cap.office-sam-chuk": "مكتب الجمعية، واجهة المتجر في سام تشوك، سوفانبوري",
  "gallery.cap.booth-100-year-market": "جناح Pi في سوق سام تشوك المئوي مع رمز QR",
  "gallery.cap.profile-screenshot": "لقطة شاشة لصفحة الملف الشخصي في هذا التطبيق",
}
