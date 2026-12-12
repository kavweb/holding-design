// src/pages/About.tsx
// صفحه «درباره ما / حسن قاسمی» — هماهنگ با دیزاین سایت (تم روز/شب با متغیرهای index.css)
import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Target,
  Eye,
  Award,
  Briefcase,
  // GraduationCap,
  Phone,
  Mail,
  MapPin,
  Globe,
  Instagram,
  Quote,
  Compass,
  Landmark,
  Megaphone,
  Check,
  Users,
  Star,
  Heart,
  Images,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  SEO                                                                */
/* ------------------------------------------------------------------ */
const SITE_URL = 'https://www.giig-invest.ir'; // در صورت نیاز تغییر دهید
const PAGE_TITLE =
  ' حسن قاسمی | مدیر و بنیان‌گذار گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی';
const PAGE_DESC =
  ' حسن قاسمی، کارآفرین و مدیر ارشد توسعه کسب‌وکار و سرمایه‌گذاری با بیش از ۲۰ سال تجربه در صنعت و فولاد، ساختمان و عمران، املاک و مستغلات، سرمایه‌گذاری و بازرگانی در مشهد. رزومه، سوابق مدیریتی، تحصیلات و راه‌های ارتباطی.';

const jsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'حسن قاسمی',
  alternateName: 'Hassan Ghasemi',
  honorificPrefix: 'مشاور استراتژی‌های بازاریابی در صنعت فولاد و ملک | تحلیل‌گر برند',
  jobTitle: 'مدیر و بنیان‌گذار گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی',
  description: PAGE_DESC,
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/about/hassan-ghasemi.webp`,
  email: 'mailto:info@giig-invest.ir',
  address: { '@type': 'PostalAddress', addressLocality: 'مشهد', addressCountry: 'IR' },
  worksFor: {
    '@type': 'Organization',
    name: 'گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی',
    url: SITE_URL,
  },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'دانشگاه فردوسی مشهد' },
    { '@type': 'CollegeOrUniversity', name: 'دانشگاه صنعتی مالک‌اشتر شاهین‌شهر اصفهان' },
  ],
  knowsAbout: [
    'مدیریت راهبردی',
    'توسعه کسب‌وکار',
    'سرمایه‌گذاری',
    'ساختمان و عمران',
    'املاک و مستغلات',
    'تجارت و بازرگانی فولاد',
    'ERP و CRM',
  ],
  sameAs: [
    'https://www.instagram.com/10024.ir',
    'https://www.instagram.com/giig_invest',
    'https://www.10024.ir',
  ],
};

function useSeo() {
  useEffect(() => {
    document.title = PAGE_TITLE;
    const setMeta = (attr: 'name' | 'property', key: string, content: string): void => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };
    setMeta('name', 'description', PAGE_DESC);
    setMeta('property', 'og:title', PAGE_TITLE);
    setMeta('property', 'og:description', PAGE_DESC);
    setMeta('property', 'og:type', 'profile');
    setMeta('property', 'og:image', `${SITE_URL}/images/about/hassan-ghasemi.webp`);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', `${SITE_URL}/about`);
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */
const IMG = '/images/about'; // تصاویر را در public/images/about قرار دهید

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
/** [نام فایل تصویر, متن alt] */
type ImgTuple = [file: string, alt: string];

interface FocusArea {
  fa: string;
  en: string;
  icon: LucideIcon;
}
interface Pillar {
  t: string;
  d: string;
}
interface Experience {
  id: string;
  title: string;
  field: string;
  desc: string;
  items: string[];
}
interface TitledList {
  t: string;
  items: string[];
}
interface GroupExperience {
  title: string;
  field: string;
  desc: string;
  axes: TitledList[];
}
// interface Education {
//   t: string;
//   u: string;
// }
interface Achievement {
  n: string;
  l: string;
}
interface RoleModel {
  name: string;
  sub: string;
  text: string;
  img: string;
}
interface GalleryGroup {
  t: string;
  d: string | null;
  imgs: ImgTuple[];
}
interface GratitudeItem {
  t: string;
  imgs: ImgTuple[];
}
interface Gratitude {
  intro: string[];
  items: GratitudeItem[];
}


const focusAreas: FocusArea[] = [
  { fa: 'مدیریت استراتژیک', en: 'Strategic Management', icon: Compass },
  { fa: 'توسعه کسب‌وکار', en: 'Business Development', icon: Briefcase },
  { fa: 'سرمایه‌گذاری', en: 'Investment', icon: Landmark },
  { fa: 'بازاریابی و توسعه بازار', en: 'Market Development', icon: Megaphone },
];

const strategicView: string[] = [
  'من، حسن قاسمی، فعالیت حرفه‌ای خود را با یک باور اساسی دنبال می‌کنم: توسعه پایدار زمانی شکل می‌گیرد که تجربه، دانش، سرمایه و فرصت‌های اقتصادی در مسیر درستی به یکدیگر متصل شوند.',
  'رویکرد مدیریتی من بر شناسایی ظرفیت‌های اقتصادی، توسعه بازار، ایجاد فرصت‌های سرمایه‌گذاری، تقویت همکاری‌های تجاری و طراحی راهکارهای مؤثر برای رشد کسب‌وکارها استوار است.',
  'در مسیر فعالیت حرفه‌ای، تمرکز من بر حوزه‌های صنعت و فولاد، ساختمان و عمران، املاک و مستغلات، سرمایه‌گذاری و تجارت بوده است؛ حوزه‌هایی که با وجود تفاوت‌های تخصصی، در یک نقطه مشترک هستند: ایجاد ارزش اقتصادی، توسعه ظرفیت‌های موجود و ساختن فرصت‌های جدید.',
  'باور دارم مدیریت موفق تنها به اداره مجموعه‌ها و پیشبرد فعالیت‌های روزمره محدود نمی‌شود؛ بلکه مستلزم شناخت عمیق بازار، تصمیم‌گیری هوشمندانه، مدیریت منابع، اعتمادسازی و ایجاد ارتباطات مؤثر میان فعالان اقتصادی است.',
  'با همین رویکرد، گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی را با هدف ایجاد بستری برای هم‌افزایی ظرفیت‌های صنعتی، ساختمانی، تجاری و سرمایه‌گذاری دنبال می‌کنم؛ مجموعه‌ای که مأموریت آن فراتر از ارائه محصولات و خدمات، ایجاد ارتباطات پایدار، توسعه همکاری‌های اقتصادی و مشارکت در شکل‌گیری فرصت‌های ارزش‌آفرین است.',
];

const managementVision: string[] = [
  'نگاه من به آینده، توسعه فعالیت‌ها در مقیاس ملی و گسترش ارتباطات و همکاری‌های بین‌المللی است. معتقدم با تکیه بر تخصص، شفافیت، تعهد و شناخت فرصت‌ها می‌توان زمینه‌ساز همکاری‌های بزرگ‌تر و خلق ارزش ماندگار شد.',
];
const managementGoal =
  'هدف من تنها انجام یک معامله یا اجرای یک پروژه نیست؛ هدف، ساختن روابطی است که به اعتماد، همکاری و موفقیت مشترک منتهی شوند.';
const slogan = 'تجربه در کنار شما، اعتماد در مسیر ما، توسعه در آینده.';

const profileIntro: string[] = [
  ' حسن قاسمی، مدیر و کارآفرین با بیش از ۲۰ سال تجربه مستمر در حوزه‌های مدیریت، کارآفرینی، توسعه کسب‌وکار، سرمایه‌گذاری، صنعت ساختمان، املاک، بازرگانی و طراحی ساختارهای سازمانی است.',
  'مسیر حرفه‌ای ایشان از سال ۱۳۸۵ با فعالیت در حوزه فروش، بازاریابی و کسب‌وکار آغاز شده و در ادامه با تأسیس، راه‌اندازی و مدیریت مجموعه‌های مختلف در حوزه‌های ساختمانی، دکوراسیون داخلی، مشارکت در ساخت، املاک، تجارت خودرو و رسانه تخصصی توسعه یافته است.',
  'تجربه راهبری پروژه‌های ساختمانی، ایجاد واحدهای عملیاتی، توسعه شبکه‌های فروش، طراحی مدل‌های مشارکت و سرمایه‌گذاری، سازماندهی منابع انسانی و بازمهندسی فرآیندهای کسب‌وکار، از مهم‌ترین محورهای سوابق حرفه‌ای ایشان محسوب می‌شود.',
];
const pillars: Pillar[] = [
  { t: 'راهبرد (Strategy)', d: 'تحلیل بازار، طراحی مدل کسب‌وکار، تدوین برنامه توسعه و شناسایی فرصت‌های سرمایه‌گذاری.' },
  { t: 'مدیریت (Management)', d: 'طراحی ساختار سازمانی، مدیریت منابع انسانی، توسعه فروش و راهبری عملیات.' },
  { t: 'اجرا (Execution)', d: 'تبدیل ایده‌ها و فرصت‌های اقتصادی به پروژه‌ها، واحدهای عملیاتی و کسب‌وکارهای قابل توسعه.' },
];
const currentFocus =
  'تمرکز حرفه‌ای فعلی بر مدیریت گروه‌های صنعتی و سرمایه‌گذاری، توسعه پروژه‌های کلان، تأمین و بازرگانی محصولات فولادی، توسعه بازار ساختمان و املاک و طراحی زیرساخت‌های مدیریتی و فناوری اطلاعات برای کسب‌وکارهای صنعتی و ساختمانی است.';

const competencies: string[] = [
  'مدیریت راهبردی و توسعه کسب‌وکار',
  'کارآفرینی و راه‌اندازی مجموعه‌های اقتصادی',
  'مدیریت سرمایه‌گذاری و توسعه فرصت‌های تجاری',
  'طراحی ساختار سازمانی و مدیریت منابع انسانی',
  'مدیریت فروش، بازاریابی و توسعه شبکه‌های تجاری',
  'مدیریت پروژه‌های ساختمانی و عمرانی',
  'مشارکت در ساخت و مدل‌های سرمایه‌گذاری ملکی',
  'مدیریت املاک و توسعه دپارتمان‌های تخصصی',
  'مدیریت تولید و پروژه‌های دکوراسیون داخلی',
  'مدیریت بازرگانی و زنجیره تأمین محصولات صنعتی',
  'توسعه بازار آهن‌آلات و محصولات فولادی',
  'طراحی و بازمهندسی فرآیندهای سازمانی',
  'طراحی و بازتعریف سیستم‌های ERP',
  'آموزش، توانمندسازی و توسعه مهارت‌های فروش',
  'مدیریت قراردادها و فرآیندهای حقوقی کسب‌وکار',
  'توسعه همکاری‌های تجاری و جذب نمایندگی',
  'مدیریت رسانه و توسعه برندهای تخصصی',
  'طراحی مدل‌های مشارکت، همکاری و درآمدزایی',
];

const experiences: Experience[] = [
  {
    id: 'parsa-building',
    title: 'مدیریت برند ساختمانی پارسه',
    field: 'ساختمان، ساخت‌وساز و بازسازی',
    desc: 'راه‌اندازی، مدیریت و توسعه برند ساختمانی پارسه با تمرکز بر ساخت‌وساز، بازسازی و مدیریت پروژه‌های ساختمانی.',
    items: [
      'مدیریت و راهبری ۱۳ واحد عملیاتی مرتبط با فعالیت‌های ساختمانی و بازسازی.',
      'مدیریت ساخت ۶ ساختمان از مرحله صفر و آغاز عملیات اجرایی تا تکمیل پروژه.',
      'راهبری پروژه‌های ساختمانی دو تا شش طبقه.',
      'مدیریت پروژه‌های مسکونی با ظرفیت دو تا ۱۹ واحد.',
      'برنامه‌ریزی و هماهنگی عملیات اجرایی و عوامل فنی.',
      'مدیریت فرآیندهای تأمین مصالح، منابع و خدمات مورد نیاز پروژه‌ها.',
      'سازماندهی فعالیت‌های اجرایی و کنترل مراحل پیشرفت پروژه.',
      'توسعه ظرفیت عملیاتی برند در حوزه ساخت و بازسازی.',
    ],
  },
  {
    id: 'parsa-decoration',
    title: 'مدیریت دکوراسیون داخلی پارسه',
    field: 'طراحی، تولید و اجرای دکوراسیون داخلی',
    desc: 'ایجاد و توسعه مجموعه تخصصی دکوراسیون داخلی با هدف ایجاد زنجیره یکپارچه طراحی، تولید و اجرای محصولات چوبی و دکوراتیو.',
    items: [
      'راه‌اندازی ظرفیت تولید کابینت، میز تلویزیون، درب و کمد دیواری.',
      'مدیریت طراحی و اجرای پروژه‌های دکوراسیون داخلی.',
      'توسعه فرآیند تولید با متریال‌های مختلف شامل ملامینه، MDF، وکیوم، روکش چوب و چوب تمام‌طبیعی.',
      'مدیریت و اجرای ۲۴ پروژه متنوع دکوراسیون داخلی.',
      'ایجاد ارتباط میان طراحی، تولید، نصب و خدمات تحویل پروژه.',
      'مدیریت سفارش‌ها، منابع تولید و فرآیندهای اجرایی.',
      'توسعه قابلیت تولید سفارشی متناسب با نیاز پروژه‌های ساختمانی و مشتریان.',
    ],
  },
  {
    id: 'partnership',
    title: 'مدیریت کارگروه تخصصی مشارکت در ساخت',
    field: 'سرمایه‌گذاری ملکی، توسعه پروژه و مشارکت اقتصادی',
    desc: 'ایجاد بستر تخصصی همکاری میان مالکان زمین، سازندگان و سرمایه‌گذاران با هدف تبدیل دارایی‌های ملکی به فرصت‌های اقتصادی و پروژه‌های ساختمانی.',
    items: [
      'طراحی و ایجاد سازوکار ارتباط میان مالکان زمین و سازندگان.',
      'شناسایی فرصت‌های مشارکت در ساخت در مناطق ۹، ۱۰ و ۱۱ مشهد.',
      'طراحی مدل‌های همکاری و مشارکت اقتصادی.',
      'ایجاد شبکه ارتباطی میان سرمایه‌گذاران، مالکان و مجریان پروژه.',
      'مدیریت مذاکرات و فرآیندهای اولیه مشارکت.',
      'پیگیری و مدیریت ۹ پروژه مختلف مشارکت در ساخت.',
      'توسعه مدل‌های بهره‌برداری اقتصادی از دارایی‌های ملکی.',
    ],
  },
  {
    id: 'parsa-estate',
    title: 'مدیریت املاک پارسه',
    field: 'مدیریت املاک، معاملات و توسعه شبکه فروش',
    desc: 'راه‌اندازی و توسعه کسب‌وکار املاک پارسه با رویکرد ایجاد یک ساختار حرفه‌ای و توسعه‌پذیر در بازار معاملات ملکی.',
    items: [
      'آغاز فعالیت با محوریت مشارکت در ساخت و معاملات ملکی.',
      'تأسیس دفتر مستقل املاک.',
      'توسعه ساختار از یک دفتر به دو دفتر مستقل.',
      'تبدیل ساختار فعالیت به دپارتمان تخصصی املاک.',
      'توسعه بازار فروش در مناطق ۹، ۱۰ و ۱۱ مشهد و سایر مناطق شهر.',
      'فعالیت در حوزه خرید و فروش آپارتمان، زمین و املاک.',
      'توسعه فعالیت در حوزه زمین‌های خارج از محدوده شهری.',
      'پیگیری فرصت‌های تجاری و معاملات ملکی خارج از کشور.',
      'سازماندهی فرآیندهای فایلینگ، بازاریابی، جذب مشتری و فروش.',
      'توسعه شبکه ارتباطی با مالکان، سازندگان، خریداران و سرمایه‌گذاران.',
    ],
  },
  {
    id: 'parsa-car',
    title: 'مدیریت گالری خودرو پارسه',
    field: 'بازرگانی خودرو و توسعه تجارت',
    desc: 'ورود به حوزه تجارت خودرو با تمرکز بر شناسایی فرصت‌های تجاری، واردات و توسعه بازار خودروهای تخصصی و سنگین.',
    items: [
      'راه‌اندازی و مدیریت فعالیت‌های تجاری در حوزه خودرو.',
      'پیگیری فرآیند واردات خودرو از مسیر مرز ارمنستان با استفاده از سازوکار پلاک‌گذاری گذر موقت.',
      'شناسایی فرصت‌های تجاری در حوزه خودروهای سنگین.',
      'توسعه بازار خودروهای مورد نیاز بخش معدن و صنایع وابسته.',
      'ورود به حوزه نیازسنجی و تأمین خودروهای مرتبط با حمل‌ونقل و باربری.',
      'توسعه ارتباطات تجاری در بازار خودرو و ناوگان حمل‌ونقل.',
    ],
  },
  {
    id: 'media',
    title: 'مدیریت رسانه تخصصی و خبرگزاری املاک',
    field: 'رسانه، اطلاع‌رسانی و تحلیل بازار ساختمان',
    desc: 'طراحی و ایجاد یک بستر رسانه‌ای تخصصی با تمرکز بر انتشار اخبار صحیح، مستند و کارشناسی‌شده در حوزه املاک و ساختمان.',
    items: [
      'ایجاد رسانه تخصصی در حوزه بازار املاک.',
      'تمرکز بر اخبار و تحولات ساخت‌وساز و معاملات ملکی.',
      'توسعه محتوای کارشناسی در حوزه خرید، فروش و سرمایه‌گذاری.',
      'ایجاد بستر اطلاع‌رسانی برای فعالان بازار ساختمان.',
      'تلاش برای ارتقای کیفیت اطلاعات و تحلیل‌های منتشرشده در بازار املاک.',
      'توسعه ارتباط رسانه‌ای میان سازندگان، مشاوران و فعالان صنعت ساختمان.',
    ],
  },
];

const groupExperience: GroupExperience = {
  title: 'مدیریت گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی',
  field: 'صنعت، ساختمان، سرمایه‌گذاری و توسعه کسب‌وکار',
  desc: 'مدیریت و راهبری گروه صنعتی و سرمایه‌گذاری حسن قاسمی با تمرکز بر توسعه پروژه‌های کلان، توسعه بازار، سرمایه‌گذاری، ساخت‌وساز و تأمین ملزومات صنعتی و ساختمانی.',
  axes: [
    {
      t: 'مدیریت منابع انسانی و ساختار فروش',
      items: [
        'طراحی و بازمهندسی ساختار سازمانی.',
        'جذب، سازماندهی و توسعه منابع انسانی.',
        'طراحی نظام ارزیابی عملکرد و مدیریت بهره‌وری.',
        'ایجاد ساختار تخصصی فروش و مدیریت تیم‌های تجاری.',
        'تدوین فرآیندهای فروش، بازاریابی و ارتباط با مشتریان.',
      ],
    },
    {
      t: 'مدیریت سرمایه‌گذاری و جذب نمایندگی',
      items: [
        'شناسایی فرصت‌های سرمایه‌گذاری.',
        'طراحی مدل‌های مشارکت و همکاری اقتصادی.',
        'جذب سرمایه‌گذار و توسعه شبکه شرکای تجاری.',
        'طراحی ساختار اعطای نمایندگی و توسعه شبکه فروش.',
        'توسعه بازار و گسترش فعالیت‌های تجاری.',
      ],
    },
    {
      t: 'آموزش فروش و مدیریت امور حقوقی',
      items: [
        'طراحی و برگزاری دوره‌های تخصصی فروش املاک.',
        'طراحی و برگزاری دوره‌های تخصصی فروش آهن‌آلات.',
        'آموزش مذاکره، بازاریابی و مدیریت ارتباط با مشتری.',
        'تدوین ساختار قراردادهای تجاری و معاملاتی.',
        'مدیریت امور حقوقی و قراردادی مرتبط با معاملات ملکی، آهن‌آلات و همکاری‌های تجاری.',
      ],
    },
    {
      t: 'بازتعریف سیستم ERP برای مشاغل ساختمان و صنعت',
      items: [
        'تحلیل و بازمهندسی فرآیندهای کسب‌وکارهای ساختمانی و صنعتی.',
        'طراحی معماری یکپارچه سیستم برنامه‌ریزی منابع سازمانی (ERP).',
        'طراحی فرآیندهای خرید، فروش، انبار، مالی و حسابداری.',
        'توسعه ماژول‌های مدیریت پروژه‌های ساختمانی و صنعتی.',
        'یکپارچه‌سازی سیستم مدیریت ارتباط با مشتریان (CRM).',
        'طراحی زیرساخت اطلاعاتی برای مدیریت املاک، آهن‌آلات، پیمانکاری و خدمات فنی.',
        'ایجاد داشبوردهای مدیریتی و سیستم گزارش‌گیری عملکرد.',
      ],
    },
    {
      t: 'توسعه صنعت و بازرگانی محصولات فولادی',
      items: [
        'توسعه بازار تأمین و فروش آهن‌آلات و محصولات فولادی.',
        'مدیریت فرصت‌های تجاری در زنجیره تأمین ساختمان و صنعت.',
        'توسعه همکاری با تولیدکنندگان، انبارداران و تأمین‌کنندگان.',
        'طراحی مدل‌های فروش، تأمین و مشارکت تجاری.',
        'توسعه خدمات مرتبط با تأمین ملزومات فلزی پروژه‌های ساختمانی و صنعتی.',
      ],
    },
  ],
};

// const education: Education[] = [
//   { t: 'دکترای مدیریت کسب و کار (DBA / MBA) گرایش استراتژی', u: 'دانشگاه فردوسی مشهد' },
//   { t: 'کارشناسی ارشد مهندسی هوافضا، گرایش سازه‌های هوایی', u: 'دانشگاه صنعتی مالک‌اشتر شاهین‌شهر اصفهان' },
//   { t: 'کارشناسی مهندسی هوافضا', u: 'دانشگاه صنعتی مالک‌اشتر شاهین‌شهر اصفهان' },
//   { t: 'دیپلم ریاضی', u: 'مدرسه آیت‌الله امام سید علی خامنه‌ای (شهید)' },
// ];

const capabilities: TitledList[] = [
  {
    t: 'مدیریت و راهبری سازمان',
    items: [
      'طراحی و استقرار ساختارهای سازمانی.',
      'مدیریت منابع انسانی و توسعه سرمایه انسانی.',
      'مدیریت واحدهای عملیاتی و دپارتمان‌های تخصصی.',
      'تدوین نظام ارزیابی عملکرد و بهره‌وری.',
    ],
  },
  {
    t: 'توسعه بازار و فروش',
    items: [
      'طراحی ساختار فروش و شبکه توزیع.',
      'توسعه بازارهای منطقه‌ای و بین‌منطقه‌ای.',
      'مدیریت مذاکرات تجاری و قراردادهای همکاری.',
      'طراحی نظام آموزش و توانمندسازی نیروهای فروش.',
    ],
  },
  {
    t: 'سرمایه‌گذاری و توسعه پروژه',
    items: [
      'شناسایی فرصت‌های اقتصادی و سرمایه‌گذاری.',
      'طراحی مدل‌های مشارکت و همکاری.',
      'مدیریت توسعه پروژه‌های ساختمانی.',
      'ایجاد ارتباط میان سرمایه، دارایی و فرصت‌های اقتصادی.',
    ],
  },
  {
    t: 'تحول دیجیتال و سیستم‌های سازمانی',
    items: [
      'تحلیل فرآیندهای سازمانی.',
      'طراحی و بازتعریف سیستم‌های ERP.',
      'توسعه ساختارهای CRM.',
      'یکپارچه‌سازی اطلاعات و فرآیندهای کسب‌وکار.',
      'طراحی داشبوردهای مدیریتی و گزارش‌های تصمیم‌ساز.',
    ],
  },
];

const achievements: Achievement[] = [
  { n: '۲۰ سال', l: 'سابقه فعالیت حرفه‌ای' },
  { n: '۱۳ واحد', l: 'واحدهای عملیاتی ساختمانی و بازسازی' },
  { n: '۶ ساختمان', l: 'ساختمان‌های ساخته‌شده' },
  { n: '۲ تا ۶ طبقه', l: 'طبقات پروژه‌های ساختمانی' },
  { n: '۲ تا ۱۹ واحد', l: 'ظرفیت پروژه‌های مسکونی' },
  { n: '۲۴ پروژه', l: 'پروژه‌های دکوراسیون داخلی' },
  { n: '۹ پروژه', l: 'پروژه‌های مشارکت در ساخت' },
  { n: 'از یک دفتر به دو دفتر و سپس دپارتمان', l: 'توسعه دفاتر املاک' },
];

const visionParas: string[] = [
  'توسعه و راهبری ساختارهای اقتصادی و سازمانی با هدف ایجاد کسب‌وکارهای پایدار، افزایش بهره‌وری، توسعه سرمایه‌گذاری و ایجاد ارزش افزوده در صنایع ساختمان، فولاد، املاک و تجارت.',
  'تمرکز بر ایجاد پیوند مؤثر میان سرمایه، بازار، منابع انسانی، فناوری و عملیات اجرایی؛ به‌گونه‌ای که فرصت‌های اقتصادی به پروژه‌های واقعی، ساختارهای سازمانی پایدار و کسب‌وکارهای توسعه‌پذیر تبدیل شوند.',
];
const approach = 'از ایده تا ساختار، از ساختار تا اجرا و از اجرا تا توسعه اقتصادی.';

const collabFocusItems = [
  "صنایع فولاد، فلزات و زنجیره تأمین صنعتی",
  "ساختمان، عمران و توسعه پروژه‌ها",
  "املاک، مستغلات و دارایی‌های صنعتی",
  "سرمایه‌گذاری و توسعه اقتصادی",
  "بازرگانی، صادرات و واردات",
  "توسعه کسب‌وکار و همکاری‌های سازمانی",
  "تحول دیجیتال، فناوری و نوآوری",
  "توسعه بازارهای منطقه‌ای و بین‌المللی",
];

const roles: string[] = [
  'مدیرعامل و مدیر ارشد اجرایی (CEO)',
  'مدیر ارشد توسعه کسب‌وکار (CBDO)',
  'مدیر راهبرد و توسعه سازمان',
  'مدیر سرمایه‌گذاری و توسعه پروژه',
  'مشاور ارشد مدیریت و تحول سازمانی',
  'مدیر توسعه بازار و ساختار فروش',
  'مشاور راهبردی هلدینگ‌ها و مجموعه‌های صنعتی و ساختمانی',
  'مدیر پروژه‌های توسعه‌ای و سرمایه‌گذاری',
];
// const collabFocus =
//   'صنایع فولاد و فلزات، ساختمان و عمران، املاک و مستغلات، سرمایه‌گذاری، بازرگانی، توسعه سازمانی و تحول دیجیتال.';

const roleModels: RoleModel[] = [
  {
    name: 'آیت‌الله سید علی حسینی خامنه‌ای',
    sub: 'الهام از رهبری، مسئولیت‌پذیری و نگاه راهبردی',
    text: 'برای من، شخصیت ایشان یادآور اهمیت دوراندیشی، پایبندی به باورها، مسئولیت‌پذیری و نگاه بلندمدت در تصمیم‌گیری است. این ارزش‌ها در نگرش من به زندگی، مدیریت، برنامه‌ریزی و مواجهه با مسئولیت‌های بزرگ جایگاه ویژه‌ای دارند.',
    img: 'role-model-1.webp',
  },
  {
    name: 'سردار سپهبد شهید حاج قاسم سلیمانی',
    sub: 'الهام از تعهد، شجاعت، اخلاص و وفاداری',
    text: 'در نگاه من، حاج قاسم سلیمانی نماد مسئولیت‌پذیری، شجاعت در میدان عمل، وفاداری به آرمان‌ها و باور به خدمت است. منش ایشان برای من یادآور این حقیقت است که اعتبار واقعی انسان، تنها با جایگاه و دستاورد سنجیده نمی‌شود؛ بلکه تعهد، صداقت، ایستادگی و اثرگذاری او نیز اهمیت دارد.',
    img: 'role-model-2.webp',
  },
  {
    name: 'سردار امیرعلی حاجی‌زاده',
    sub: 'الهام از خودباوری، دانش، نوآوری و توانمندی راهبردی',
    text: 'آنچه در شخصیت حرفه‌ای ایشان برای من الهام‌بخش است، پیوند دانش و تخصص با مدیریت، نوآوری، خودباوری و تبدیل ایده به توانمندی عملی است. این نگرش برای من در مسیر توسعه کسب‌وکار، مدیریت پروژه‌ها، سرمایه‌گذاری و ساختن ظرفیت‌های پایدار اهمیت دارد.',
    img: 'role-model-3.webp',
  },
];

const gallery: GalleryGroup[] = [
  {
    t: 'تولد معنادار: ۱۱/۱۱/۱۳۶۷',
    d: null,
    imgs: [['birthday.webp', 'حسن قاسمی در جشن تولد']],
  },
  // {
  //   t: 'پروژه‌های ساختمانی پارسه',
  //   d: 'عکس مراحل ساخت، اسکلت ساختمان، کارگاه، بازسازی و ساختمان‌های تکمیل‌شده.',
  //   imgs: [
  //     ['parsa-construction-1.jpg', 'مراحل ساخت و اسکلت ساختمان پروژه‌های پارسه'],
  //     ['parsa-construction-2.jpg', 'کارگاه و بازسازی پروژه‌های ساختمانی پارسه'],
  //   ],
  // },
  {
    t: 'دکوراسیون داخلی پارسه',
    d: 'تصاویر کارگاه تولید کابینت، پروژه‌های نصب‌شده، کمدها و محصولات چوبی.',
    imgs: [
      ['decoration-1.webp', 'پروژه نصب‌شده کابینت و دکوراسیون داخلی پارسه'],
      // ['decoration-2.jpg', 'حسن قاسمی در دفتر دکوراسیون داخلی پارسه'],
    ],
  },
  // {
  //   t: 'املاک و مشارکت در ساخت',
  //   d: 'تصاویر دفاتر قدیمی، جلسات مذاکره، پروژه‌ها و فعالیت تیم فروش.',
  //   imgs: [
  //     ['estate-1.jpg', 'دفتر املاک پارسه'],
  //     ['estate-2.jpg', 'جلسه و مذاکره در دفتر املاک و مشارکت در ساخت'],
  //   ],
  // },
  {
    t: 'دپارتمان املاک',
    d: null,
    imgs: [
      ['estate-team-1.webp', 'تیم دپارتمان املاک پارسه'],
      ['estate-team-2.webp', 'تیم فروش دپارتمان املاک پارسه'],
    ],
  },
  {
    t: 'گالری خودرو پارسه',
    d: 'تصاویر فعالیت‌های تجاری خودرو، خودروهای سنگین و نمایشگاه.',
    imgs: [
      ['car-gallery-1.webp', 'فعالیت‌های تجاری گالری خودرو پارسه'],
    ],
  },
  // {
  //   t: 'جلسات و فعالیت‌های مدیریتی',
  //   d: 'تصاویر جلسات، تیم‌ها، مذاکرات و فعالیت‌های سازمانی.',
  //   imgs: [['meeting-1.jpg', 'جلسات و فعالیت‌های مدیریتی حسن قاسمی']],
  // },
];

// const aerospacePhotos: ImgTuple[] = [
//   ['aero-1.webp', 'حسن قاسمی در کنار همکاران، تصویر مرتبط با فعالیت در حوزه هوافضا'],
//   ['aero-2.webp', 'حسن قاسمی در نمایشگاه هوافضا'],
//   ['aero-3.webp', 'حسن قاسمی با مدل هلیکوپتر در نمایشگاه'],
// ];

const gratitude: Gratitude = {
  intro: [
    'هیچ مسیری بدون ریشه شکل نمی‌گیرد و هیچ موفقیتی حاصل تلاش یک نفر به‌تنهایی نیست.',
    'در مسیر زندگی و فعالیت‌های حرفه‌ای من، خانواده، تربیت، حمایت، تجربه و همراهی انسان‌های ارزشمند جایگاهی فراموش‌نشدنی داشته‌اند.',
  ],
  items: [
    { t: 'پدر و مادر؛ ریشه‌های تربیت، شخصیت و زندگی', imgs: [['parents-1.webp', 'حسن قاسمی در کنار مادر'], ['parents-2.webp', 'حسن قاسمی در کنار پدر']] },
    { t: 'پدربزرگ و مادربزرگ؛ میراث خانوادگی، تجربه و اصالت (روحشان شاد و یادشان گرامی)', imgs: [['grand-1.webp', 'یادبود پدربزرگ و مادربزرگ'], ['grand-2.webp', 'یادبود پدربزرگ و مادربزرگ'], ['grand-3.webp', 'حسن قاسمی در کنار پدربزرگ']] },
    { t: 'پدر همسر و مادر همسر؛ احترام، همراهی و پیوند خانوادگی', imgs: [['inlaws-1.webp', 'حسن قاسمی در کنار مادر همسر'], ['inlaws-2.webp', 'حسن قاسمی در کنار پدر همسر']] },
    { t: 'همسر و فرزندان؛ همراهان زندگی و انگیزه ادامه مسیر', imgs: [['family-1.webp', 'حسن قاسمی در کنار همسر و فرزندان'], ['family-2.webp', 'حسن قاسمی در کنار فرزندان']] },
  ],
};

/* ------------------------------------------------------------------ */
/*  Small UI helpers                                                   */
/* ------------------------------------------------------------------ */
interface ImgProps {
  file: string;
  alt: string;
  className?: string;
}

function Img({ file, alt, className = '' }: ImgProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={`${IMG}/${file}`}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

function IconBox({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="w-10 h-10 shrink-0 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
      <Icon className="w-5 h-5" aria-hidden="true" />
    </div>
  );
}

interface SectionTitleProps {
  id: string;
  icon: LucideIcon;
  fa: string;
  en?: string;
}

function SectionTitle({ id, icon, fa, en }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <IconBox icon={icon} />
      <h2 id={id} className="text-2xl font-bold text-primary">
        {fa}
        {en && <span className="block text-sm font-normal text-muted mt-0.5" dir="ltr" lang="en">{en}</span>}
      </h2>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 text-muted leading-relaxed">
          <Check className="w-4 h-4 mt-1.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

const card: string = 'p-6 rounded-2xl bg-card border border-theme shadow-card';

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function About() {
  useSeo();

  return (
    <article
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20"
      itemScope
      itemType="https://schema.org/Person"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------- Hero ---------- */}
      <header className="grid lg:grid-cols-[1fr_380px] gap-10 items-center mb-16">
        <div>
          <p className="text-sm text-amber-700 dark:text-amber-400 mb-3">درباره ما</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4" itemProp="name">
            حسن قاسمی
          </h1>
          <p className="text-lg md:text-xl font-semibold text-secondary mb-3" itemProp="jobTitle">
            مدیر و بنیان‌گذار گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی
          </p>
          <p className="text-lg text-muted leading-relaxed mb-6">
            نگاه راهبردی، توسعه کسب‌وکار و خلق فرصت‌های اقتصادی
          </p>
          <p className="inline-block px-4 py-2 rounded-full bg-card border border-theme text-secondary text-sm">
            {slogan}
          </p>
        </div>
        {/* در RTL آیتم دوم سمت چپ قرار می‌گیرد */}
        <figure className="rounded-2xl overflow-hidden border border-theme shadow-card bg-muted aspect-[6/5]">
          <Img
            file="hassan-ghasemi.webp"
            alt="حسن قاسمی، مدیر و بنیان‌گذار گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی"
          />
        </figure>
      </header>

      {/* ---------- Focus areas ---------- */}
      <section aria-label="حوزه‌های تمرکز" className="mb-16">
        <ul className="grid grid-cols-2 gap-4 md:gap-6">
          {focusAreas.map(({ fa, en, icon: Icon }) => (
            <li key={en} className={`${card} flex items-center gap-4`}>
              <IconBox icon={Icon} />
              <div>
                <h2 className="text-base md:text-lg font-semibold text-primary">{fa}</h2>
                <p className="text-sm text-muted" dir="ltr" lang="en">{en}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Strategic view ---------- */}
      <section aria-labelledby="strategic" className="max-w-3xl mb-16">
        <SectionTitle id="strategic" icon={Target} fa="نگاه راهبردی، توسعه کسب‌وکار و خلق فرصت‌های اقتصادی" />
        <div className="space-y-4 text-lg text-muted leading-relaxed">
          {strategicView.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      {/* ---------- Management vision ---------- */}
      <section aria-labelledby="mgmt-vision" className="grid md:grid-cols-2 gap-8 mb-16">
        <div className={card}>
          <div className="flex items-center gap-3 mb-4">
            <IconBox icon={Eye} />
            <h2 id="mgmt-vision" className="text-xl font-semibold text-primary">چشم‌انداز مدیریتی من</h2>
          </div>
          {managementVision.map((p) => (
            <p key={p.slice(0, 20)} className="text-muted leading-relaxed">{p}</p>
          ))}
        </div>
        <div className={card}>
          <div className="flex items-center gap-3 mb-4">
            <IconBox icon={Quote} />
            <h2 className="text-xl font-semibold text-primary">هدف من</h2>
          </div>
          <p className="text-primary font-semibold leading-relaxed mb-4">{managementGoal}</p>
          <p className="text-sm text-muted">
            حسن قاسمی — {slogan}
          </p>
        </div>
      </section>

      {/* ---------- Profile ---------- */}
      <section aria-labelledby="profile" className="mb-16">
        <div className="mb-6">
          <h2 id="profile" className="text-2xl md:text-3xl font-bold text-primary mb-2">
             حسن قاسمی
          </h2>
          <p className="text-lg text-secondary">
            کارآفرین | مدیر ارشد توسعه کسب‌وکار و سرمایه‌گذاری | مشاور راهبردی سازمان و بازار
          </p>
          <p className="text-sm text-muted mt-1" dir="ltr" lang="en">
            Executive Business Development &amp; Investment Manager | Strategic Management Consultant | Entrepreneur
          </p>
        </div>

        <div className={`${card} md:p-8`}>
          <h3 className="text-xl font-semibold text-primary mb-1">۱. معرفی حرفه‌ای</h3>
          <p className="text-sm text-muted mb-4" dir="ltr" lang="en">Professional Profile</p>
          <div className="space-y-4 text-muted leading-relaxed" itemProp="description">
            {profileIntro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>

          <h4 className="text-lg font-semibold text-primary mt-8 mb-4">رویکرد مدیریتی ایشان بر تلفیق سه مؤلفه اصلی استوار است:</h4>
          <div className="grid md:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <div key={p.t} className="p-4 rounded-xl bg-muted border border-theme">
                <h5 className="font-semibold text-primary mb-2">{p.t}</h5>
                <p className="text-sm text-muted leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-muted leading-relaxed">{currentFocus}</p>
        </div>
      </section>

      {/* ---------- Competencies ---------- */}
      <section aria-labelledby="competencies" className="mb-16">
        <SectionTitle id="competencies" icon={Star} fa="۲. حوزه‌های تخصص و شایستگی‌های مدیریتی" en="Core Competencies" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {competencies.map((c, i) => (
            <li key={c} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-theme">
              <span className="w-7 h-7 shrink-0 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-sm font-semibold flex items-center justify-center">
                {(i + 1).toLocaleString('fa-IR')}
              </span>
              <span className="text-secondary leading-relaxed">{c}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Experience ---------- */}
      <section aria-labelledby="experience" className="mb-16">
        <SectionTitle id="experience" icon={Briefcase} fa="۳. سوابق مدیریتی و اجرایی" en="Professional Experience" />
        <div className="space-y-6">
          {experiences.map((e, i) => (
            <article key={e.id} aria-labelledby={e.id} className={`${card} md:p-8`}>
              <h3 id={e.id} className="text-xl font-semibold text-primary mb-1">
                {`۳-${(i + 1).toLocaleString('fa-IR')}. ${e.title}`}
              </h3>
              <p className="text-sm text-amber-700 dark:text-amber-400 mb-3">حوزه فعالیت: {e.field}</p>
              <p className="text-muted leading-relaxed mb-4">{e.desc}</p>
              <h4 className="font-semibold text-secondary mb-3">مسئولیت‌ها و دستاوردهای اجرایی:</h4>
              <Bullets items={e.items} />
            </article>
          ))}

          {/* Group */}
          <article aria-labelledby="group" className={`${card} md:p-8`}>
            <h3 id="group" className="text-xl font-semibold text-primary mb-1">
              ۳-۷. {groupExperience.title}
            </h3>
            <p className="text-sm text-amber-700 dark:text-amber-400 mb-3">حوزه فعالیت: {groupExperience.field}</p>
            <p className="text-muted leading-relaxed mb-6">{groupExperience.desc}</p>
            <h4 className="font-semibold text-secondary mb-4">محورهای اصلی مدیریت و توسعه:</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {groupExperience.axes.map((a, i) => (
                <section key={a.t} className="p-5 rounded-xl bg-muted border border-theme">
                  <h5 className="font-semibold text-primary mb-3">
                    {['الف', 'ب', 'ج', 'د', 'هـ'][i]}) {a.t}
                  </h5>
                  <Bullets items={a.items} />
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* ---------- Education ---------- */}
      {/* <section aria-labelledby="education" className="mb-16">
        <SectionTitle id="education" icon={GraduationCap} fa="۴. سوابق تحصیلی" en="Education" />
        <ul className="grid md:grid-cols-2 gap-4">
          {education.map((e) => (
            <li key={e.t} className={card} itemProp="alumniOf">
              <h3 className="font-semibold text-primary mb-1">{e.t}</h3>
              <p className="text-muted">{e.u}</p>
            </li>
          ))}
        </ul>
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {aerospacePhotos.map(([f, a]) => (
            <figure key={f} className="rounded-2xl overflow-hidden border border-theme bg-muted aspect-[4/3]">
              <Img file={f} alt={a} />
            </figure>
          ))}
        </div>
      </section> */}

      {/* ---------- Capabilities ---------- */}
      <section aria-labelledby="capabilities" className="mb-16">
        <SectionTitle id="capabilities" icon={Users} fa="۴. توانمندی‌های راهبردی و مدیریتی" en="Strategic & Leadership Capabilities" />
        <div className="grid md:grid-cols-2 gap-6">
          {capabilities.map((c) => (
            <div key={c.t} className={card}>
              <h3 className="text-lg font-semibold text-primary mb-4">{c.t}</h3>
              <Bullets items={c.items} />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Achievements ---------- */}
      <section aria-labelledby="achievements" className="mb-16">
        <SectionTitle id="achievements" icon={Award} fa="۵. دستاوردهای شاخص" en="Selected Achievements" />
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((a) => (
            <div key={a.l} className={card}>
              <dt className="text-sm text-muted mb-2 order-2">{a.l}</dt>
              <dd className="text-xl font-bold text-amber-700 dark:text-amber-400 leading-snug">{a.n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- Vision ---------- */}
      <section aria-labelledby="vision" className="mb-16">
        <SectionTitle id="vision" icon={Eye} fa="۶. چشم‌انداز حرفه‌ای" en="Professional Vision" />
        <div className={`${card} md:p-8`}>
          <div className="space-y-4 text-muted leading-relaxed">
            {visionParas.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <h3 className="text-lg font-semibold text-primary mt-6 mb-2">رویکرد مدیریتی</h3>
          <p className="text-xl font-semibold text-secondary">{approach}</p>
        </div>
      </section>

      {/* ---------- Engagement ---------- */}
      <section aria-labelledby="engagement" className="mb-16">

        <SectionTitle
          id="engagement"
          icon={Briefcase}
          fa="۷. جایگاه حرفه‌ای و حوزه‌های همکاری"
          en="Professional Engagement"
        />

        <div className="grid md:grid-cols-2 gap-6">

          {/* Professional Roles */}
          <div className={card}>
            <h3 className="text-lg font-semibold text-primary mb-4">
              آمادگی برای همکاری در جایگاه‌های زیر:
            </h3>

            <Bullets items={roles} />
          </div>

          {/* Collaboration Focus */}
          <div className={card}>

            <h3 className="text-lg font-semibold text-primary mb-3">
              حوزه‌های مورد تمرکز برای همکاری
            </h3>

            <p className="text-muted text-sm leading-7 mb-4">
              گروه سرمایه‌گذاری، صنعتی و تجاری GIIG با رویکردی توسعه‌محور،
              در زمینه‌های اقتصادی، صنعتی، عمرانی و بازرگانی فعالیت داشته
              و بر شناسایی فرصت‌های ارزش‌آفرین و توسعه همکاری‌های پایدار تمرکز دارد.
            </p>

            <ul className="space-y-3">
              {collabFocusItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-muted text-sm leading-7"
                >
                  <Check
                    size={17}
                    strokeWidth={2.5}
                    className="text-orange-500 shrink-0 mt-1"
                    aria-hidden="true"
                  />

                  <span>{item}</span>
                </li>
              ))}
            </ul>

          </div>

        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section aria-labelledby="contact" className="mb-16">
        <SectionTitle id="contact" icon={Phone} fa="اطلاعات تماس" />
        <address className={`${card} md:p-8 not-italic`}>
          <dl className="grid md:grid-cols-2 gap-x-8 gap-y-5 text-muted">
            <div>
              <dt className="text-sm text-secondary mb-1">نام</dt>
              <dd className="text-primary font-semibold">حسن قاسمی</dd>
            </div>
            <div>
              <dt className="text-sm text-secondary mb-1 flex items-center gap-1.5"><MapPin className="w-4 h-4" aria-hidden="true" />محل فعالیت</dt>
              <dd>مشهد، ایران</dd>
            </div>
            <div>
              <dt className="text-sm text-secondary mb-1">محل کار</dt>
              <dd>بلوار امامت، حدفاصل امامت ۳۳ و ۳۵</dd>
            </div>
            <div>
              <dt className="text-sm text-secondary mb-1">محل زندگی</dt>
              <dd>بلوار خیام – خیام ۱۱ – فرهاد ۱۵ نبش قدس ۱۶</dd>
            </div>
            <div>
              <dt className="text-sm text-secondary mb-1 flex items-center gap-1.5"><Phone className="w-4 h-4" aria-hidden="true" />تلفن</dt>
              <dd className="flex flex-wrap gap-x-4" dir="ltr">
                <a href="tel:+989158589019" className="hover:text-amber-600">09158589019</a>
                <a href="tel:+989901171059" className="hover:text-amber-600">09901171059</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-secondary mb-1 flex items-center gap-1.5"><Mail className="w-4 h-4" aria-hidden="true" />پست الکترونیک</dt>
              <dd dir="ltr" className="text-right">
                <a href="mailto:info@giig-invest.ir" className="hover:text-amber-600" itemProp="email">info@giig-invest.ir</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-secondary mb-1 flex items-center gap-1.5"><Globe className="w-4 h-4" aria-hidden="true" />وب‌سایت</dt>
              <dd className="flex flex-col" dir="ltr">
                <a href="https://www.giig-invest.ir" className="hover:text-amber-600">www.giig-invest.ir</a>
                <a href="https://www.10024.ir" className="hover:text-amber-600">www.10024.ir</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-secondary mb-1 flex items-center gap-1.5"><Instagram className="w-4 h-4" aria-hidden="true" />اینستاگرام</dt>
              <dd className="flex flex-col" dir="ltr">
                <a href="https://www.instagram.com/10024.ir" rel="noopener noreferrer me" className="hover:text-amber-600">@10024.ir</a>
                <a href="https://www.instagram.com/giig_invest" rel="noopener noreferrer me" className="hover:text-amber-600">@giig_invest</a>
              </dd>
            </div>
          </dl>
        </address>
      </section>

      {/* ---------- Role models ---------- */}
      <section aria-labelledby="models" className="mb-16">
        <SectionTitle id="models" icon={Star} fa="الگوهای تأثیرگذار در شکل‌گیری نگرش، شخصیت و مسیر زندگی من" />
        <div className="grid md:grid-cols-3 gap-6">
          {roleModels.map((m) => (
            <article key={m.name} className={`${card} flex flex-col`}>
              <figure className="rounded-xl overflow-hidden bg-muted aspect-[4/5] mb-4">
                <Img file={m.img} alt={m.name} />
              </figure>
              <h3 className="text-lg font-semibold text-primary mb-1">{m.name}</h3>
              <p className="text-sm font-semibold text-amber-700 dark:text-amber-400 mb-3">{m.sub}</p>
              <p className="text-muted leading-relaxed text-sm">{m.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Gallery ---------- */}
      <section aria-labelledby="gallery" className="mb-16">
        <SectionTitle id="gallery" icon={Images} fa="گالری مستندات ۲۰ سال فعالیت مدیریتی و کارآفرینانه" />
        <div className="mb-8">
          <p className="text-xl font-semibold text-primary">۲۰ سال تجربه؛ از ایده تا اجرا</p>
          <p className="text-amber-700 dark:text-amber-400 font-semibold mt-1">۱۳۸۵ — ۱۴۰۵</p>
          <p className="text-muted mt-2">مستندات تصویری فعالیت‌های اجرایی، مدیریتی و کارآفرینانه</p>
        </div>
        <div className="space-y-8">
          {gallery.map((g) => (
            <section key={g.t} className={card} aria-label={g.t}>
              <h3 className="text-lg font-semibold text-primary">{g.t}</h3>
              {g.d && <p className="text-muted text-sm mt-1">{g.d}</p>}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 empty:hidden">
                {g.imgs.map(([f, a]) => (
                  <figure key={f} className="rounded-xl overflow-hidden bg-muted aspect-[4/3]">
                    <Img file={f} alt={a} />
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {/* ---------- Gratitude ---------- */}
      <section aria-labelledby="gratitude" className="mb-4">
        <SectionTitle id="gratitude" icon={Heart} fa="انسان‌ها، اندیشه‌ها و تجربه‌هایی که مسیر مرا شکل دادند" />
        <div className={`${card} md:p-8`}>
          <h3 className="text-xl font-semibold text-primary mb-3">قدردانی از ریشه‌ها و همراهان زندگی</h3>
          <div className="space-y-2 text-muted leading-relaxed mb-8">
            {gratitude.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div className="space-y-8">
            {gratitude.items.map((g) => (
              <div key={g.t}>
                <h4 className="font-semibold text-secondary mb-3">{g.t}</h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {g.imgs.map(([f, a]) => (
                    <figure key={f} className="rounded-xl overflow-hidden bg-muted aspect-[4/3]">
                      <Img file={f} alt={a} />
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}