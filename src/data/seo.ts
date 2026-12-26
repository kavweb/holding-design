/* ------------------------------------------------------------------ */
/* SEO — منبع واحد متادیتای صفحات                                      */
/* title / description / canonical / og:url / تصویر — برای هر مسیر      */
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
  /** مسیر canonical (og:url) — صفحات تکراری به مسیر اصلی اشاره کنند */
  path: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  /** og:type — پیش‌فرض «website» */
  type?: string;
}

export const homeSeo: PageSeo = {
  path: '/',
  title: `${SITE_NAME} | هلدینگ سرمایه‌گذاری فولاد، صادرات و املاک`,
  description:
    'گروه صنعتی و سرمایه‌گذاری حسن قاسمی؛ فعالیت در فولاد، صادرات، املاک و سرمایه‌گذاری، همراه با مرکز دانش و آموزش و توسعه محتوای کاربردی برای کسب‌وکارها در مشهد.',
  image: DEFAULT_OG_IMAGE.src,
  imageWidth: DEFAULT_OG_IMAGE.width,
  imageHeight: DEFAULT_OG_IMAGE.height,
  imageAlt: DEFAULT_OG_IMAGE.alt,
};

export const pagesSeo: Record<string, PageSeo> = {
  '/': homeSeo,

  '/about': {
    path: '/about',
    title: `حسن قاسمی | مدیر و بنیان‌گذار ${SITE_NAME}`,
    description:
      'حسن قاسمی، کارآفرین و مدیر ارشد توسعه کسب‌وکار و سرمایه‌گذاری با بیش از ۲۰ سال تجربه در صنعت و فولاد، ساختمان و عمران، املاک و مستغلات، سرمایه‌گذاری و بازرگانی در مشهد. رزومه، سوابق مدیریتی، تحصیلات و راه‌های ارتباطی.',
    image: '/images/about/hassan-ghasemi.webp',
    imageWidth: 1402,
    imageHeight: 1122,
    imageAlt: 'حسن قاسمی، مدیر و بنیان‌گذار گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
    type: 'profile',
  },

  '/steel': {
    path: '/steel',
    title: `صنعت، فروش و ملزومات فلزی | ${SITE_NAME}`,
    description:
      'خرید و فروش مقاطع فولادی، تولید پایه بتنی، خرید اعتباری LC، آموزش و توسعه مهارت و شبکه نمایندگی‌ها با گروه صنعتی و سرمایه‌گذاری حسن قاسمی.',
  },

  '/construction': {
    path: '/construction',
    title: `ساختمان، عمران و توسعه پروژه‌ها | ${SITE_NAME}`,
    description:
      'دپارتمان ساختمان و عمران GIIG؛ بررسی همکاری در ساخت‌وساز، مشارکت در ساخت، بازسازی، دکوراسیون داخلی، مدیریت پروژه و تأمین ملزومات ساختمانی بر اساس ظرفیت و صلاحیت عوامل.',
    image: '/images/departement-hero/construction-hero.webp',
    imageWidth: 1915,
    imageHeight: 821,
    imageAlt: 'تصویر مفهومی دپارتمان ساختمان، عمران و توسعه پروژه‌های GIIG؛ نه نمونه‌کار واقعی',
  },

  '/export': {
    path: '/export',
    title: `صادرات و تجارت بین‌الملل | ${SITE_NAME}`,
    description:
      'توسعه صادرات به بازارهای هدف از جمله روسیه، آذربایجان، عراق، ترکیه، کشورهای خلیج فارس و اروپا؛ فرصت‌های همکاری صادراتی با هلدینگ حسن قاسمی.',
  },

  '/realestate': {
    path: '/realestate',
    title: 'املاک مشهد | سرمایه‌گذاری املاک حسن قاسمی - GIIG',
    description:
      'املاک حسن قاسمی و GIIG در مشهد؛ معرفی ملک و پروژه‌های مسکونی، تجاری و صنعتی، فرصت‌های سرمایه‌گذاری املاک و بررسی اولیه اطلاعات در خراسان رضوی و دیگر بازارها.',
    image: '/images/departement-hero/realstate-hero.webp',
    imageWidth: 2103,
    imageHeight: 748,
    imageAlt: 'املاک مشهد و سرمایه‌گذاری املاک با گروه صنعتی و سرمایه‌گذاری حسن قاسمی GIIG',
  },

  '/investment': {
    path: '/investment',
    title: 'سرمایه‌گذاری در فولاد و املاک | دپارتمان GIIG',
    description:
      'فرصت‌های سرمایه‌گذاری در فولاد، زمین و املاک و پروژه‌های ساختمانی؛ امکان‌سنجی اقتصادی، مشارکت و مدیریت ریسک پروژه در مشهد با GIIG حسن قاسمی.',
    image: '/images/departement-hero/investment-hero.webp',
    imageWidth: 2138,
    imageHeight: 735,
    imageAlt: 'دپارتمان سرمایه‌گذاری GIIG؛ بررسی فرصت‌های فولاد، املاک و پروژه‌های ساختمانی',
  },

  '/news': {
    path: '/news',
    title: `اخبار و رویدادهای تخصصی | ${SITE_NAME}`,
    description:
      'رسانه تحلیلی صنعت فولاد، مسکن و اقتصاد با پوشش اخبار، تحلیل بازار، نوآوری و قوانین از گروه صنعتی و سرمایه‌گذاری حسن قاسمی.',
  },

  '/projects': {
    path: '/projects',
    title: `پروژه‌ها و فعالیت‌ها | ${SITE_NAME}`,
    description:
      'پروژه‌های صنعتی و عمرانی، صادراتی و ساختمانی گروه؛ طرح‌های در حال اجرا و تکمیل‌شده با جزئیات فنی و تصاویر.',
  },

  '/education': {
    path: '/education',
    title: `مرکز دانش و آموزش | ${SITE_NAME}`,
    description:
      'مرکز دانش و آموزش GIIG با محورهای یادگیری کاربردی در صنعت فولاد، ساختمان و املاک، سرمایه‌گذاری، صادرات و توسعه کسب‌وکار؛ محتوای آموزشی و برنامه‌های مهارت‌افزایی.',
    image: DEFAULT_OG_IMAGE.src,
    imageWidth: DEFAULT_OG_IMAGE.width,
    imageHeight: DEFAULT_OG_IMAGE.height,
    imageAlt: 'مرکز دانش و آموزش گروه صنعتی و سرمایه‌گذاری حسن قاسمی GIIG',
  },

  '/contact': {
    path: '/contact',
    title: `تماس و همکاری | ${SITE_NAME}`,
    description:
      'برای درخواست همکاری تجاری، خرید اعتباری، صادرات یا سرمایه‌گذاری با گروه صنعتی و سرمایه‌گذاری حسن قاسمی تماس بگیرید. مشهد، بلوار امامت.',
  },

  '/offices': {
    path: '/offices',
    title: `دفاتر منطقه‌ای | ${SITE_NAME}`,
    description:
      'دفاتر منطقه‌ای گروه صنعتی و سرمایه‌گذاری حسن قاسمی در مشهد؛ آدرس دفاتر، نقشه مناطق و درخواست نمایندگی جدید.',
  },

  /* مسیر تکراری (همان صفحه خانه) — canonical به خانه اشاره می‌کند */
  '/departments': { ...homeSeo, path: '/' },
};

/** متادیتای پیش‌فرض برای مسیرهای شناخته‌نشده */
export const defaultSeo = homeSeo;
