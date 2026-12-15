import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  TrendingUp,
  Factory,
  Building2,
  HardHat,
  Globe,
  Users,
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
  Construction,
  Sparkles,
  Newspaper,
} from 'lucide-react';

/* ---------- داده‌های صفحه ---------- */

/** دپارتمان‌های دیگر گروه — در استیج موشن (چپ / زیر کارت اصلی) */
const otherDepartments = [
  { id: 'steel', title: 'فولاد و صنعت', subtitle: 'تأمین و فروش', icon: Factory, path: '/steel' },
  { id: 'construction', title: 'ساختمان', subtitle: 'عمران و اجرا', icon: HardHat, path: '/construction' },
  { id: 'realestate', title: 'املاک', subtitle: 'مستغلات', icon: Building2, path: '/realestate' },
  { id: 'export', title: 'صادرات', subtitle: 'تجارت بین‌الملل', icon: Globe, path: '/export' },
  { id: 'news', title: 'رسانه', subtitle: 'اخبار تخصصی', icon: Newspaper, path: '/news' },
  { id: 'projects', title: 'پروژه‌ها', subtitle: 'اجرا و راهبری', icon: Briefcase, path: '/projects' },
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
    status: 'پذیرش پیشنهاد',
  },
  {
    title: 'لجستیک و زیرساخت',
    desc: 'انبار صنعتی، مراکز توزیع، سوله، پایانه‌های لجستیکی و پشتیبانی تجاری',
    icon: Truck,
    status: 'پذیرش پیشنهاد',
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

const sampleOpportunities = [
  {
    code: 'GIIG-INV-001',
    title: 'تأمین سرمایه خرید عمده مقاطع فولادی',
    domain: 'فولاد',
    location: 'مشهد / بازار داخلی',
    status: 'آماده مشارکت',
    statusTone: 'active',
  },
  {
    code: 'GIIG-INV-002',
    title: 'مشارکت در ساخت پروژه مسکونی چندواحدی',
    domain: 'ساختمان',
    location: 'مشهد',
    status: 'در حال بررسی',
    statusTone: 'review',
  },
  {
    code: 'GIIG-INV-003',
    title: 'خرید و بهسازی ملک کلنگی با ظرفیت ارزش‌افزوده',
    domain: 'املاک',
    location: 'مشهد',
    status: 'آماده مشارکت',
    statusTone: 'active',
  },
  {
    code: 'GIIG-INV-004',
    title: 'احیا و توسعه ظرفیت یک واحد تولیدی فلزی',
    domain: 'صنعت',
    location: 'خراسان رضوی',
    status: 'برنامه توسعه',
    statusTone: 'future',
  },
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
  return (
    <div>
      {/* ========== 01 Hero ========== */}
      <section
        aria-labelledby="investment-hero-title"
        className="relative overflow-hidden border-b border-theme min-h-[520px] md:min-h-[600px] flex items-center"
      >
        {/* تصویر پس‌زمینه */}
        <img
          src="/images/investment-hero.webp"
          alt="نمودار صعودی سرمایه‌گذاری و رشد اقتصادی دپارتمان سرمایه‌گذاری و توسعه اقتصادی GIIG"
          width={1920}
          height={800}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />

        {/* لایه‌های گرادیان سبک‌تر برای خوانایی متن بدون تاریک کردن کل تصویر */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-950/35 md:bg-gradient-to-l md:from-slate-950/70 md:via-slate-950/40 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"
        />

        {/* محتوای متنی */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 w-full">
          <div className="max-w-3xl">
            <p
              lang="en"
              className="text-amber-400 text-sm font-medium mb-3 tracking-wide drop-shadow-md"
            >
              INVESTMENT &amp; ECONOMIC DEVELOPMENT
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
              مرکز تصمیم‌گیری سرمایه‌ای گروه GIIG برای بررسی فرصت‌ها، امکان‌سنجی، مشارکت اقتصادی،
              پایش پروژه‌ها و برنامه‌ریزی خروج — در پیوند با دپارتمان‌های فولاد، ساختمان و املاک.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#request-investor"
                title="ثبت درخواست سرمایه‌گذاری در فرصت‌های GIIG"
                aria-label="من سرمایه‌گذار هستم — ثبت درخواست سرمایه‌گذاری"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-amber-500/20"
              >
                من سرمایه‌گذار هستم
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#request-project"
                title="ارسال پیشنهاد پروژه برای بررسی مشارکت اقتصادی"
                aria-label="پیشنهاد پروژه دارم — ارسال طرح برای مشارکت"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/40 bg-slate-950/30 backdrop-blur-sm text-white hover:border-amber-400 hover:text-amber-400 font-medium text-sm transition"
              >
                پیشنهاد پروژه دارم
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* ========== 02 معرفی + استیج موشن (لوگو کم‌رنگ + کارت متمایز) ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* متن */}
          <div className="space-y-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-400 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              قلب اقتصادی گروه GIIG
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
            استیج موشن
            دسکتاپ (lg+): لوگو کم‌رنگ بک‌گراند | چپ = دپارتمان‌های دیگر | راست = کارت بزرگ سرمایه‌گذاری
            زیر lg (وقتی کنار متن stack می‌شود): کارت اصلی بالا، بقیه زیر آن، لوگو کم‌رنگ پشت
          */}
          <div className="order-1 lg:order-2 relative">
            <div className="inv-stage">
              {/* لوگو کم‌رنگ پس‌زمینه */}
              <img
                src="/logo.webp"
                alt=""
                aria-hidden="true"
                width="400"
                height="400"
                loading="lazy"
                decoding="async"
                className="inv-stage-logo"
              />

              {/* کارت اصلی سرمایه‌گذاری — بالا در موبایل / راست در دسکتاپ */}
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

              {/* سایر دپارتمان‌ها — چپ دسکتاپ / زیر کارت در موبایل */}
              <div className="inv-stage-others">
                {otherDepartments.map((d) => {
                  const Icon = d.icon;
                  const isExternal = d.path.startsWith('http');
                  const cls =
                    'inv-other-card group';
                  const inner = (
                    <>
                      <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 text-right">
                        <p className="text-xs font-semibold text-primary truncate group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                          {d.title}
                        </p>
                        <p className="text-[10px] text-muted truncate">{d.subtitle}</p>
                      </div>
                    </>
                  );
                  return isExternal ? (
                    <a key={d.id} href={d.path} className={cls} target="_blank" rel="noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <Link key={d.id} to={d.path} className={cls}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 03 هشت گروه اصلی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
            حوزه‌های تخصصی سرمایه‌گذاری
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

      {/* ========== 04 اولویت‌های اجرایی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="rounded-2xl bg-card border border-theme p-6 md:p-8 shadow-card">
          <h2 className="text-xl md:text-2xl font-bold text-primary mb-2">اولویت‌های اجرایی فعلی</h2>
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

      {/* ========== 05 فرصت‌های نمونه ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
              فرصت‌های سرمایه‌گذاری GIIG
            </h2>
            <p className="text-sm text-muted max-w-xl">
              نمونه‌های نمایشی برای پیش‌طراحی؛ سامانه کامل فرصت‌ها به‌زودی فعال می‌شود.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full">
            <Construction className="w-3.5 h-3.5" />
            پنل فرصت‌ها در دست ساخت
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
          {sampleOpportunities.map((op) => (
            <article
              key={op.code}
              className="p-5 md:p-6 rounded-2xl bg-card border border-theme shadow-card hover:border-amber-500/30 transition"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-[11px] font-mono text-muted">{op.code}</span>
                <span
                  className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                    op.statusTone === 'active'
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
                      : op.statusTone === 'review'
                        ? 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/25'
                        : 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/25'
                  }`}
                >
                  {op.status}
                </span>
              </div>
              <h3 className="font-semibold text-primary text-base mb-2 leading-snug">{op.title}</h3>
              <div className="flex flex-wrap gap-2 text-xs text-muted">
                <span className="px-2 py-1 rounded-md bg-body border border-theme">{op.domain}</span>
                <span className="px-2 py-1 rounded-md bg-body border border-theme">{op.location}</span>
              </div>
            </article>
          ))}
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
            <p className="text-xs text-muted mb-5">علاقه‌مند به تخصیص سرمایه در فرصت‌های GIIG</p>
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

      {/* ========== 10 CTA نهایی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-amber-600 to-amber-800 p-8 md:p-12">
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-950 mb-2">
              GIIG؛ شناسایی فرصت‌ها، توسعه سرمایه و خلق ارزش اقتصادی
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
    </div>
  );
}
