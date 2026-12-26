/** محتوای دپارتمان ساختمان، عمران و توسعه پروژه‌ها — GIIG */

export const constructionDept = {
  id: 'construction',
  title: 'ساختمان، عمران و توسعه پروژه‌ها',
  titleEn: 'CONSTRUCTION, CIVIL ENGINEERING & DEVELOPMENT',
  path: '/construction',
  slogan: 'از ایده و زمین تا ساخت، بازسازی و تحویل؛ همراه شما در توسعه پروژه‌های عمرانی و ساختمانی.',
  intro:
    'دپارتمان ساختمان، عمران و توسعه پروژه‌های گروه صنعتی و سرمایه‌گذاری GIIG با هدف توسعه فعالیت‌های ساختمانی، عمرانی و سرمایه‌گذاری در حوزه املاک و مستغلات فعالیت می‌کند. این دپارتمان صرفاً پیمانکاری نیست؛ مجموعه‌ای فعال در توسعه، سرمایه‌گذاری، مشارکت، ساخت، بازسازی و تکمیل پروژه‌های ساختمانی است.',
  approach:
    'شفافیت در قراردادها، برنامه‌ریزی اقتصادی، مدیریت منابع، انتخاب مصالح مناسب، رعایت ضوابط فنی و توجه به کیفیت اجرا از اصول مورد توجه این دپارتمان است.',
  invite:
    'مالک زمین یا ساختمان هستید؟ برای ساخت‌وساز، مشارکت، بازسازی یا توسعه ملک خود با کارشناسان GIIG در ارتباط باشید.',
  coverImage: '/images/construction/image3.jpeg',
};

export type ConstructionService = {
  id: string;
  title: string;
  titleEn: string;
  summary: string;
  items: string[];
  audience?: string;
  cta: string;
  ctaPath: string;
  image?: string;
  group: 'development' | 'renovation' | 'management';
};

export const constructionServices: ConstructionService[] = [
  {
    id: 'turnkey',
    title: 'ساخت و اجرای ساختمان از صفر تا صد',
    titleEn: 'Building Construction & Turnkey Projects',
    summary: 'از بررسی اولیه زمین و برنامه‌ریزی تا اجرای عملیات ساختمانی و تحویل نهایی؛ آماده همکاری با مالکان و سرمایه‌گذاران.',
    items: ['بررسی زمین و امکان‌سنجی', 'برآورد هزینه و زمان', 'پیگیری مجوزها', 'فونداسیون و اسکلت بتنی/فلزی', 'سفت‌کاری و نازک‌کاری', 'تأسیسات و نما', 'تکمیل و تحویل ساختمان'],
    audience: 'مالکان زمین، سرمایه‌گذاران، سازندگان',
    cta: 'ثبت درخواست اجرای پروژه',
    ctaPath: '/contact?topic=construction-turnkey',
    image: '/images/construction/image3.jpeg',
    group: 'development',
  },
  {
    id: 'joint',
    title: 'مشارکت در ساخت با مالکان',
    titleEn: 'Joint Construction & Development',
    summary: 'پس از بررسی موقعیت ملک، شرایط حقوقی، ظرفیت ساخت و توجیه اقتصادی، چارچوب مشارکت و تعهدات طرفین مشخص می‌شود.',
    items: ['مشارکت در ساخت زمین‌های مسکونی', 'نوسازی خانه‌های کلنگی', 'احداث آپارتمان و پروژه‌های چندواحدی', 'پروژه‌های تجاری و اداری', 'بررسی اقتصادی و فنی', 'تنظیم چارچوب قرارداد مشارکت'],
    audience: 'مالکان زمین و ساختمان‌های کلنگی',
    cta: 'درخواست مشارکت در ساخت',
    ctaPath: '/contact?topic=construction-joint',
    image: '/images/construction/image4.jpeg',
    group: 'development',
  },
  {
    id: 'villa',
    title: 'ویلاسازی و پروژه‌های مسکونی خاص',
    titleEn: 'Villa Construction & Residential Development',
    summary: 'ساخت، تکمیل و بازسازی ویلا با توجه به موقعیت زمین، نیاز کارفرما و ویژگی‌های معماری.',
    items: ['ساخت ویلا از صفر تا صد', 'مشارکت در ساخت ویلا', 'محوطه‌سازی و فضای سبز', 'استخر و فضاهای جانبی', 'تکمیل و تجهیز ویلا'],
    cta: 'درخواست ساخت یا مشارکت ویلا',
    ctaPath: '/contact?topic=construction-villa',
    image: '/images/construction/image8.jpeg',
    group: 'development',
  },
  {
    id: 'commercial',
    title: 'ساختمان‌های تجاری و اداری',
    titleEn: 'Commercial & Office Development',
    summary: 'برنامه‌ریزی، ساخت، اجرا، بازسازی و تکمیل فضاهای تجاری و اداری.',
    items: ['ساختمان‌های تجاری و اداری', 'واحدهای فروشگاهی', 'بازسازی دفاتر و شرکت‌ها', 'دکوراسیون تجاری و شوروم'],
    cta: 'درخواست پروژه تجاری و اداری',
    ctaPath: '/contact?topic=construction-commercial',
    image: '/images/construction/image6.jpeg',
    group: 'development',
  },
  {
    id: 'civil',
    title: 'پروژه‌های عمرانی و زیرساختی',
    titleEn: 'Civil Engineering & Infrastructure',
    summary: 'همکاری در محدوده توان اجرایی و صلاحیت واقعی مجموعه در پروژه‌های عمرانی.',
    items: ['خاک‌برداری و تسطیح', 'دیوارهای حائل', 'محوطه‌سازی و کف‌سازی', 'مسیرهای دسترسی و زهکشی', 'سازه‌های بتنی'],
    cta: 'درخواست همکاری عمرانی',
    ctaPath: '/contact?topic=construction-civil',
    image: '/images/construction/image5.jpeg',
    group: 'development',
  },
  {
    id: 'renovation',
    title: 'بازسازی و نوسازی ساختمان',
    titleEn: 'Building Renovation & Reconstruction',
    summary: 'احیای فضاهای مسکونی، تجاری و اداری با برنامه‌ریزی مناسب و متریال متناسب با بودجه.',
    items: ['بازسازی کامل آپارتمان', 'نوسازی خانه‌های قدیمی', 'بازسازی تجاری و اداری', 'تعویض کف و دیوارپوش', 'بازسازی سرویس و آشپزخانه', 'اصلاح تأسیسات', 'نوسازی نما و ورودی'],
    cta: 'درخواست بازدید و برآورد',
    ctaPath: '/contact?topic=construction-renovation',
    image: '/images/construction/image7.jpeg',
    group: 'renovation',
  },
  {
    id: 'cabinet',
    title: 'کابینت و دکوراسیون داخلی',
    titleEn: 'Kitchen Cabinetry & Interior Design',
    summary: 'طراحی و ساخت کابینت، تجهیزات سفارشی و دکوراسیون داخلی هماهنگ با سبک و بودجه مشتری.',
    items: ['کابینت مدرن، کلاسیک و نئوکلاسیک', 'کمد دیواری و کلوزت', 'تی‌وی‌وال و تجهیزات سفارشی', 'دکوراسیون پذیرایی و ورودی', 'اندازه‌گیری، ساخت و نصب'],
    cta: 'سفارش طراحی و ساخت کابینت',
    ctaPath: '/contact?topic=construction-cabinet',
    image: '/images/construction/image9.jpeg',
    group: 'renovation',
  },
  {
    id: 'finish',
    title: 'تکمیل، تعمیر و نگهداری',
    titleEn: 'Building Finishing & Maintenance',
    summary: 'تکمیل پروژه‌های نیمه‌تمام، تعمیرات اساسی و نگهداری دوره‌ای برای حفظ کیفیت و ارزش ملک.',
    items: ['تکمیل ساختمان نیمه‌تمام', 'تعمیرات اساسی و تأسیسات', 'بازسازی بخش‌های آسیب‌دیده', 'نگهداری دوره‌ای', 'آماده‌سازی برای فروش یا اجاره'],
    cta: 'درخواست تعمیر و نگهداری',
    ctaPath: '/contact?topic=construction-maintenance',
    image: '/images/construction/image10.jpeg',
    group: 'renovation',
  },
  {
    id: 'pm',
    title: 'مدیریت پروژه و مدیریت پیمان',
    titleEn: 'Project Management & Contracting',
    summary: 'برنامه‌ریزی، مدیریت هزینه و زمان، هماهنگی پیمانکاران و گزارش پیشرفت — متمایز از نظارت رسمی مهندسی.',
    items: ['زمان‌بندی و مدیریت هزینه', 'مدیریت پیمانکاران و نیروها', 'تأمین مصالح و کنترل کیفیت', 'گزارش پیشرفت دوره‌ای', 'هماهنگی تحویل نهایی'],
    cta: 'درخواست خدمات مدیریت پروژه',
    ctaPath: '/contact?topic=construction-pm',
    image: '/images/construction/image5.jpeg',
    group: 'management',
  },
  {
    id: 'materials',
    title: 'تأمین مصالح ساختمانی',
    titleEn: 'Building Materials & Equipment Supply',
    summary: 'هماهنگی تأمین آهن‌آلات و مصالح از طریق دپارتمان فولاد GIIG در پروژه‌های واجد شرایط.',
    items: ['آهن‌آلات و مقاطع', 'میلگرد و تیرآهن', 'سیمان و بتن', 'ملزومات ساختمانی'],
    cta: 'مشاهده دپارتمان فولاد',
    ctaPath: '/steel',
    image: '/images/construction/image6.jpeg',
    group: 'management',
  },
];

export const constructionGroups = [
  { id: 'development' as const, title: 'ساخت و توسعه پروژه', titleEn: 'Construction & Development' },
  { id: 'renovation' as const, title: 'بازسازی و خدمات تخصصی', titleEn: 'Renovation & Specialized Services' },
  { id: 'management' as const, title: 'مدیریت و پشتیبانی پروژه', titleEn: 'Project Management & Procurement' },
];

export const constructionCtas = [
  { title: 'درخواست مشارکت در ساخت', desc: 'زمین یا خانه کلنگی دارید؟', path: '/contact?topic=construction-joint', tone: 'primary' as const },
  { title: 'ثبت درخواست اجرای پروژه', desc: 'سرمایه‌گذار یا سازنده', path: '/contact?topic=construction-turnkey', tone: 'secondary' as const },
  { title: 'بازسازی و دکوراسیون', desc: 'آپارتمان، ویلا یا واحد تجاری', path: '/contact?topic=construction-renovation', tone: 'secondary' as const },
];

export const constructionProcess = [
  'بررسی سند و وضعیت ملک',
  'بررسی ضوابط ساخت و امکان‌سنجی',
  'برآورد هزینه و ارزش اقتصادی',
  'تعیین آورده مالک و سازنده',
  'تنظیم قرارداد رسمی و سهم طرفین',
  'اجرای پروژه و گزارش پیشرفت',
  'تحویل واحدها طبق قرارداد',
];

export const constructionStandards = [
  'مبحث دوم: نظامات اداری و مسئولیت عوامل',
  'مبحث چهارم: الزامات عمومی ساختمان',
  'مبحث هفتم: پی و پی‌سازی',
  'مبحث نهم: سازه‌های بتن‌آرمه',
  'مبحث دهم: سازه‌های فولادی',
  'مبحث دوازدهم: ایمنی کارگاه',
  'مبحث نوزدهم: مدیریت انرژی ساختمان',
];

export const portfolioCategories = [
  { id: 'turnkey', title: 'ساخت از صفر تا صد' },
  { id: 'joint', title: 'مشارکت در ساخت' },
  { id: 'renovation', title: 'بازسازی (قبل و بعد)' },
  { id: 'cabinet', title: 'کابینت و دکوراسیون' },
  { id: 'villa', title: 'ویلا و پروژه‌های خاص' },
];
