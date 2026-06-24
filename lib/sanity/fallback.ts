import type { BlogPost, Category } from "@/lib/sanity/types";

export const fallbackCategories: Category[] = [
  {
    _id: "cat-frontend",
    title: "فرانت‌اند",
    slug: "frontend",
    description: "یادداشت‌هایی درباره React، Next.js و تجربه ساخت محصول.",
  },
  {
    _id: "cat-performance",
    title: "کارایی وب",
    slug: "web-performance",
    description: "بهینه‌سازی، Lighthouse، Web Vitals و تجربه سریع‌تر.",
  },
  {
    _id: "cat-systems",
    title: "سیستم‌های محصول",
    slug: "product-systems",
    description: "طراحی سیستم، داشبورد، معماری و ابزارهای reusable.",
  },
];

export const fallbackPosts: BlogPost[] = [
  {
    _id: "fallback-next-performance",
    title: "ساخت تجربه سریع در Next.js",
    slug: "fast-nextjs-product-experience",
    excerpt:
      "چند نکته عملی برای کم کردن زمان بارگذاری، کنترل CLS و ساخت صفحات محصولی که سریع و پایدار حس می‌شوند.",
    categories: [fallbackCategories[1]],
    publishedAt: "2026-06-20T10:00:00.000Z",
    readingTime: 5,
    isPinnedInBlog: true,
    isPinnedInLanding: true,
    seoDescription: "یادداشتی فارسی درباره بهینه‌سازی تجربه کاربری، CLS و سرعت در Next.js.",
    content: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "برای ساخت یک محصول سریع، فقط minify کردن JavaScript کافی نیست. باید از ابتدا برای تصاویر، ارتفاع ثابت، data fetching و مرزهای client component تصمیم درست گرفت.",
          },
        ],
      },
      {
        _type: "block",
        style: "h2",
        children: [{ _type: "span", text: "نقطه شروع" }],
      },
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "اول مسیر critical را سبک نگه دارید، سپس کامپوننت‌های تزئینی مثل canvas و cursor effect را با dynamic import جدا کنید.",
          },
        ],
      },
    ],
  },
  {
    _id: "fallback-design-system",
    title: "چرا design system برای تیم فرانت‌اند مهم است؟",
    slug: "frontend-design-system",
    excerpt:
      "Design system فقط مجموعه‌ای از کامپوننت‌ها نیست؛ یک قرارداد محصولی برای سرعت، کیفیت و هماهنگی تیم است.",
    categories: [fallbackCategories[2], fallbackCategories[0]],
    publishedAt: "2026-06-12T10:00:00.000Z",
    readingTime: 4,
    isPinnedInLanding: true,
    seoDescription: "نگاهی کوتاه به نقش design system در سرعت توسعه و کیفیت UI.",
    content: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "وقتی هر تیم یک الگوی متفاوت برای فرم، جدول، رنگ، empty state و error state داشته باشد، محصول آرام‌آرام گران و کند می‌شود.",
          },
        ],
      },
    ],
  },
  {
    _id: "fallback-auth-bff",
    title: "Keycloak، BFF و مرزهای امن در فرانت‌اند",
    slug: "keycloak-bff-frontend-boundaries",
    excerpt:
      "یک الگوی ساده برای اینکه auth در محصول قابل کنترل، امن‌تر و کمتر پراکنده باشد.",
    categories: [fallbackCategories[0], fallbackCategories[2]],
    publishedAt: "2026-06-05T10:00:00.000Z",
    readingTime: 6,
    isPinnedInBlog: true,
    seoDescription: "یادداشتی درباره Keycloak، BFF و معماری authentication در فرانت‌اند.",
    content: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "هرچه منطق authentication از UI جدا‌تر و contract آن مشخص‌تر باشد، debugging و توسعه قابلیت‌های آینده ساده‌تر می‌شود.",
          },
        ],
      },
    ],
  },
  {
    _id: "fallback-dashboard",
    title: "ساخت داشبوردی که تیم واقعاً بتواند با آن کار کند",
    slug: "usable-backoffice-dashboard",
    excerpt:
      "داشبورد خوب باید قابل scan، قابل اعتماد و برای کارهای تکراری سریع باشد، نه فقط زیبا.",
    categories: [fallbackCategories[2]],
    publishedAt: "2026-05-27T10:00:00.000Z",
    readingTime: 3,
    seoDescription: "چند اصل کاربردی برای طراحی و توسعه back-office dashboard.",
    content: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "در ابزارهای عملیاتی، density، keyboard flow، وضعیت‌های loading و خطا، و کیفیت جدول‌ها از hero section مهم‌ترند.",
          },
        ],
      },
    ],
  },
];

