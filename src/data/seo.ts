/* ------------------------------------------------------------------ */
/* SEO — منبع واحد متادیتای صفحات                                      */
/* title / description / canonical / social metadata — برای هر مسیر     */
/* ------------------------------------------------------------------ */

export const SITE_URL = 'https://www.giig-invest.ir';
export const SITE_NAME = 'گروه صنعتی و سرمایه‌گذاری حسن قاسمی';

/** تصویر پیش‌فرض Open Graph (لوگو) */
export const DEFAULT_OG_IMAGE = {
  src: '/logo.webp',
  width: 1268,
  height: 1241,
  alt: 'لوگوی گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
} as const;

export interface PageSeo {
  /** <title> و og:title / twitter:title */
  title: string;
  /** meta description و og:description / twitter:description */
  description: string;
  /** عبارت‌های کلیدی توصیفی هر صفحه */
  keywords?: string;
  /** مسیر canonical (og:url) — صفحات تکراری به مسیر اصلی اشاره کنند */
  path: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  /** og:type — پیش‌فرض «website» */
  type?: string;
}

const BRAND_KEYWORDS = 'حسن قاسمی, گروه صنعتی و سرمایه‌گذاری حسن قاسمی, هلدینگ حسن قاسمی, مشهد';

export const homeSeo: PageSeo = {
  path: '/',
  title: 'حسن قاسمی | گروه صنعتی و سرمایه‌گذاری در مشهد',
  description:
    'گروه صنعتی و سرمایه‌گذاری حسن قاسمی در مشهد؛ فعال در فولاد و آهن‌آلات، صادرات، املاک، ساختمان و سرمایه‌گذاری، همراه با مرکز دانش و آموزش کسب‌وکار.',
  keywords: `${BRAND_KEYWORDS}, فولاد و آهن‌آلات, صادرات, املاک مشهد, سرمایه‌گذاری, ساختمان و عمران, آموزش کسب‌وکار`,
  image: DEFAULT_OG_IMAGE.src,
  imageWidth: DEFAULT_OG_IMAGE.width,
  imageHeight: DEFAULT_OG_IMAGE.height,
  imageAlt: DEFAULT_OG_IMAGE.alt,
};

export const pagesSeo: Record<string, PageSeo> = {
  '/': homeSeo,

  '/about': {
    path: '/about',
    title: 'حسن قاسمی | رزومه، سوابق مدیریتی و فعالیت‌ها',
    description:
      'درباره حسن قاسمی، مدیر و کارآفرین؛ آشنایی با سوابق مدیریتی، مسیر حرفه‌ای و فعالیت‌ها در صنعت، فولاد، ساختمان، املاک، بازرگانی و سرمایه‌گذاری.',
    keywords: `${BRAND_KEYWORDS}, رزومه حسن قاسمی, سوابق مدیریتی حسن قاسمی, کارآفرین ایرانی`,
    image: '/images/about/hassan-ghasemi.webp',
    imageWidth: 1402,
    imageHeight: 1122,
    imageAlt: 'حسن قاسمی، مدیر و بنیان‌گذار گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
    type: 'profile',
  },

  '/steel': {
    path: '/steel',
    title: 'فروش فولاد و آهن‌آلات | گروه حسن قاسمی',
    description:
      'معرفی خدمات و محصولات فولادی، خرید و فروش مقاطع فولادی و آهن‌آلات، تولید پایه بتنی و خرید اعتباری؛ ارتباط با گروه صنعتی و سرمایه‌گذاری حسن قاسمی در مشهد.',
    keywords: `${BRAND_KEYWORDS}, فروش فولاد, خرید آهن‌آلات, مقاطع فولادی, پایه بتنی, خرید اعتباری فولاد`,
    image: '/images/departement-hero/steel_hero.webp',
    imageWidth: 1976,
    imageHeight: 796,
    imageAlt: 'دپارتمان فولاد و محصولات فلزی گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
  },

  '/construction': {
    path: '/construction',
    title: 'ساخت‌وساز و مشارکت در ساخت | حسن قاسمی در مشهد',
    description:
      'بررسی اولیه فرصت‌های ساخت‌وساز، مشارکت در ساخت، بازسازی و توسعه ملک با گروه حسن قاسمی در مشهد؛ خدمات تخصصی و اجرایی، حسب مورد و با همکاری عوامل دارای صلاحیت.',
    keywords: `${BRAND_KEYWORDS}, مشارکت در ساخت مشهد, ساخت‌وساز, بازسازی ساختمان, توسعه ملک, عمران`,
    image: '/images/departement-hero/construction-hero.webp',
    imageWidth: 1915,
    imageHeight: 821,
    imageAlt: 'تصویر مفهومی ساختمان و عمران گروه حسن قاسمی؛ این تصویر نمونه‌کار اجراشده نیست',
  },

  '/export': {
    path: '/export',
    title: 'صادرات و تجارت بین‌الملل | گروه حسن قاسمی',
    description:
      'معرفی ظرفیت‌ها و فرصت‌های همکاری در صادرات و تجارت بین‌الملل با گروه صنعتی و سرمایه‌گذاری حسن قاسمی؛ بررسی بازارهای هدف و زمینه‌های همکاری تجاری.',
    keywords: `${BRAND_KEYWORDS}, صادرات, تجارت بین‌الملل, همکاری تجاری, صادرات فولاد`,
  },

  '/realestate': {
    path: '/realestate',
    title: 'املاک مشهد و سرمایه‌گذاری ملکی | حسن قاسمی',
    description:
      'معرفی و بررسی اولیه فرصت‌های املاک مسکونی، تجاری و صنعتی در مشهد و خراسان رضوی؛ اطلاعات ملک و درخواست همکاری با گروه صنعتی و سرمایه‌گذاری حسن قاسمی.',
    keywords: `${BRAND_KEYWORDS}, املاک مشهد, خرید و فروش ملک, سرمایه‌گذاری املاک, املاک صنعتی, املاک تجاری`,
    image: '/images/departement-hero/realstate-hero.webp',
    imageWidth: 2103,
    imageHeight: 748,
    imageAlt: 'املاک مشهد و فرصت‌های سرمایه‌گذاری ملکی با گروه حسن قاسمی',
  },

  '/investment': {
    path: '/investment',
    title: 'فرصت‌های سرمایه‌گذاری در مشهد | حسن قاسمی',
    description:
      'بررسی اولیه فرصت‌های سرمایه‌گذاری در فولاد، زمین، املاک و پروژه‌های ساختمانی با گروه حسن قاسمی؛ ارزیابی اقتصادی و ریسک هر پیشنهاد بر پایه اطلاعات و مستندات آن.',
    keywords: `${BRAND_KEYWORDS}, سرمایه‌گذاری در مشهد, سرمایه‌گذاری در فولاد, سرمایه‌گذاری املاک, مشارکت در پروژه, ارزیابی اقتصادی`,
    image: '/images/departement-hero/investment-hero.webp',
    imageWidth: 2138,
    imageHeight: 735,
    imageAlt: 'فرصت‌های سرمایه‌گذاری در فولاد، املاک و ساختمان با گروه حسن قاسمی',
  },

  '/news': {
    path: '/news',
    title: `اخبار و تحلیل بازار فولاد و مسکن | ${SITE_NAME}`,
    description:
      'اخبار و تحلیل‌های صنعت فولاد، مسکن و اقتصاد؛ پوشش روندهای بازار، نوآوری و مقررات در رسانه گروه صنعتی و سرمایه‌گذاری حسن قاسمی.',
    keywords: `${BRAND_KEYWORDS}, اخبار فولاد, تحلیل بازار مسکن, اخبار صنعت, اقتصاد ایران`,
  },

  '/projects': {
    path: '/projects',
    title: `پروژه‌ها و فعالیت‌ها | ${SITE_NAME}`,
    description:
      'معرفی پروژه‌ها و فعالیت‌های صنعتی، عمرانی، صادراتی و ساختمانی گروه حسن قاسمی؛ اطلاعات هر پروژه بر اساس سوابق و مستندات تأییدشده منتشر می‌شود.',
    keywords: `${BRAND_KEYWORDS}, پروژه‌های صنعتی, پروژه‌های عمرانی, پروژه ساختمانی, سوابق کاری`,
  },

  '/education': {
    path: '/education',
    title: `آموزش صنعت، فولاد و کسب‌وکار | ${SITE_NAME}`,
    description:
      'محتوای آموزشی و مهارت‌افزایی در صنعت فولاد، ساختمان، املاک، سرمایه‌گذاری، صادرات و توسعه کسب‌وکار در مرکز دانش و آموزش گروه حسن قاسمی.',
    keywords: `${BRAND_KEYWORDS}, آموزش صنعت فولاد, آموزش سرمایه‌گذاری, آموزش کسب‌وکار, آموزش ساختمان`,
    image: DEFAULT_OG_IMAGE.src,
    imageWidth: DEFAULT_OG_IMAGE.width,
    imageHeight: DEFAULT_OG_IMAGE.height,
    imageAlt: 'مرکز دانش و آموزش گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
  },

  '/contact': {
    path: '/contact',
    title: 'تماس با حسن قاسمی | راه‌های همکاری در مشهد',
    description:
      'راه‌های تماس و درخواست همکاری تجاری، خرید اعتباری، صادرات یا سرمایه‌گذاری با گروه صنعتی و سرمایه‌گذاری حسن قاسمی در مشهد، بلوار امامت.',
    keywords: `${BRAND_KEYWORDS}, تماس با حسن قاسمی, همکاری تجاری, آدرس دفتر مشهد`,
  },

  '/offices': {
    path: '/offices',
    title: 'آدرس دفتر گروه حسن قاسمی در مشهد',
    description:
      'نشانی و اطلاعات دفاتر گروه صنعتی و سرمایه‌گذاری حسن قاسمی در مشهد و راهنمای ثبت درخواست همکاری یا نمایندگی.',
    keywords: `${BRAND_KEYWORDS}, آدرس دفتر حسن قاسمی, دفتر مشهد, نمایندگی`,
  },

  /* مسیر تکراری (همان صفحه خانه) — canonical به خانه اشاره می‌کند */
  '/departments': { ...homeSeo, path: '/' },
};

/** متادیتای پیش‌فرض برای مسیرهای شناخته‌نشده */
export const defaultSeo = homeSeo;
