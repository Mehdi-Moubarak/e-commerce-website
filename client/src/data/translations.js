// Bilingual copy for nav, footer, and the Home page. Scoped intentionally —
// checkout, auth, and admin flows stay English-only for now.
const translations = {
  // Nav
  navHome: { en: "Home", ar: "الرئيسية" },
  navShop: { en: "Shop", ar: "المتجر" },
  navContact: { en: "Contact Us", ar: "اتصلي بنا" },
  navAdmin: { en: "Admin", ar: "الإدارة" },
  navOrders: { en: "Orders", ar: "الطلبات" },
  navProfile: { en: "My Profile", ar: "حسابي" },
  navLogout: { en: "Logout", ar: "تسجيل الخروج" },
  navLogin: { en: "Login", ar: "تسجيل الدخول" },
  langToggle: { en: "AR", ar: "EN" },

  // Hero
  heroHeadline: { en: "Modest. Never muted.", ar: "محتشمة، لا تعني باهتة" },
  heroSubhead: {
    en: "Abayas and hijab sets cut for women who won't choose between faith and form.",
    ar: "عبايات وأطقم حجاب مصممة للمرأة التي لا تختار بين حجابها وأناقتها.",
  },
  heroCta: { en: "Shop the new arrivals", ar: "تسوقي الجديد" },

  // Editorial statement bar
  statementLine: { en: "Covered, not concealed.", ar: "محتشمة، لا مُخفية." },

  // Shop by category
  categoryTitle: { en: "Shop by category", ar: "تسوقي حسب الفئة" },
  categoryAbayas: { en: "Abayas", ar: "عبايات" },
  categoryWorkwear: { en: "Workwear", ar: "ملابس العمل" },
  categoryHijabSets: { en: "Hijab Sets", ar: "أطقم الحجاب" },

  // WhyUs -> Fabric & fit
  whyUsTitle: { en: "Built on fabric, not just cut", ar: "مبنية على القماش، لا القصة فقط" },
  whyUsBody: {
    en: "Every piece is chosen for weight and opacity first, then cut for structure that holds its line all day — not fast fashion that fades after a few washes.",
    ar: "كل قطعة تُختار أولاً من حيث الوزن والشفافية، ثم تُقص بحيث تحافظ على شكلها طوال اليوم — لا موضة سريعة تبهت بعد غسلات قليلة.",
  },
  whyUsShipping: { en: "Fast Delivery Across Morocco", ar: "توصيل سريع في جميع أنحاء المغرب" },
  whyUsShippingBody: {
    en: "2–4 business days nationwide, cash on delivery available.",
    ar: "من يومين إلى 4 أيام عمل على المستوى الوطني، مع إمكانية الدفع عند الاستلام.",
  },
  whyUsFit: { en: "Fit You Can Trust", ar: "مقاس يمكنك الوثوق به" },
  whyUsFitBody: {
    en: "Shoulder-to-hem and sleeve length listed in cm on every product page.",
    ar: "طول الكتف إلى الأسفل وطول الكم مذكوران بالسنتيمتر في كل صفحة منتج.",
  },
  whyUsOpacity: { en: "Opacity Tested", ar: "مختبرة الشفافية" },
  whyUsOpacityBody: {
    en: "Rated light, mid, or structured — nothing ships untested in direct sunlight.",
    ar: "مصنفة خفيفة أو متوسطة أو مهيكلة — لا شيء يُشحن دون اختبار تحت أشعة الشمس المباشرة.",
  },
  whyUsReturns: { en: "30-Day Returns", ar: "إرجاع خلال 30 يومًا" },
  whyUsReturnsBody: {
    en: "Unworn with tags, free exchange on size.",
    ar: "غير ملبوسة ومع البطاقات، تبديل مجاني للمقاس.",
  },

  // Signature collection spotlight
  spotlightTitle: { en: "The Signature Abaya Edit", ar: "تشكيلة العباية المميزة" },
  spotlightBody: {
    en: "Six silhouettes built around structure, not volume. Cut from fabric selected for weight and opacity first, finished with seams that hold their line through a full day.",
    ar: "ست قصات مبنية على البنية لا الحجم. مقصوصة من قماش مُختار أولاً من حيث الوزن والشفافية، بخياطة تحافظ على شكلها طوال اليوم.",
  },
  spotlightCta: { en: "Find your size", ar: "اعثري على مقاسك" },

  // Explore products
  exploreTitle: { en: "Fabric first, always.", ar: "القماش أولاً، دائمًا." },
  exploreBody: {
    en: "Every piece is chosen for weight and opacity before it's chosen for print. Structured cuts you can wear to work, to prayer, or to travel.",
    ar: "كل قطعة تُختار من حيث الوزن والشفافية قبل النقشة. قصات مهيكلة تصلح للعمل والصلاة والسفر.",
  },
  exploreCta: { en: "Explore", ar: "استكشفي" },

  // Popular products
  newArrivalsTitle: { en: "New Arrivals", ar: "وصل حديثًا" },

  // Testimonial
  testimonialTitle: { en: "In Their Words", ar: "بكلماتهن" },

  // Sizing strip
  sizingStrip: {
    en: "Sizes EU 36–46. Not sure which is yours?",
    ar: "المقاسات من 36 إلى 46 أوروبي. لست متأكدة من مقاسك؟",
  },
  sizingStripLink: { en: "See the size guide", ar: "اطّلعي على دليل المقاسات" },

  // Newsletter
  newsletterTitle: { en: "Be first to know", ar: "كوني أول من يعلم" },
  newsletterBody: {
    en: "New arrivals and restocks, once in a while — no spam.",
    ar: "وصولات جديدة وإعادة تخزين بين الحين والآخر — بدون إزعاج.",
  },
  newsletterPlaceholder: { en: "Your email", ar: "بريدك الإلكتروني" },
  newsletterCta: { en: "Subscribe", ar: "اشتركي" },

  // Footer
  footerQuote: {
    en: "Modest wear, done modern.",
    ar: "أناقة محتشمة، بروح عصرية.",
  },
  footerAbout: { en: "About us", ar: "من نحن" },
  footerServices: { en: "Services", ar: "خدماتنا" },
  footerShop: { en: "Shop", ar: "المتجر" },
  footerContact: { en: "Contact us", ar: "اتصلي بنا" },
  footerTeam: { en: "Our team", ar: "فريقنا" },
  footerPrivacy: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  footerTerms: { en: "Terms & Conditions", ar: "الشروط والأحكام" },
};

export default translations;
