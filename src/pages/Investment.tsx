import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SITE_URL, pagesSeo } from '../data/seo';
import {
  ArrowLeft,
  TrendingUp,
  Factory,
  Building2,
  HardHat,
  Globe,
  Briefcase,
  Truck,
  ClipboardCheck,
  ShieldCheck,
  FileText,
  Target,
  Search,
  Handshake,
  LineChart,
  LogOut,
  Sparkles,
  Newspaper,
  GraduationCap,
  MapPin,
  Phone,
} from 'lucide-react';

const investmentPageSeo = pagesSeo['/investment'];
const investmentPageUrl = `${SITE_URL}${investmentPageSeo.path}`;

const investmentFaqs = [
  {
    question: 'گروه حسن قاسمی چه فرصت‌های سرمایه‌گذاری را بررسی می‌کند؟',
    answer: 'پیشنهادهای مرتبط با فولاد و آهن‌آلات، زمین و املاک، ساخت‌وساز، تولید، تجارت و لجستیک؛ هر فرصت بر اساس مستندات و ظرفیت اقتصادی خودش بررسی می‌شود.',
  },
  {
    question: 'آیا بازده سرمایه‌گذاری یا سود پروژه تضمین می‌شود؟',
    answer: 'خیر. بازده قطعی یا تضمین‌شده اعلام نمی‌شود. تصمیم‌گیری باید با توجه به فرضیات مالی، شرایط بازار، ریسک‌های اجرایی و حقوقی هر پروژه انجام شود.',
  },
  {
    question: 'برای بررسی یک پروژه سرمایه‌گذاری چه اطلاعاتی لازم است؟',
    answer: 'موضوع و محل پروژه، وضعیت فعلی، سرمایه موردنیاز و آورده متقاضی، مدل مشارکت، زمان‌بندی و مستندات فنی و حقوقی به ارزیابی اولیه کمک می‌کنند.',
  },
  {
    question: 'امکان‌سنجی اقتصادی پروژه شامل چه مواردی است؟',
    answer: 'بررسی بازار، برآورد سرمایه و هزینه‌ها، تحلیل جریان نقدی و نقطه سربه‌سر، سنجش ریسک و مقایسه سناریوهای اجرایی از اجزای ارزیابی اقتصادی هستند.',
  },
];

/* ---------- داده‌های صفحه ---------- */

/** سایر دپارتمان‌ها — مدار دور لوگو (مثل Home) */
const otherDepartments = [
  { id: 'steel', title: 'فولاد و صنعت', icon: Factory, path: '/steel' },
  { id: 'construction', title: 'ساختمان', icon: HardHat, path: '/construction' },
  { id: 'realestate', title: 'املاک', icon: Building2, path: '/realestate' },
  { id: 'export', title: 'صادرات', icon: Globe, path: '/export' },
  { id: 'news', title: 'رسانه', icon: Newspaper, path: '/news' },
  { id: 'projects', title: 'پروژه‌ها', icon: Briefcase, path: '/projects' },
  { id: 'education', title: 'دانش و آموزش', icon: GraduationCap, path: '/education' },
];

const mainGroups = [
  {
    title: 'سرمایه‌گذاری صنعتی و تجاری',
    desc: 'فولاد و آهن‌آلات، کارخانه، ماشین‌آلات، تجارت بین‌الملل، بازیافت و احیای واحدهای اقتصادی',
    icon: Factory,
    status: 'فعال',
  },
  {
    title: 'سرمایه‌گذاری ملکی و ساختمانی',
    desc: 'زمین و املاک، ساخت‌وساز، بازسازی، ویلا و گردشگری، پروژه‌های شهری',
    icon: Building2,
    status: 'فعال',
  },
  {
    title: 'سرمایه‌گذاری مالی و ساختاردهی',
    desc: 'تأمین مالی پروژه، ساختاردهی سرمایه، زنجیره تأمین و گزارش‌دهی مالی',
    icon: TrendingUp,
    status: 'فعال',
  },
  {
    title: 'مشارکت‌های اقتصادی',
    desc: 'مشارکت با مالکان زمین، سازندگان، تولیدکنندگان و بازرگانان داخلی و خارجی',
    icon: Handshake,
    status: 'فعال',
  },
  {
    title: 'خرید و توسعه کسب‌وکار',
    desc: 'بررسی خرید کسب‌وکارهای فعال، احیای واحدهای کم‌فعالیت و توسعه شعب',
    icon: Briefcase,
    status: 'توسعه',
  },
  {
    title: 'لجستیک و زیرساخت',
    desc: 'انبار صنعتی، مراکز توزیع، سوله، پایانه‌های لجستیکی و پشتیبانی تجاری',
    icon: Truck,
    status: 'توسعه',
  },
  {
    title: 'امکان‌سنجی و ارزیابی اقتصادی',
    desc: 'برآورد سرمایه، جریان نقدی، نقطه سربه‌سر، ریسک و گزارش تصمیم‌گیری',
    icon: ClipboardCheck,
    status: 'فعال',
  },
  {
    title: 'پایش و خروج از سرمایه‌گذاری',
    desc: 'نظارت بر پیشرفت، انحراف بودجه، گزارش به شرکا و برنامه‌ریزی خروج',
    icon: LineChart,
    status: 'فعال',
  },
];

const priorities = [
  'تأمین مالی معاملات عمده فولاد',
  'سرمایه‌گذاری در پروژه‌های ساختمانی',
  'سرمایه‌گذاری در زمین و املاک',
  'خرید و احیای کارخانه‌ها',
  'سرمایه‌گذاری در تجهیزات و ماشین‌آلات',
  'مشارکت در تجارت صادراتی',
  'سرمایه‌گذاری در انبار و لجستیک',
  'سرمایه‌گذاری در کسب‌وکارهای فعال',
];

const featuredOpportunityVideos = [
  { src: '/forsat/video_2026-12-31_11-23-13.mp4', title: 'ویدئوی معرفی مجموعه — بخش اول' },
  { src: '/forsat/video_2026-12-31_11-23-17.mp4', title: 'ویدئوی معرفی مجموعه — بخش دوم' },
  { src: '/forsat/video_2026-12-31_11-23-18.mp4', title: 'ویدئوی معرفی مجموعه — بخش سوم' },
];

const processSteps = [
  { title: 'شناسایی فرصت', desc: 'بررسی بازار، دارایی و ظرفیت اقتصادی', icon: Search },
  { title: 'امکان‌سنجی', desc: 'تحلیل هزینه، درآمد، ریسک و زمان بازگشت', icon: ClipboardCheck },
  { title: 'مشارکت و تخصیص', desc: 'طراحی مدل همکاری و ورود سرمایه', icon: Handshake },
  { title: 'پایش عملکرد', desc: 'گزارش دوره‌ای پیشرفت فنی و مالی', icon: LineChart },
  { title: 'خروج هوشمند', desc: 'فروش دارایی، واگذاری سهم یا تکمیل پروژه', icon: LogOut },
];

const trustItems = [
  { title: 'شفافیت مالی', desc: 'سرمایه موردنیاز، نحوه مصرف و گزارش هزینه', icon: FileText },
  { title: 'قرارداد روشن', desc: 'سهم، تعهدات، مسئولیت‌ها و شرایط خروج', icon: ShieldCheck },
  { title: 'مدیریت ریسک', desc: 'شناسایی ریسک‌های اقتصادی، اجرایی و حقوقی', icon: Target },
  { title: 'گزارش عملکرد', desc: 'گزارش دوره‌ای پیشرفت به شرکا', icon: LineChart },
];

const futureAreas = [
  'انرژی و معادن',
  'کشاورزی و صنایع غذایی',
  'فناوری و هوش مصنوعی',
  'سلامت و آموزش',
  'گردشگری و تفریحی',
  'اقتصاد چرخشی و بازیافت',
];

export default function Investment() {
  const n = otherDepartments.length;
  const sceneRef = useRef<HTMLDivElement>(null);
  const multiArc = n > 6;
  const desktopCardSize = multiArc ? 72 : 82;
  const desktopOrbitRadius = multiArc
    ? 220
    : n > 1
      ? Math.max(160, Math.ceil((desktopCardSize * Math.SQRT2 + 8) / (2 * Math.sin(Math.PI / (2 * (n - 1))))))
      : 160;
  const desktopOrbitHeight = desktopOrbitRadius * 2 + desktopCardSize + 32;
  const arcAngleStep = n > 1 ? 180 / (n - 1) : 0;

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.classList.toggle('in-view', entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* ========== 01 Hero ========== */}
      <section
        aria-labelledby="investment-hero-title"
        className="relative overflow-hidden border-b border-theme min-h-[520px] md:min-h-[600px] flex items-center"
      >
        <img
          src="/images/departement-hero/investment-hero.webp"
          alt="نمودار صعودی سرمایه‌گذاری و رشد اقتصادی دپارتمان سرمایه‌گذاری و توسعه اقتصادی هلدینگ حسن قاسمی"
          width={1920}
          height={800}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-950/35 md:bg-gradient-to-l md:from-slate-950/70 md:via-slate-950/40 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 w-full">
          <div className="max-w-3xl">
            <p lang="en" className="text-amber-400 text-sm font-medium mb-3 tracking-wide drop-shadow-md">
              INVESTMENT & ECONOMIC DEVELOPMENT
            </p>
            <h1
              id="investment-hero-title"
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg"
            >
              دپارتمان سرمایه‌گذاری و توسعه اقتصادی
            </h1>
            <p className="text-lg md:text-xl text-amber-100/95 font-medium mb-3 drop-shadow-md">
              شناسایی فرصت‌ها، تخصیص هوشمند سرمایه، خلق ارزش اقتصادی
            </p>
            <p className="text-slate-100/90 leading-relaxed mb-8 max-w-2xl text-sm md:text-base drop-shadow">
              فرصت‌های سرمایه‌گذاری در فولاد و آهن‌آلات، زمین و املاک، ساخت‌وساز و پروژه‌های صنعتی؛
              با تمرکز بر امکان‌سنجی اقتصادی، مشارکت، ارزیابی ریسک و پایش عملکرد پروژه.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#request-investor"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-amber-500/20"
              >
                من سرمایه‌گذار هستم
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#request-project"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/40 bg-slate-950/30 backdrop-blur-sm text-white hover:border-amber-400 hover:text-amber-400 font-medium text-sm transition"
              >
                پیشنهاد پروژه دارم
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 02 معرفی + مدار Home-like + کارت متمایز سرمایه‌گذاری ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-400 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              قلب اقتصادی گروه حسن قاسمی
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary leading-snug">
              سرمایه‌گذاری هدفمند؛ خلق فرصت و توسعه ارزش اقتصادی
            </h2>
            <p className="text-secondary leading-relaxed">
              دپارتمان سرمایه‌گذاری و توسعه اقتصادی گروه صنعتی و سرمایه‌گذاری حسن قاسمی با رویکرد
              شناسایی، ارزیابی و توسعه فرصت‌های اقتصادی در حوزه‌های صنعتی، بازرگانی، ساختمانی و املاک
              فعالیت می‌کند.
            </p>
            <p className="text-muted text-sm leading-relaxed">
              این دپارتمان «کجا سرمایه‌گذاری کنیم، چه مقدار سرمایه وارد کنیم، چگونه شریک شویم و چه
              زمانی خارج شویم» را مدیریت می‌کند — در حالی که فروش روزانه فولاد، اجرای ساختمانی و
              بازاریابی املاک در دپارتمان‌های تخصصی دیگر انجام می‌شود.
            </p>
            <ul className="space-y-2 text-sm text-secondary">
              <li className="flex gap-2">
                <span className="text-amber-500 mt-0.5">●</span>
                سرمایه‌گذاری در خریدوفروش آهن‌آلات و محصولات فولادی
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 mt-0.5">●</span>
                سرمایه‌گذاری در زمین، ساختمان، بازسازی و ویلا
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 mt-0.5">●</span>
                مشارکت اقتصادی، امکان‌سنجی و پایش عملکرد پروژه‌ها
              </li>
            </ul>
          </div>

          {/*
            استیج:
            - موشن مثل Home: لوگو مرکز + دپارتمان‌ها در مدار
            - دسکتاپ RTL: کارت سرمایه‌گذاری سمت راست بصری | مدار سمت چپ بصری
              (در RTL ستون اول = راست صفحه → featured اول)
            - موبایل: کارت سرمایه‌گذاری بالا | مدار پایین
          */}
          <div className="order-1 lg:order-2 relative">
            <div className="inv-stage">
              {/* کارت متمایز سرمایه‌گذاری — order اول در CSS برای راست RTL و بالای موبایل */}
              <div className="inv-stage-featured">
                <div className="inv-featured-card">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/30">
                    <TrendingUp className="w-7 h-7 md:w-8 md:h-8" />
                  </div>
                  <p className="text-[11px] font-medium text-amber-600 dark:text-amber-400 mb-1 tracking-wide">
                    دپارتمان فعلی
                  </p>
                  <h3 className="text-lg md:text-xl font-extrabold text-primary leading-snug mb-2">
                    سرمایه‌گذاری و توسعه اقتصادی
                  </h3>
                  <p className="text-xs md:text-sm text-muted leading-relaxed mb-4">
                    مرکز تصمیم‌گیری سرمایه؛ شناسایی فرصت، مشارکت و پایش پروژه‌ها
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 rounded-full">
                    صفحه فعال
                  </span>
                </div>
              </div>

              {/* مدار Home-style — سایر دپارتمان‌ها */}
              <div className="inv-stage-orbit relative flex items-center justify-center">
                <div
                  ref={sceneRef}
                  className={`scene-3d investment-orbit-scene ${n > 6 ? 'investment-orbit-many' : ''}`}
                  style={{
                    '--desktop-radius': `${desktopOrbitRadius}px`,
                    '--desktop-height': `${desktopOrbitHeight}px`,
                  } as React.CSSProperties}
                >
                  <div className="orbit-shadow" aria-hidden="true" />

                  {otherDepartments.map((domain, i) => {
                    const Icon = domain.icon;
                    return (
                      <Link
                        key={domain.id}
                        to={domain.path}
                        className={`orbit-slot ${n > 6 ? (i % 2 === 0 ? 'investment-lane-outer' : 'investment-lane-inner') : ''}`}
                        style={
                          {
                            '--i': i,
                            '--angle': `${-90 - i * arcAngleStep}deg`,
                            '--mobile-angle': `${i * arcAngleStep}deg`,
                          } as React.CSSProperties
                        }
                      >
                        <div className="orbit-card group">
                          <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:bg-amber-500/25 transition">
                            <Icon className="w-5 h-5 md:w-6 md:h-6" />
                          </div>
                          <h3 className="font-bold text-primary text-[11px] md:text-xs text-center leading-tight">
                            {domain.title}
                          </h3>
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
                      className="orbit-logo w-[120px] h-[120px] md:w-[176px] md:h-[176px] lg:w-[208px] lg:h-[208px]"
                    />
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 03 فرصت ویژه سرمایه‌گذاری ========== */}
      <section
        id="investment-opportunities"
        aria-labelledby="featured-opportunities-title"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8"
      >
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" /> فرصت معرفی‌شده
            </p>
            <h2 id="featured-opportunities-title" className="text-2xl font-bold text-primary md:text-3xl">
              فرصت‌های سرمایه‌گذاری
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted">
            یک فرصت کشاورزی، باغی و تولیدی در خراسان رضوی؛ اطلاعات اولیه، تصویر و ویدئوهای مجموعه را ببینید.
          </p>
        </div>

        <article className="overflow-hidden rounded-3xl border border-theme bg-card shadow-card">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-9">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
                  خراسان رضوی
                </span>
                <span className="rounded-full border border-theme bg-body px-3 py-1 text-xs text-muted">
                  واگذاری مجموعه
                </span>
              </div>
              <h3 className="mb-3 text-xl font-extrabold leading-snug text-primary md:text-2xl">
                واگذاری مجموعه کشاورزی، باغی و تولیدی در آبقد – گلبهار
              </h3>
              <p className="mb-6 leading-7 text-secondary">
                فرصت معرفی‌شده با ظرفیت توسعه فعالیت‌های کشاورزی، گلخانه‌ای، دام و طیور و صنایع وابسته.
              </p>

              <div className="mb-6 grid grid-cols-2 gap-3">
                {[
                  ['۴۴٬۶۲۹ مترمربع', 'زمین کشاورزی و باغی'],
                  ['۱٬۹۲۷ مترمربع', 'سوله با سازه سبک'],
                  ['۲۱۳ مترمربع', 'ساختمان اربابی و نگهبانی'],
                  ['۹۰ متر', 'عمق چاه آب اعلام‌شده'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-theme bg-body p-3 sm:p-4">
                    <p className="mb-1 text-base font-extrabold text-primary sm:text-lg">{value}</p>
                    <p className="text-xs leading-5 text-muted">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <h4 className="mb-2 text-sm font-bold text-primary">امکانات و اطلاعات اعلام‌شده</h4>
                <ul className="grid gap-2 text-sm text-secondary sm:grid-cols-2">
                  {[
                    'استخر ذخیره آب',
                    'انشعابات آب، برق و گاز',
                    'سوابق و مجوزهای اعلام‌شده مرتبط با مرغداری و گلخانه',
                    'محدوده آبقد – گلبهار، خراسان رضوی',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-6">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-5 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4">
                <p className="text-xs font-medium text-amber-800 dark:text-amber-300">قیمت پیشنهادی واگذاری</p>
                <p className="my-1 text-2xl font-black text-primary">حدود ۶۵ میلیارد تومان</p>
                <p className="text-xs leading-5 text-muted">
                  شرایط پرداخت و پیشنهادهای نقدی یا توافقی با هماهنگی مالک قابل مذاکره است.
                </p>
              </div>

              <p className="mb-5 text-sm leading-6 text-secondary">
                مناسب برای سرمایه‌گذاران کشاورزی، فعالان دام و طیور، گلخانه‌داران و مجموعه‌های تولیدی یا توسعه کسب‌وکار.
              </p>
              <p className="mb-3 text-xs leading-5 text-muted">
                هماهنگی اطلاعات تکمیلی و بازدید: حسن قاسمی، گروه صنعتی، ساختمانی و سرمایه‌گذاری حسن قاسمی
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+989901171059"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> تماس برای اطلاعات و بازدید
                </a>
                <span className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-theme px-4 py-3 text-sm font-semibold text-primary">
                  <MapPin className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  محدوده آبقد – گلبهار
                </span>
              </div>
              <p className="mt-4 text-xs leading-5 text-muted">
                اطلاعات مساحت، امکانات، مجوزها و قیمت بر اساس شرح ارائه‌شده برای معرفی اولیه است؛ پیش از هر تصمیم، بازدید، استعلام اسناد و بررسی حقوقی و فنی مستقل انجام شود. این آگهی تضمین‌کننده بازده سرمایه‌گذاری نیست.
              </p>
            </div>

            <div className="border-t border-theme bg-slate-950/5 p-4 sm:p-6 lg:border-r lg:border-t-0">
              <a
                href="/forsat/Pasted%20image.png"
                target="_blank"
                rel="noreferrer"
                className="block overflow-hidden rounded-2xl border border-theme bg-slate-950"
                aria-label="مشاهده تصویر کامل آگهی فرصت کشاورزی آبقد – گلبهار"
              >
                <img
                  src="/forsat/Pasted%20image.png"
                  alt="آگهی تصویری مجموعه کشاورزی، باغی و تولیدی آبقد – گلبهار با مشخصات و قیمت پیشنهادی"
                  width={1240}
                  height={1240}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-[540px] w-full object-contain"
                />
              </a>
              <div className="mb-3 mt-7">
                <h4 className="text-base font-bold text-primary">ویدئوهای معرفی مجموعه</h4>
                <p className="mt-1 text-xs leading-5 text-muted">برای پخش، کنترل هر ویدئو را انتخاب کنید.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {featuredOpportunityVideos.map((video, index) => (
                  <figure key={video.src} className="overflow-hidden rounded-xl border border-theme bg-card">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster="/forsat/Pasted%20image.png"
                      className="aspect-video w-full bg-slate-950 object-cover"
                      aria-label={video.title}
                    >
                      <source src={video.src} type="video/mp4" />
                      مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.
                    </video>
                    <figcaption className="px-3 py-2 text-xs text-muted">ویدئو {index + 1} از مجموعه</figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                <MapPin className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                خراسان رضوی، محدوده آبقد – گلبهار
              </p>
            </div>
          </div>
        </article>
      </section>

      {/* ========== 04 هشت گروه اصلی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
            حوزه‌های سرمایه‌گذاری در فولاد، املاک و صنعت
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-sm md:text-base">
            ساختار اصلی دپارتمان در هشت گروه؛ جزئیات بیشتر و حوزه‌های توسعه آینده در ادامه آمده است.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {mainGroups.map((g) => {
            const Icon = g.icon;
            return (
              <article
                key={g.title}
                className="p-5 rounded-2xl bg-card border border-theme shadow-card hover:border-amber-500/35 transition flex flex-col"
              >
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                      g.status === 'فعال'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25'
                    }`}
                  >
                    {g.status}
                  </span>
                </div>
                <h3 className="font-semibold text-primary text-sm mb-2 leading-snug">{g.title}</h3>
                <p className="text-xs text-muted leading-relaxed flex-1">{g.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ========== 05 اولویت‌های اجرایی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="rounded-2xl bg-card border border-theme p-6 md:p-8 shadow-card">
          <h2 className="text-xl md:text-2xl font-bold text-primary mb-2">اولویت‌های پیشنهادی سرمایه‌گذاری</h2>
          <p className="text-sm text-muted mb-6 max-w-2xl">
            با توجه به اتصال دپارتمان‌های فولاد، ساختمان، املاک و تجارت، این محورها در مرحله توسعه بعدی
            در اولویت قرار دارند.
          </p>
          <ol className="grid sm:grid-cols-2 gap-3">
            {priorities.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-3 p-3 rounded-xl bg-body border border-theme text-sm text-secondary"
              >
                <span className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========== 06 فرآیند ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">فرآیند سرمایه‌گذاری</h2>
          <p className="text-muted text-sm md:text-base max-w-xl mx-auto">
            از شناسایی فرصت تا خروج؛ مسیر شفاف برای تصمیم‌گیری و همکاری
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative p-4 rounded-2xl bg-card border border-theme text-center shadow-card"
              >
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-[10px] text-amber-600 dark:text-amber-400 font-bold mb-1">
                  مرحله {i + 1}
                </p>
                <h3 className="text-sm font-semibold text-primary mb-1">{step.title}</h3>
                <p className="text-[11px] text-muted leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========== 07 اعتمادسازی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="rounded-2xl border border-theme bg-card p-6 md:p-8 shadow-card">
          <h2 className="text-xl md:text-2xl font-bold text-primary mb-2">اعتماد و شفافیت</h2>
          <p className="text-sm text-muted mb-6 max-w-2xl">
            در معرفی فرصت‌ها از ادعاهای تبلیغاتی فاصله می‌گیریم؛ فرضیات، ریسک‌ها و چارچوب قراردادی باید
            مشخص باشد. بازده مورد انتظار با سود تضمین‌شده یکی نیست.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trustItems.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="p-4 rounded-xl bg-body border border-theme">
                  <Icon className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2" />
                  <h3 className="text-sm font-semibold text-primary mb-1">{t.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{t.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== 08 آینده ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-lg font-bold text-primary mb-4">حوزه‌های توسعه آینده</h2>
        <div className="flex flex-wrap gap-2">
          {futureAreas.map((a) => (
            <span
              key={a}
              className="px-3 py-1.5 rounded-full text-xs text-muted bg-card border border-theme"
            >
              {a}
            </span>
          ))}
        </div>
      </section>

      {/* ========== 09 فرم‌های دو مسیره ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">درخواست همکاری</h2>
          <p className="text-muted text-sm max-w-xl mx-auto">
            دو مسیر جدا برای سرمایه‌گذار و صاحب پروژه. در نسخه میانی، ارسال نهایی از طریق صفحه تماس
            انجام می‌شود.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div
            id="request-investor"
            className="p-6 md:p-8 rounded-2xl bg-card border border-theme shadow-card"
          >
            <h3 className="text-lg font-bold text-primary mb-1">مسیر سرمایه‌گذار</h3>
            <p className="text-xs text-muted mb-5">علاقه‌مند به تخصیص سرمایه در فرصت‌های گروه حسن قاسمی</p>
            <ul className="space-y-2 text-sm text-secondary mb-6">
              <li>• حوزه موردعلاقه (فولاد، ملک، ساخت، …)</li>
              <li>• محدوده سرمایه قابل تخصیص</li>
              <li>• افق زمانی و نوع همکاری</li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
            >
              ثبت درخواست سرمایه‌گذاری
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div
            id="request-project"
            className="p-6 md:p-8 rounded-2xl bg-card border border-theme shadow-card"
          >
            <h3 className="text-lg font-bold text-primary mb-1">مسیر صاحب پروژه</h3>
            <p className="text-xs text-muted mb-5">پیشنهاد طرح برای بررسی و مشارکت</p>
            <ul className="space-y-2 text-sm text-secondary mb-6">
              <li>• موضوع و محل اجرای پروژه</li>
              <li>• سرمایه موردنیاز و آورده متقاضی</li>
              <li>• نوع مشارکت پیشنهادی</li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-theme hover:border-amber-500/40 text-secondary hover:text-amber-600 dark:hover:text-amber-400 font-semibold text-sm transition"
            >
              ارسال پیشنهاد پروژه
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== 10 پرسش‌های پرتکرار سرمایه‌گذاری ========== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16" aria-labelledby="investment-faq-title">
        <h2 id="investment-faq-title" className="text-2xl md:text-3xl font-bold text-primary mb-6">
          پرسش‌های متداول سرمایه‌گذاری و مشارکت
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-700 rounded-2xl border border-theme bg-card px-5 shadow-card">
          {investmentFaqs.map(({ question, answer }) => (
            <details key={question} className="investment-faq-row py-4">
              <summary className="cursor-pointer font-semibold text-primary leading-relaxed">{question}</summary>
              <p className="mt-3 text-sm leading-7 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ========== 11 CTA نهایی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-amber-600 to-amber-800 p-8 md:p-12">
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-950 mb-2">
              حسن قاسمی؛ شناسایی فرصت‌ها، توسعه سرمایه و خلق ارزش اقتصادی
            </h2>
            <p className="text-slate-900/80 mb-6 max-w-2xl text-sm md:text-base">
              آماده دریافت پیشنهادهای همکاری، بررسی فرصت‌های سرمایه‌گذاری و ایجاد ارتباط با شرکای
              اقتصادی هستیم.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-950 text-amber-400 font-semibold rounded-xl hover:bg-slate-900 transition shadow-lg text-sm"
            >
              تماس با واحد سرمایه‌گذاری
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${investmentPageUrl}#webpage`,
                url: investmentPageUrl,
                name: investmentPageSeo.title,
                description: investmentPageSeo.description,
                inLanguage: 'fa-IR',
                isPartOf: { '@id': `${SITE_URL}/#website` },
                about: { '@id': `${SITE_URL}/#organization` },
                primaryImageOfPage: {
                  '@type': 'ImageObject',
                  url: `${SITE_URL}${investmentPageSeo.image}`,
                  width: investmentPageSeo.imageWidth,
                  height: investmentPageSeo.imageHeight,
                },
                breadcrumb: { '@id': `${investmentPageUrl}#breadcrumb` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${investmentPageUrl}#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_URL },
                  { '@type': 'ListItem', position: 2, name: 'سرمایه‌گذاری', item: investmentPageUrl },
                ],
              },
              {
                '@type': 'FAQPage',
                '@id': `${investmentPageUrl}#faq`,
                mainEntity: investmentFaqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ],
          }),
        }}
      />
    </div>
  );
}
