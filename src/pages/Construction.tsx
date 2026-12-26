import { useEffect, useRef } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowDownLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  Check,
  ClipboardCheck,
  DraftingCompass,
  Factory,
  FileCheck2,
  Globe,
  GraduationCap,
  Handshake,
  HardHat,
  Hammer,
  Home,
  Layers3,
  MapPin,
  Newspaper,
  Paintbrush,
  Ruler,
  ShieldCheck,
  Sparkles,
  Trees,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const steelStoreUrl = 'https://kaveh-store.vercel.app/s/giig-invest';

const otherDepartments = [
  { id: 'steel', title: 'فولاد و صنعت', icon: Factory, path: '/steel' },
  { id: 'realestate', title: 'املاک', icon: Building2, path: '/realestate' },
  { id: 'investment', title: 'سرمایه‌گذاری', icon: TrendingUp, path: '/investment' },
  { id: 'export', title: 'صادرات', icon: Globe, path: '/export' },
  { id: 'news', title: 'رسانه', icon: Newspaper, path: '/news' },
  { id: 'projects', title: 'پروژه‌ها', icon: Briefcase, path: '/projects' },
  { id: 'education', title: 'دانش و آموزش', icon: GraduationCap, path: '/education' },
];

type Service = {
  title: string;
  en: string;
  description: string;
  icon: LucideIcon;
  points: string[];
};

type ServiceGroup = {
  title: string;
  en: string;
  summary: string;
  services: Service[];
};

const serviceGroups: ServiceGroup[] = [
  {
    title: 'ساخت و توسعه پروژه',
    en: 'CONSTRUCTION & DEVELOPMENT',
    summary: 'از بررسی اولیه زمین و ظرفیت پروژه تا هماهنگی اجرا و تکمیل؛ دامنه هر همکاری پس از ارزیابی پروژه مشخص می‌شود.',
    services: [
      {
        title: 'ساخت و اجرای ساختمان',
        en: 'BUILDING CONSTRUCTION & TURNKEY PROJECTS',
        description: 'برنامه‌ریزی و هماهنگی اجرای ساختمان‌های مسکونی، تجاری و اداری با توجه به مشخصات پروژه و قرارداد.',
        icon: Building2,
        points: ['بررسی اولیه زمین و امکان‌سنجی', 'برآورد دامنه هزینه و زمان', 'هماهنگی طراحی، تأمین و عملیات اجرایی', 'پیگیری مراحل تکمیل و تحویل'],
      },
      {
        title: 'مشارکت در ساخت',
        en: 'JOINT CONSTRUCTION & DEVELOPMENT',
        description: 'ایجاد چارچوب همکاری میان مالک، سرمایه‌گذار و عوامل اجرایی برای توسعه ملک مستعد ساخت.',
        icon: Handshake,
        points: ['بررسی سند و اطلاعات ملک', 'ارزیابی ضوابط و ظرفیت ساخت', 'بررسی آورده‌ها و مدل همکاری', 'تعریف تعهدات در قرارداد رسمی'],
      },
      {
        title: 'ویلاسازی و پروژه‌های مسکونی خاص',
        en: 'VILLA & RESIDENTIAL DEVELOPMENT',
        description: 'بررسی ساخت، تکمیل یا نوسازی ویلا و پروژه‌های مسکونی با توجه به محل، نیاز کارفرما و طراحی پروژه.',
        icon: Home,
        points: ['ساخت یا تکمیل ویلا', 'بازسازی پروژه‌های مسکونی', 'محوطه و فضاهای جانبی', 'هماهنگی طراحی و اجرا'],
      },
      {
        title: 'ساختمان‌های تجاری و اداری',
        en: 'COMMERCIAL & OFFICE CONSTRUCTION',
        description: 'توسعه، ساخت، بازسازی و تجهیز فضاهای کاری و تجاری متناسب با کاربری و نیاز بهره‌بردار.',
        icon: Factory,
        points: ['فضاهای فروشگاهی و اداری', 'بازسازی دفتر و شوروم', 'تکمیل و تجهیز فضا', 'هماهنگی دکوراسیون تجاری'],
      },
      {
        title: 'پروژه‌های عمرانی و زیرساختی',
        en: 'CIVIL ENGINEERING & INFRASTRUCTURE',
        description: 'بررسی فرصت‌های همکاری در عملیات عمرانی و زیرساختی، متناسب با صلاحیت عوامل و ظرفیت اجرایی پروژه.',
        icon: HardHat,
        points: ['آماده‌سازی و تسطیح زمین', 'عملیات خاکی و محوطه‌سازی', 'سازه‌ها و کارهای بتنی', 'زهکشی و مسیرهای دسترسی'],
      },
    ],
  },
  {
    title: 'بازسازی و خدمات تخصصی',
    en: 'RENOVATION & SPECIALIZED SERVICES',
    summary: 'ارتقای کارایی و کیفیت فضا با تعریف روشن دامنه کار، متریال، زمان‌بندی و مسئولیت‌ها.',
    services: [
      {
        title: 'بازسازی و نوسازی ساختمان',
        en: 'BUILDING RENOVATION & RECONSTRUCTION',
        description: 'بازطراحی و نوسازی فضاهای مسکونی، اداری و تجاری بر اساس نیاز، وضعیت موجود و بودجه کارفرما.',
        icon: Wrench,
        points: ['بازسازی داخلی و آشپزخانه', 'نوسازی کف، دیوار و نما', 'اصلاح و تعویض تأسیسات با متخصصان', 'برآورد و اولویت‌بندی مراحل'],
      },
      {
        title: 'کابینت و دکوراسیون داخلی',
        en: 'KITCHEN CABINETRY & INTERIOR DESIGN',
        description: 'طراحی و ساخت سفارشی کابینت و اجزای داخلی با انتخاب متریال و جزئیات متناسب با فضا.',
        icon: Paintbrush,
        points: ['کابینت مدرن و کلاسیک', 'کمد، کلوزت و تی‌وی‌وال', 'اندازه‌گیری و طراحی اولیه', 'ساخت، نصب و تحویل طبق توافق'],
      },
      {
        title: 'تکمیل، تعمیر و نگهداری',
        en: 'BUILDING COMPLETION & MAINTENANCE',
        description: 'بررسی و تکمیل ساختمان‌های نیمه‌تمام و برنامه‌ریزی تعمیرات یا نگهداری متناسب با وضعیت ملک.',
        icon: Hammer,
        points: ['تکمیل واحد و بخش‌های ناتمام', 'تعمیرات اساسی و بهسازی', 'آماده‌سازی ملک برای فروش یا اجاره', 'برنامه نگهداری دوره‌ای'],
      },
      {
        title: 'هماهنگی طراحی معماری و مهندسی',
        en: 'ARCHITECTURAL & ENGINEERING COORDINATION',
        description: 'هماهنگی نیاز کارفرما با طراحان و مهندسان دارای صلاحیت؛ خدمات طراحی یا تأیید رسمی فقط توسط افراد مجاز انجام می‌شود.',
        icon: DraftingCompass,
        points: ['تعریف نیازها و شرح خدمات', 'هماهنگی نقشه‌ها و جزئیات پروژه', 'هماهنگی تخصص‌های معماری و سازه', 'پیگیری اصلاحات طراحی'],
      },
      {
        title: 'محوطه‌سازی و فضای بیرونی',
        en: 'LANDSCAPING & OUTDOOR DEVELOPMENT',
        description: 'برنامه‌ریزی محوطه، مسیرهای دسترسی و فضاهای بیرونی برای ساختمان، ویلا یا مجموعه‌های مسکونی.',
        icon: Trees,
        points: ['کف‌سازی و مسیرهای دسترسی', 'فضای سبز و نورپردازی بیرونی', 'محوطه ویلا و مجتمع', 'هماهنگی اجرای اجزای جانبی'],
      },
    ],
  },
  {
    title: 'مدیریت و پشتیبانی پروژه',
    en: 'PROJECT MANAGEMENT & PROCUREMENT',
    summary: 'مدیریت برنامه، هزینه، کیفیت و هماهنگی تأمین؛ با تفکیک روشن مسئولیت‌های اجرایی و نظارت قانونی.',
    services: [
      {
        title: 'مدیریت پروژه و مدیریت پیمان',
        en: 'PROJECT MANAGEMENT & CONTRACTING',
        description: 'سامان‌دهی زمان، هزینه، عوامل و گزارش پیشرفت در حدود شرح خدمات و تعهدات قراردادی.',
        icon: ClipboardCheck,
        points: ['برنامه‌ریزی زمانی و هزینه‌ای', 'هماهنگی پیمانکاران و عوامل', 'گزارش دوره‌ای پیشرفت', 'مدیریت تغییرات و تحویل'],
      },
      {
        title: 'تأمین مصالح و تجهیزات',
        en: 'BUILDING MATERIALS & EQUIPMENT SUPPLY',
        description: 'هماهنگی تأمین اقلام موردنیاز پروژه، از جمله ملزومات فلزی، با توجه به مشخصات فنی، موجودی و شرایط معامله.',
        icon: Layers3,
        points: ['تعریف فهرست اقلام موردنیاز', 'هماهنگی خرید و زمان‌بندی تحویل', 'بررسی مشخصات و اسناد کالا', 'ارتباط با دپارتمان فولاد گروه حسن قاسمی'],
      },
    ],
  },
];

const stakeholderPaths = [
  { title: 'مالک زمین یا ملک کلنگی', detail: 'بررسی اولیه برای مشارکت در ساخت', icon: MapPin, href: '#owner-inquiry' },
  { title: 'سرمایه‌گذار یا سازنده', detail: 'معرفی فرصت و ظرفیت توسعه پروژه', icon: Building2, href: '#project-inquiry' },
  { title: 'مالک ساختمان یا ویلا', detail: 'درخواست بازسازی، تکمیل یا دکوراسیون', icon: Wrench, href: '#project-inquiry' },
];

const participationSteps = [
  { title: 'اطلاعات و سند ملک', detail: 'دریافت اطلاعات اولیه و بررسی مدارک ارائه‌شده.' },
  { title: 'ضوابط و امکان‌سنجی', detail: 'بررسی اولیه موقعیت، ضوابط قابل استعلام و ظرفیت پروژه.' },
  { title: 'برآورد پروژه', detail: 'بررسی دامنه هزینه، زمان و سناریوهای اقتصادی.' },
  { title: 'تعیین آورده‌ها', detail: 'شفاف‌سازی آورده مالک، سرمایه‌گذار و مجری پیشنهادی.' },
  { title: 'توافق و قرارداد', detail: 'تعریف سهم، تعهدات، زمان، تضمین‌ها و سازوکار حل اختلاف؛ با بررسی حقوقی پیش از امضا.' },
  { title: 'اجرا و گزارش', detail: 'هماهنگی عملیات و گزارش پیشرفت طبق قرارداد و شرح مسئولیت‌ها.' },
  { title: 'تکمیل و تحویل', detail: 'پیگیری مراحل تکمیل و تحویل مطابق توافق طرفین.' },
];

const portfolioCategories = [
  { title: 'ساخت از صفر تا تحویل', icon: Building2 },
  { title: 'مشارکت در ساخت', icon: Handshake },
  { title: 'بازسازی؛ قبل و بعد', icon: Wrench },
  { title: 'کابینت و دکوراسیون', icon: Paintbrush },
  { title: 'ویلا و پروژه‌های خاص', icon: Home },
];

function submitInquiry(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const lines: string[] = [];
  formData.forEach((value, key) => lines.push(`${key}: ${String(value)}`));
  const subject = encodeURIComponent('درخواست همکاری با دپارتمان ساختمان و عمران گروه حسن قاسمی');
  const body = encodeURIComponent(lines.join('\n'));
  window.location.href = `mailto:info@giig-invest.ir?subject=${subject}&body=${body}`;
}

export default function Construction() {
  const n = otherDepartments.length;
  const multiArc = n > 6;
  const desktopCardSize = multiArc ? 72 : 82;
  const desktopOrbitRadius = multiArc
    ? 220
    : n > 1
      ? Math.max(160, Math.ceil((desktopCardSize * Math.SQRT2 + 8) / (2 * Math.sin(Math.PI / (2 * (n - 1))))))
      : 160;
  const desktopOrbitHeight = desktopOrbitRadius * 2 + desktopCardSize + 32;
  const arcAngleStep = n > 1 ? 180 / (n - 1) : 0;
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => element.classList.toggle('in-view', entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <section
        aria-labelledby="construction-hero-title"
        className="relative flex min-h-[540px] items-center overflow-hidden border-b border-theme md:min-h-[620px]"
      >
        <img
          src="/images/departement-hero/construction-hero.webp"
          alt="تصویر مفهومی از یک کارگاه ساختمانی؛ تصویر، نمونه‌کار اجراشدهٔ گروه حسن قاسمی نیست"
          width={1915}
          height={821}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-slate-950/45 md:bg-gradient-to-l md:from-slate-950/80 md:via-slate-950/55 md:to-slate-950/10" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p lang="en" className="mb-3 text-sm font-semibold tracking-[0.14em] text-amber-400 drop-shadow-md">
              CONSTRUCTION, CIVIL ENGINEERING & DEVELOPMENT
            </p>
            <p className="mb-3 text-sm text-white/85 drop-shadow-md">دپارتمان ساختمان گروه حسن قاسمی</p>
            <h1 id="construction-hero-title" className="mb-5 text-3xl font-extrabold leading-tight text-white drop-shadow-lg md:text-4xl lg:text-5xl">
              ساختمان، عمران و توسعه پروژه‌ها
            </h1>
            <p className="mb-4 text-lg font-semibold text-white drop-shadow-md md:text-2xl">
              ساخت‌وساز، مشارکت در پروژه، بازسازی و توسعه ساختمان
            </p>
            <p className="mb-7 max-w-2xl text-sm leading-7 text-white/90 drop-shadow-md md:text-base">
              از ایده و زمین تا ساخت، بازسازی و تحویل؛ همراه شما در توسعه پروژه‌های عمرانی و ساختمانی.
            </p>
            <div className="mb-6 flex flex-wrap gap-3">
              <a href="#owner-inquiry" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400">
                درخواست مشارکت در ساخت <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#project-inquiry" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/40 bg-slate-950/30 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-amber-400 hover:text-amber-400">
                ثبت درخواست اجرای پروژه
              </a>
              <a href="#project-inquiry" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/40 bg-slate-950/30 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-amber-400 hover:text-amber-400">
                درخواست بازسازی و دکوراسیون
              </a>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/40 px-3 py-1.5 text-xs text-white/80 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" /> تصویر مفهومی برای معرفی دپارتمان؛ نه نمونه‌کار واقعی
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
            <HardHat className="h-4 w-4" /> هویت دپارتمان
          </p>
          <h2 className="mb-4 text-2xl font-bold leading-snug text-primary md:text-3xl">فراتر از پیمانکاری؛ توسعه، مشارکت و ساخت متناسب با ظرفیت هر پروژه</h2>
          <p className="mb-4 leading-8 text-secondary">
            دپارتمان ساختمان، عمران و توسعه پروژه‌های گروه حسن قاسمی با رویکرد توسعه، سرمایه‌گذاری، مشارکت، ساخت، بازسازی و تکمیل پروژه‌های ساختمانی شکل گرفته است. از بررسی اولیه زمین و تعریف مدل همکاری تا هماهنگی اجرا و تحویل، مسیر هر پروژه بر اساس شرایط واقعی آن بررسی می‌شود.
          </p>
          <p className="leading-7 text-muted">
            دامنه خدمات اجرایی، طراحی، نظارت و تأمین، بر اساس ظرفیت و صلاحیت عوامل هر پروژه تعیین می‌شود. خدمات رسمی مهندسی و نظارت قانونی فقط از مسیر افراد دارای صلاحیت و مجوزهای لازم انجام خواهد شد.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {[
            { title: 'شفافیت در قرارداد', desc: 'دامنه، سهم، هزینه، مدت و مسئولیت‌ها روشن می‌شوند.', icon: FileCheck2 },
            { title: 'مدیریت منابع', desc: 'برنامه‌ریزی منابع، هزینه و زمان متناسب با پروژه.', icon: ClipboardCheck },
            { title: 'همکاری تخصصی', desc: 'هماهنگی مهندسان و مجریان واجد صلاحیت در چارچوب قانونی.', icon: BadgeCheck },
          ].map(({ title, desc, icon: Icon }) => (
            <div key={title} className="flex gap-3 rounded-2xl border border-theme bg-card p-4 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"><Icon className="h-5 w-5" /></span>
              <div><h3 className="mb-1 font-semibold text-primary">{title}</h3><p className="text-sm leading-6 text-muted">{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby="construction-network-title">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 space-y-4 lg:order-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Sparkles className="h-4 w-4" /> هم‌افزایی دپارتمان‌های گروه حسن قاسمی
            </p>
            <h2 id="construction-network-title" className="text-2xl font-bold leading-snug text-primary md:text-3xl">
              از مصالح و ملک تا سرمایه‌گذاری و توسعهٔ پروژه
            </h2>
            <p className="leading-7 text-secondary">
              دپارتمان ساختمان در کنار فولاد و ملزومات فلزی، املاک، سرمایه‌گذاری و دیگر بخش‌های گروه کار می‌کند. این پیوندها برای هماهنگی فرصت‌ها و نیازهای پروژه‌اند؛ دامنهٔ هر همکاری جداگانه بررسی می‌شود.
            </p>
            <p className="text-sm leading-7 text-muted">
              دپارتمان فعال در این صفحه مشخص است؛ کارت‌های اطراف لوگو برای رفتن به دیگر دپارتمان‌های گروه حسن قاسمی هستند.
            </p>
          </div>

          <div className="order-1 relative lg:order-2">
            <div className="inv-stage">
              <div className="inv-stage-featured">
                <div className="inv-featured-card">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 md:h-16 md:w-16">
                    <HardHat className="h-7 w-7 md:h-8 md:w-8" />
                  </div>
                  <p className="mb-1 text-[11px] font-medium tracking-wide text-amber-600 dark:text-amber-400">دپارتمان فعلی</p>
                  <h3 className="mb-2 text-lg font-extrabold leading-snug text-primary md:text-xl">ساختمان، عمران و توسعه پروژه‌ها</h3>
                  <p className="mb-4 text-xs leading-6 text-muted md:text-sm">ساخت، مشارکت، بازسازی و هماهنگی توسعه پروژه</p>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                    صفحهٔ فعال
                  </span>
                </div>
              </div>

              <nav className="inv-stage-orbit relative flex items-center justify-center" aria-label="پیوند به دیگر دپارتمان‌های گروه حسن قاسمی">
                <div
                  ref={sceneRef}
                  className={`scene-3d investment-orbit-scene construction-orbit-scene ${multiArc ? 'investment-orbit-many' : ''}`}
                  style={{
                    '--desktop-radius': `${desktopOrbitRadius}px`,
                    '--desktop-height': `${desktopOrbitHeight}px`,
                  } as CSSProperties}
                >
                  <div className="orbit-shadow" aria-hidden="true" />
                  {otherDepartments.map((department, index) => {
                    const Icon = department.icon;
                    return (
                      <Link
                        key={department.id}
                        to={department.path}
                        aria-label={`رفتن به دپارتمان ${department.title}`}
                        className={`orbit-slot ${multiArc ? (index % 2 === 0 ? 'investment-lane-outer' : 'investment-lane-inner') : ''}`}
                        style={{
                          '--i': index,
                          '--angle': `${-90 - index * arcAngleStep}deg`,
                          '--mobile-angle': `${index * arcAngleStep}deg`,
                        } as CSSProperties}
                      >
                        <div className="orbit-card group">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 transition group-hover:bg-amber-500/25 dark:text-amber-400 md:h-10 md:w-10">
                            <Icon className="h-5 w-5 md:h-6 md:w-6" />
                          </div>
                          <span className="text-center text-[11px] font-bold leading-tight text-primary md:text-xs">{department.title}</span>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="orbit-core">
                    <span className="orbit-glow" aria-hidden="true" />
                    <img
                      src="/logo.webp"
                      alt="لوگوی گروه صنعتی و سرمایه‌گذاری حسن قاسمی"
                      width="220"
                      height="220"
                      loading="lazy"
                      decoding="async"
                      className="orbit-logo h-[120px] w-[120px] md:h-[176px] md:w-[176px] lg:h-[208px] lg:w-[208px]"
                    />
                  </div>
                </div>
                <div aria-hidden="true" className="absolute -z-10 left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />
              </nav>
            </div>
          </div>
        </div>
      </section>


      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
            <HardHat className="h-4 w-4" /> هویت دپارتمان
          </p>
          <h2 className="mb-4 text-2xl font-bold leading-snug text-primary md:text-3xl">فراتر از پیمانکاری؛ توسعه، مشارکت و ساخت متناسب با ظرفیت هر پروژه</h2>
          <p className="mb-4 leading-8 text-secondary">
            دپارتمان ساختمان، عمران و توسعه پروژه‌های GIIG با رویکرد توسعه، سرمایه‌گذاری، مشارکت، ساخت، بازسازی و تکمیل پروژه‌های ساختمانی شکل گرفته است. از بررسی اولیه زمین و تعریف مدل همکاری تا هماهنگی اجرا و تحویل، مسیر هر پروژه بر اساس شرایط واقعی آن بررسی می‌شود.
          </p>
          <p className="leading-7 text-muted">
            دامنه خدمات اجرایی، طراحی، نظارت و تأمین، بر اساس ظرفیت و صلاحیت عوامل هر پروژه تعیین می‌شود. خدمات رسمی مهندسی و نظارت قانونی فقط از مسیر افراد دارای صلاحیت و مجوزهای لازم انجام خواهد شد.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {[
            { title: 'شفافیت در قرارداد', desc: 'دامنه، سهم، هزینه، مدت و مسئولیت‌ها روشن می‌شوند.', icon: FileCheck2 },
            { title: 'مدیریت منابع', desc: 'برنامه‌ریزی منابع، هزینه و زمان متناسب با پروژه.', icon: ClipboardCheck },
            { title: 'همکاری تخصصی', desc: 'هماهنگی مهندسان و مجریان واجد صلاحیت در چارچوب قانونی.', icon: BadgeCheck },
          ].map(({ title, desc, icon: Icon }) => (
            <div key={title} className="flex gap-3 rounded-2xl border border-theme bg-card p-4 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"><Icon className="h-5 w-5" /></span>
              <div><h3 className="mb-1 font-semibold text-primary">{title}</h3><p className="text-sm leading-6 text-muted">{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-theme bg-body/60 py-12 md:py-16" aria-labelledby="construction-audience-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="mb-2 text-sm font-semibold text-amber-600 dark:text-amber-400">سه مسیر همکاری</p><h2 id="construction-audience-title" className="text-2xl font-bold text-primary md:text-3xl">برای هر نیاز، مسیر مناسب خود را پیدا کنید</h2></div>
            <p className="max-w-xl text-sm leading-6 text-muted">از پیشنهاد مشارکت مالک تا درخواست اجرای پروژه و بازسازی ملک.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {stakeholderPaths.map(({ title, detail, icon: Icon, href }, index) => (
              <a key={title} href={href} className="group flex min-h-40 items-start gap-4 rounded-2xl border border-theme bg-card p-5 transition hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-slate-950 dark:text-amber-400"><Icon className="h-6 w-6" /></span>
                <span><span className="mb-1 block text-xs font-semibold text-amber-600 dark:text-amber-400">مسیر {String(index + 1).padStart(2, '0')}</span><strong className="block text-lg text-primary">{title}</strong><span className="mt-1 block text-sm leading-6 text-muted">{detail}</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8" aria-labelledby="construction-services-title">
        <div className="mb-10 max-w-3xl">
          <p className="mb-2 text-sm font-semibold text-amber-600 dark:text-amber-400">۱۲ حوزه پیشنهادی همکاری</p>
          <h2 id="construction-services-title" className="mb-3 text-2xl font-bold text-primary md:text-3xl">خدمات ساختمان، عمران و توسعه پروژه‌ها</h2>
          <p className="leading-7 text-muted">موارد زیر مسیرهای تخصصی قابل بررسی هستند؛ اجرای هر خدمت پس از ارزیابی نیاز، صلاحیت عوامل و توافق قراردادی تعریف می‌شود.</p>
        </div>
        <div className="space-y-12">
          {serviceGroups.map((group, groupIndex) => (
            <div key={group.title}>
              <div className="mb-5 flex flex-col gap-2 border-b border-theme pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div><p className="mb-1 text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400">{group.en}</p><h3 className="text-xl font-bold text-primary md:text-2xl">{group.title}</h3></div>
                <p className="max-w-2xl text-sm leading-6 text-muted">{group.summary}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {group.services.map(({ title, en, description, icon: Icon, points }, index) => (
                  <article key={title} className="flex h-full flex-col rounded-2xl border border-theme bg-card p-5 shadow-card transition hover:border-amber-500/35">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"><Icon className="h-5 w-5" /></span>
                      <span className="text-xs font-bold text-muted">{String(groupIndex * 5 + index + 1).padStart(2, '0')}</span>
                    </div>
                    <h4 className="mb-1 text-lg font-bold leading-snug text-primary">{title}</h4>
                    <p lang="en" className="mb-3 text-[10px] font-semibold tracking-wide text-amber-700 dark:text-amber-400">{en}</p>
                    <p className="mb-4 text-sm leading-7 text-secondary">{description}</p>
                    <ul className="mt-auto space-y-2 border-t border-theme pt-4">
                      {points.map((point) => <li key={point} className="flex gap-2 text-sm leading-6 text-muted"><Check className="mt-1 h-4 w-4 shrink-0 text-amber-500" />{point}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-14 text-white md:py-20" aria-labelledby="construction-process-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="mb-2 text-sm font-semibold text-amber-400">مشارکت با مالکان</p>
            <h2 id="construction-process-title" className="mb-4 text-2xl font-bold leading-snug md:text-3xl">مسیر بررسی و مشارکت در ساخت</h2>
            <p className="mb-6 leading-7 text-white/70">هر تصمیم درباره همکاری پس از بررسی اطلاعات ملک و ظرفیت پروژه گرفته می‌شود. هیچ سود، زمان یا نتیجه‌ای پیش از ارزیابی و قرارداد تضمین نمی‌شود.</p>
            <a href="#owner-inquiry" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400">ثبت درخواست اولیه <ArrowDownLeft className="h-4 w-4" /></a>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {participationSteps.map((step, index) => (
              <li key={step.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500 text-sm font-extrabold text-slate-950">{index + 1}</span>
                <span><strong className="mb-1 block text-sm text-white">{step.title}</strong><span className="block text-xs leading-6 text-white/65">{step.detail}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8" aria-labelledby="construction-portfolio-title">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-2 text-sm font-semibold text-amber-600 dark:text-amber-400">پروژه‌ها و سوابق</p><h2 id="construction-portfolio-title" className="text-2xl font-bold text-primary md:text-3xl">پروژه‌ها و سوابق کاری</h2></div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-theme px-3 py-1.5 text-xs text-muted"><ShieldCheck className="h-4 w-4 text-amber-500" /> انتشار سوابق فقط با اطلاعات مستند</span>
        </div>
        <p className="mb-7 max-w-3xl leading-7 text-muted">برای حفظ دقت و اعتماد، در حال حاضر پروژهٔ نمونه یا تصویر مفهومی به‌عنوان سابقهٔ اجرا نمایش داده نمی‌شود. پرونده‌های واقعی پس از تأیید اطلاعات، نقش گروه حسن قاسمی و تصاویر مستند در این بخش قرار می‌گیرند.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {portfolioCategories.map(({ title, icon: Icon }) => (
            <article key={title} className="rounded-2xl border border-dashed border-theme bg-card/70 p-5">
              <Icon className="mb-4 h-6 w-6 text-amber-600 dark:text-amber-400" />
              <h3 className="mb-2 font-semibold text-primary">{title}</h3>
              <p className="text-xs leading-6 text-muted">پروندهٔ مستند پروژه در این دسته منتشر می‌شود.</p>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <h3 className="mb-2 font-semibold text-primary">اطلاعات هر پروندهٔ پروژه</h3>
          <div className="grid gap-2 text-sm text-secondary sm:grid-cols-2 lg:grid-cols-4">
            {['نام و شهر پروژه', 'نوع فعالیت و نقش گروه حسن قاسمی', 'متراژ و سال واقعی', 'وضعیت: تکمیل‌شده یا در حال اجرا', 'مراحل مستند اجرا', 'تصاویر واقعی و تأییدشده', 'طرح یا رندر؛ با برچسب جداگانه'].map((item) => <p key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />{item}</p>)}
          </div>
        </div>
      </section>

      <section className="border-y border-theme bg-body/70 py-14 md:py-18" aria-labelledby="construction-quality-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div><p className="mb-2 text-sm font-semibold text-amber-600 dark:text-amber-400">کیفیت، ایمنی و استانداردها</p><h2 id="construction-quality-title" className="mb-4 text-2xl font-bold text-primary md:text-3xl">تعریف مسئولیت‌ها، پیش‌نیاز اعتماد است</h2><p className="leading-7 text-muted">رعایت مقررات ملی ساختمان، الزامات ایمنی کارگاه و انتخاب عوامل دارای صلاحیت، با توجه به نوع و محل پروژه بررسی می‌شود. نظارت رسمی مهندسی خدمت مستقل و تابع ضوابط قانونی است.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['قرارداد و هزینه', 'شرح خدمات، پرداخت‌ها، تغییرات و تعهدات طرفین'],
              ['زمان‌بندی و گزارش', 'مراحل کار، نقاط کنترل و گزارش پیشرفت'],
              ['کیفیت و مدارک فنی', 'مشخصات مصالح و مستندات متناسب با پروژه'],
              ['ایمنی و صلاحیت', 'هماهنگی مسئولیت کارگاه و عوامل واجد شرایط'],
            ].map(([title, desc]) => <div key={title} className="rounded-2xl border border-theme bg-card p-4"><h3 className="mb-1 flex items-center gap-2 font-semibold text-primary"><ShieldCheck className="h-4 w-4 text-amber-500" />{title}</h3><p className="text-sm leading-6 text-muted">{desc}</p></div>)}
          </div>
        </div>
      </section>

      <section id="owner-inquiry" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-20 lg:px-8" aria-labelledby="construction-inquiry-title">
        <div className="mb-8 max-w-3xl"><p className="mb-2 text-sm font-semibold text-amber-600 dark:text-amber-400">شروع گفت‌وگو</p><h2 id="construction-inquiry-title" className="mb-3 text-2xl font-bold text-primary md:text-3xl">زمین دارید؟ برای ساخت و توسعهٔ ملک با گروه حسن قاسمی گفت‌وگو کنید</h2><p className="leading-7 text-muted">درخواست پس از بررسی اولیه موقعیت، اطلاعات مالکیت، ظرفیت ساخت و توجیه اقتصادی برای گفت‌وگو و بررسی تخصصی پیگیری می‌شود.</p></div>
        <div className="grid gap-6 lg:grid-cols-2">
          <form onSubmit={submitInquiry} className="space-y-4 rounded-2xl border border-theme bg-card p-5 shadow-card md:p-7">
            <h3 className="text-lg font-bold text-primary">فرم درخواست اولیهٔ مشارکت یا پروژه</h3>
            <p className="text-xs leading-6 text-muted">ارسال، برنامهٔ ایمیل دستگاه شما را باز می‌کند؛ اطلاعات در این وب‌سایت ذخیره نمی‌شود. تصاویر و مدارک را پس از هماهنگی از مسیر امن دریافت می‌کنیم.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs text-muted"><span>نام و نام خانوادگی</span><input name="نام" required autoComplete="name" className="w-full min-h-11 rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary" /></label>
              <label className="space-y-1.5 text-xs text-muted"><span>شماره تماس</span><input name="شماره تماس" type="tel" required autoComplete="tel" inputMode="tel" className="w-full min-h-11 rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary" /></label>
              <label className="space-y-1.5 text-xs text-muted"><span>شهر و منطقهٔ ملک</span><input name="شهر و منطقه" placeholder="مثلاً مشهد، الهیه" className="w-full min-h-11 rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary" /></label>
              <label className="space-y-1.5 text-xs text-muted"><span>نوع ملک</span><select name="نوع ملک" defaultValue="زمین" className="w-full min-h-11 rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary"><option>زمین</option><option>خانهٔ کلنگی</option><option>آپارتمان</option><option>ملک تجاری</option><option>ویلا</option><option>سایر</option></select></label>
              <label className="space-y-1.5 text-xs text-muted"><span>مساحت تقریبی (مترمربع)</span><input name="مساحت تقریبی" type="number" min="0" inputMode="numeric" className="w-full min-h-11 rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary" /></label>
              <label className="space-y-1.5 text-xs text-muted"><span>وضعیت سند و مالکیت</span><select name="وضعیت سند" defaultValue="" className="w-full min-h-11 rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary"><option value="">انتخاب کنید</option><option>سند رسمی</option><option>در حال استعلام</option><option>سایر / نیازمند بررسی</option></select></label>
              <label className="space-y-1.5 text-xs text-muted sm:col-span-2"><span>نوع همکاری موردنظر</span><select name="نوع همکاری" defaultValue="مشارکت در ساخت" className="w-full min-h-11 rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary"><option>مشارکت در ساخت</option><option>ساخت یا اجرای پروژه</option><option>بازسازی و نوسازی</option><option>مدیریت پروژه</option><option>کابینت و دکوراسیون</option><option>سایر</option></select></label>
              <label className="space-y-1.5 text-xs text-muted sm:col-span-2"><span>توضیحات کوتاه</span><textarea name="توضیحات" rows={4} className="w-full min-h-28 resize-y rounded-xl border border-theme bg-body px-3 py-2 text-sm text-primary" placeholder="وضعیت فعلی ملک و درخواست خود را توضیح دهید." /></label>
            </div>
            <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400 sm:w-auto">ارسال درخواست اولیه <ArrowLeft className="h-4 w-4" /></button>
          </form>
          <div id="project-inquiry" className="scroll-mt-24 rounded-2xl border border-theme bg-card p-6 md:p-8">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400"><Ruler className="h-6 w-6" /></span>
            <h3 className="mb-3 text-xl font-bold text-primary">درخواست مشاوره و برآورد اولیه</h3>
            <p className="mb-5 leading-7 text-secondary">برای ساخت، مشارکت، بازسازی، طراحی داخلی یا مدیریت پروژه، نوع خدمت، محل، ابعاد تقریبی، زمان مدنظر و اطلاعات تماس را آماده کنید تا مسیر گفت‌وگو دقیق‌تر باشد.</p>
            <ul className="mb-6 space-y-2 text-sm text-muted">{['نوع پروژه و کاربری', 'شهر و وضعیت فعلی', 'ابعاد و دامنهٔ مدنظر', 'زمان و اولویت‌های کارفرما'].map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-amber-500" />{item}</li>)}</ul>
            <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-theme px-5 py-3 text-sm font-semibold text-primary transition hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400">تماس و دریافت راهنمایی <ArrowLeft className="h-4 w-4" /></Link>
            <div className="mt-8 rounded-xl bg-amber-500/5 p-4"><h4 className="mb-2 flex items-center gap-2 font-semibold text-primary"><Factory className="h-4 w-4 text-amber-500" />تأمین ملزومات فلزی پروژه</h4><p className="mb-3 text-sm leading-6 text-muted">برای بررسی تأمین آهن‌آلات و ملزومات فلزی، با دپارتمان فولاد گروه حسن قاسمی هماهنگ شوید.</p><a href={steelStoreUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700 dark:text-amber-400">مشاهده سبد محصولات فولادی <ArrowLeft className="h-4 w-4" /></a></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-l from-amber-600 to-amber-800 p-7 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div><p className="mb-2 text-sm font-bold text-slate-950/75">گروه حسن قاسمی · ساخت، توسعه و مشارکت</p><h2 className="mb-2 text-2xl font-extrabold text-slate-950 md:text-3xl">همراه شما در مسیر ساخت، توسعه و سرمایه‌گذاری</h2><p className="max-w-3xl leading-7 text-slate-950/80">برای بررسی اولیه ملک یا پروژه، درخواست مشارکت، بازسازی یا اجرای ساختمان با ما در ارتباط باشید.</p></div>
            <Link to="/contact" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-amber-400 transition hover:bg-slate-900">تماس با گروه حسن قاسمی <ArrowLeft className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
