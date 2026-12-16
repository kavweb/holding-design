import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Home,
  Store,
  Briefcase,
  Trees,
  MapPin,
  Globe,
  Factory,
  Wrench,
  TrendingUp,
  KeyRound,
  ShieldCheck,
  Search,
  FileCheck,
  Construction,
  Sparkles,
  HardHat,
  Newspaper,
  Handshake,
  Scale,
  BarChart3,
  Users,
} from 'lucide-react';

/** سایر دپارتمان‌ها برای مدار (مثل Investment) */
const otherDepartments = [
  { id: 'steel', title: 'فولاد و صنعت', icon: Factory, path: '/steel' },
  { id: 'construction', title: 'ساختمان', icon: HardHat, path: '/construction' },
  { id: 'investment', title: 'سرمایه‌گذاری', icon: TrendingUp, path: '/investment' },
  { id: 'export', title: 'صادرات', icon: Globe, path: '/export' },
  { id: 'news', title: 'رسانه', icon: Newspaper, path: '/news' },
  { id: 'projects', title: 'پروژه‌ها', icon: Briefcase, path: '/projects' },
];

/** شش گروه اصلی (پوشش ۲۳ بخش تخصصی) */
const mainPillars = [
  {
    title: 'املاک مسکونی و تجاری',
    en: 'Residential & Commercial',
    icon: Home,
    items: [
      'املاک مسکونی و پروژه‌های آپارتمانی',
      'املاک تجاری و مراکز کسب‌وکار',
      'املاک اداری و سازمانی',
      'باغ‌ویلا و املاک تفریحی',
      'زمین و املاک کلنگی',
      'املاک گردشگری و اقامتی',
      'زمین‌های کشاورزی و روستایی',
    ],
  },
  {
    title: 'بازارهای داخلی و بین‌المللی',
    en: 'National & International Markets',
    icon: MapPin,
    items: [
      'املاک مشهد و خراسان رضوی',
      'تهران، شمال و سایر استان‌ها',
      'املاک و سرمایه‌گذاری ملکی بین‌المللی',
    ],
  },
  {
    title: 'املاک و دارایی‌های صنعتی',
    en: 'Industrial & Business Assets',
    icon: Factory,
    items: [
      'کارخانه، سوله و واحدهای تولیدی',
      'ماشین‌آلات و تجهیزات کارخانه‌ای',
      'انبارها و مراکز لجستیک',
      'خریدوفروش کسب‌وکارهای فعال',
    ],
  },
  {
    title: 'توسعه و سرمایه‌گذاری ملکی',
    en: 'Property Investment & Development',
    icon: TrendingUp,
    items: [
      'فرصت‌های سرمایه‌گذاری ملکی',
      'بازاریابی پروژه‌های سازندگان',
      'مزایده و واگذاری دارایی‌ها',
      'معاوضه و تهاتر املاک',
    ],
  },
  {
    title: 'خدمات تخصصی معاملات',
    en: 'Property Transaction Services',
    icon: Scale,
    items: [
      'ارزش‌گذاری و کارشناسی املاک',
      'بررسی حقوقی و فنی پیش از معامله',
    ],
  },
  {
    title: 'اطلاعات بازار و مدیریت دارایی',
    en: 'Market Intelligence & Asset Management',
    icon: BarChart3,
    items: [
      'اجاره و مدیریت املاک',
      'مطالعات بازار و گزارش‌های تحلیلی',
      'خدمات پس از معامله',
    ],
  },
];

const markets = [
  {
    title: 'مشهد و خراسان رضوی',
    subtitle: 'بازار منطقه‌ای اصلی',
    desc: 'فروش پروژه، آپارتمان، تجاری، اداری، زمین، باغ‌ویلا و فرصت مشارکت در ساخت در مشهد و شهرهای استان.',
    icon: Building2,
  },
  {
    title: 'تهران',
    subtitle: 'بازار پایتخت',
    desc: 'آپارتمان و برج، ساختمان تجاری و اداری، املاک لوکس و سرمایه‌ای، زمین و پروژه‌های ساختمانی.',
    icon: Briefcase,
  },
  {
    title: 'شمال ایران',
    subtitle: 'ویلا و املاک تفریحی',
    desc: 'مازندران، گیلان و گلستان؛ ویلا، باغ‌ویلا، زمین، آپارتمان و املاک ساحلی و جنگلی.',
    icon: Trees,
  },
  {
    title: 'بازارهای خارجی',
    subtitle: 'املاک بین‌المللی',
    desc: 'معرفی فرصت‌های ملکی در امارات، ترکیه، عمان و سایر بازارهای همکاری؛ با بررسی مقررات کشور مقصد.',
    icon: Globe,
  },
];

const industrialFocus = [
  { title: 'کارخانه و واحد تولیدی', desc: 'فعال، غیرفعال یا آماده بهره‌برداری؛ مشخصات زمین، زیربنا، مجوز و تجهیزات' },
  { title: 'سوله و انبار', desc: 'سوله صنعتی، انبار تجاری، سردخانه و مراکز توزیع' },
  { title: 'ماشین‌آلات و تجهیزات', desc: 'خطوط تولید، فولاد و فلزات، غذایی، بسته‌بندی، CNC و تجهیزات کارگاهی' },
  { title: 'کسب‌وکار فعال', desc: 'واگذاری مجموعه تولیدی، تجاری یا خدماتی با تفکیک ملک، تجهیزات و سهام' },
];

const trustSteps = [
  'دریافت اطلاعات مالک یا نماینده مجاز',
  'دریافت مستندات مالکیت یا اختیار عرضه',
  'بررسی اولیه مشخصات، کاربری و اطلاعات ارائه‌شده',
  'بررسی وضعیت مجوزها و محدودیت‌های قابل استعلام',
  'تطبیق اطلاعات آگهی با مستندات در دسترس',
  'ثبت تاریخ آخرین بررسی و وضعیت آگهی',
  'هماهنگی بازدید و ارجاع به مسیر قانونی مربوط',
];

const listingStatuses = [
  { label: 'ثبت اولیه', desc: 'اطلاعات اولیه دریافت شده' },
  { label: 'بررسی اولیه', desc: 'مدارک بررسی اولیه شده' },
  { label: 'فعال', desc: 'آماده هماهنگی بازدید' },
  { label: 'غیرفعال', desc: 'فروش متوقف یا انجام‌شده' },
];

const audience = [
  { title: 'خریداران و فروشندگان', desc: 'املاک مسکونی و تجاری', icon: Users },
  { title: 'سرمایه‌گذاران', desc: 'پروژه‌های ساختمانی و ملکی', icon: TrendingUp },
  { title: 'مالکان زمین و کارخانه', desc: 'املاک و دارایی‌های صنعتی', icon: Factory },
  { title: 'دارایی‌های صنعتی', desc: 'تجهیزات و ماشین‌آلات کارخانه‌ای', icon: Wrench },
];

export default function RealEstate() {
  const n = otherDepartments.length;
  const angleStep = 360 / n;
  const sceneRef = useRef<HTMLDivElement>(null);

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
      <section className="relative overflow-hidden border-b border-theme">
        <div className="absolute inset-0 bg-gradient-to-bl from-amber-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="max-w-3xl">
            <p className="text-amber-600 dark:text-amber-400 text-sm font-medium mb-2 tracking-wide">
              REAL ESTATE, PROPERTY & INDUSTRIAL ASSETS
            </p>
            <p className="text-xs text-muted mb-3">دپارتمان شماره ۳ · انجمن املاک و مستغلات</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary leading-tight mb-4">
              دپارتمان املاک، مستغلات و دارایی‌های صنعتی
            </h1>
            <p className="text-lg md:text-xl text-secondary font-medium mb-3">
              فرصت‌های ملکی و سرمایه‌ای؛ از شناسایی تا معامله و توسعه
            </p>
            <p className="text-muted leading-relaxed mb-4 max-w-2xl text-sm md:text-base">
              املاک مشهد، سرمایه‌گذاری املاک و معرفی دارایی‌های صنعتی با گروه صنعتی و سرمایه‌گذاری
              حسن قاسمی (GIIG) — پوشش مشهد و خراسان رضوی، تهران، شمال ایران و بازارهای بین‌المللی.
            </p>
            <p className="text-xs text-muted mb-8">
              مشهد · خراسان رضوی · تهران · شمال ایران · بازارهای بین‌المللی
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#list-property"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition"
              >
                ثبت ملک / پروژه
                <ArrowLeft className="w-4 h-4" />
              </a>
              <a
                href="#request-buy"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-theme text-secondary hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400 font-medium text-sm transition"
              >
                درخواست خرید
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 02 معرفی + مدار ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-400 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              انجمن املاک و مستغلات GIIG
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary leading-snug">
              مرکز حرفه‌ای معرفی، بازاریابی و توسعه املاک و دارایی‌های صنعتی
            </h2>
            <p className="text-secondary leading-relaxed">
              دپارتمان املاک، مستغلات و دارایی‌های صنعتی گروه صنعتی و سرمایه‌گذاری حسن قاسمی با هدف
              توسعه فعالیت‌های ملکی، بازاریابی و عرضه پروژه‌های ساختمانی، شناسایی فرصت‌های سرمایه‌گذاری
              و معرفی دارایی‌های صنعتی فعالیت می‌کند.
            </p>
            <p className="text-muted text-sm leading-relaxed">
              تمرکز بر املاک مسکونی، تجاری، اداری، زمین، باغ‌ویلا، پروژه‌های ساختمانی، کارخانه‌ها و
              تجهیزات صنعتی — برای ایجاد ارتباط میان مالکان، خریداران، سرمایه‌گذاران و فعالان اقتصادی.
              GIIG با اطلاعات شفاف و پیگیری منظم، مسیر بررسی و انجام معاملات را حرفه‌ای‌تر می‌کند.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {audience.map((a) => {
                const Icon = a.icon;
                return (
                  <div key={a.title} className="p-3 rounded-xl bg-card border border-theme">
                    <Icon className="w-4 h-4 text-amber-600 dark:text-amber-400 mb-1.5" />
                    <p className="text-xs font-semibold text-primary">{a.title}</p>
                    <p className="text-[11px] text-muted">{a.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="inv-stage">
              <div className="inv-stage-featured">
                <div className="inv-featured-card">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/30">
                    <Building2 className="w-7 h-7 md:w-8 md:h-8" />
                  </div>
                  <p className="text-[11px] font-medium text-amber-600 dark:text-amber-400 mb-1 tracking-wide">
                    دپارتمان فعلی
                  </p>
                  <h3 className="text-lg md:text-xl font-extrabold text-primary leading-snug mb-2">
                    املاک، مستغلات و دارایی‌های صنعتی
                  </h3>
                  <p className="text-xs md:text-sm text-muted leading-relaxed mb-4">
                    املاک مشهد · سرمایه‌گذاری املاک · دارایی صنعتی
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 rounded-full">
                    صفحه فعال
                  </span>
                </div>
              </div>

              <div className="inv-stage-orbit relative flex items-center justify-center">
                <div ref={sceneRef} className="scene-3d">
                  <div className="orbit-shadow" aria-hidden="true" />
                  {otherDepartments.map((domain, i) => {
                    const Icon = domain.icon;
                    return (
                      <Link
                        key={domain.id}
                        to={domain.path}
                        className="orbit-slot"
                        style={
                          {
                            '--i': i,
                            '--angle': `${angleStep}deg`,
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

      {/* ========== 03 جست‌وجو (پیش‌نمایش) ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-2xl bg-card border border-theme p-6 md:p-8 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-primary mb-1">جست‌وجوی املاک GIIG</h2>
              <p className="text-sm text-muted">
                فیلتر نوع درخواست، ملک، موقعیت و بودجه — سامانه کامل آگهی‌ها به‌زودی فعال می‌شود.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full shrink-0">
              <Construction className="w-3.5 h-3.5" />
              در دست ساخت
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 opacity-90">
            {['نوع درخواست', 'نوع ملک', 'موقعیت (مثلاً مشهد)', 'بودجه', 'متراژ'].map((label) => (
              <div key={label} className="px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-muted">
                {label}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-muted mt-4 flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5" />
            این فرم نمایشی است و هنوز به پایگاه آگهی متصل نیست.
          </p>
        </div>
      </section>

      {/* ========== 04 شش ستون اصلی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">ساختار تخصصی دپارتمان</h2>
          <p className="text-muted max-w-2xl mx-auto text-sm md:text-base">
            بیست‌وسه حوزه تخصصی در شش گروه اصلی؛ از املاک مسکونی تا دارایی صنعتی و سرمایه‌گذاری ملکی.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mainPillars.map((p) => {
            const Icon = p.icon;
            return (
              <article
                key={p.title}
                className="p-5 rounded-2xl bg-card border border-theme shadow-card hover:border-amber-500/35 transition flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-primary text-sm mb-0.5">{p.title}</h3>
                <p className="text-[10px] text-muted mb-3 font-medium tracking-wide">{p.en}</p>
                <ul className="space-y-1.5 flex-1">
                  {p.items.map((item) => (
                    <li key={item} className="text-xs text-secondary flex gap-2">
                      <span className="text-amber-500 shrink-0">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* ========== 05 بازارهای جغرافیایی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">بازارهای ملکی GIIG</h2>
          <p className="text-sm text-muted max-w-2xl">
            تمرکز ویژه بر املاک مشهد و خراسان رضوی به‌عنوان بازار منطقه‌ای اصلی، همراه با تهران، شمال
            و فرصت‌های بین‌المللی.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {markets.map((m) => {
            const Icon = m.icon;
            return (
              <article
                key={m.title}
                className="p-5 rounded-2xl bg-card border border-theme shadow-card hover:border-amber-500/30 transition"
              >
                <Icon className="w-6 h-6 text-amber-600 dark:text-amber-400 mb-3" />
                <h3 className="font-semibold text-primary mb-0.5">{m.title}</h3>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mb-2">
                  {m.subtitle}
                </p>
                <p className="text-xs text-muted leading-relaxed">{m.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ========== 06 دارایی صنعتی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="rounded-2xl border border-theme bg-card p-6 md:p-8 shadow-card">
          <h2 className="text-xl md:text-2xl font-bold text-primary mb-2">
            کارخانه، سوله و دارایی‌های صنعتی
          </h2>
          <p className="text-sm text-muted mb-6 max-w-2xl">
            پیوند طبیعی با حوزه فولاد و صنعت GIIG؛ معاملات با ارزش بالاتر و مشتریان سازمانی.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industrialFocus.map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-body border border-theme">
                <h3 className="text-sm font-semibold text-primary mb-1">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 07 سرمایه‌گذاری ملکی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              سرمایه‌گذاری املاک و مشارکت در توسعه
            </h2>
            <p className="text-secondary text-sm md:text-base leading-relaxed mb-4">
              معرفی پروژه‌های آماده سرمایه‌گذاری، زمین‌های دارای ظرفیت توسعه، مشارکت در ساخت و ارتباط
              مستقیم با دپارتمان سرمایه‌گذاری GIIG. میزان سرمایه، سهم پیشنهادی، مدت، ریسک‌ها و وضعیت
              مجوزها باید شفاف باشد؛ سود قطعی بدون مبنای قراردادی وعده داده نمی‌شود.
            </p>
            <ul className="space-y-2 text-sm text-secondary mb-6">
              <li className="flex gap-2">
                <span className="text-amber-500">●</span>
                پروژه‌های مسکونی، تجاری و اداری مشارکتی
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500">●</span>
                بازاریابی و فروش پروژه‌های سازندگان و انبوه‌سازان
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500">●</span>
                معاوضه، تهاتر و واگذاری دارایی‌های ملکی
              </li>
            </ul>
            <Link
              to="/investment"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
            >
              دپارتمان سرمایه‌گذاری
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Handshake, t: 'مشارکت در ساخت' },
              { icon: Store, t: 'بازاریابی پروژه' },
              { icon: KeyRound, t: 'واگذاری و مزایده' },
              { icon: FileCheck, t: 'بررسی اولیه اقتصادی' },
            ].map((x) => (
              <div
                key={x.t}
                className="p-4 rounded-2xl bg-card border border-theme shadow-card flex flex-col items-start gap-2"
              >
                <x.icon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                <span className="text-sm font-medium text-primary">{x.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 08 اعتمادسازی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="rounded-2xl border border-theme bg-card p-6 md:p-8 shadow-card">
          <div className="flex items-start gap-3 mb-4">
            <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-primary mb-1">
                GIIG Verified Property Information
              </h2>
              <p className="text-sm text-muted">
                تفاوت با سایت‌های آگهی عمومی: فرایند بررسی اطلاعات، نه تضمین مالکیت یا بی‌عیب بودن
                معامله. ثبت آگهی جای ثبت رسمی معامله را نمی‌گیرد.
              </p>
            </div>
          </div>
          <ol className="grid sm:grid-cols-2 gap-2 mb-6">
            {trustSteps.map((step, i) => (
              <li
                key={step}
                className="flex gap-2 text-sm text-secondary p-2.5 rounded-lg bg-body border border-theme"
              >
                <span className="text-amber-600 dark:text-amber-400 font-bold text-xs shrink-0 w-5">
                  {i + 1}.
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-2">
            {listingStatuses.map((s) => (
              <span
                key={s.label}
                className="px-3 py-1.5 rounded-full text-xs border border-theme bg-body text-secondary"
                title={s.desc}
              >
                <strong className="text-primary">{s.label}</strong>
                <span className="text-muted"> — {s.desc}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 09 ارتباط با سایر دپارتمان‌ها ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-lg font-bold text-primary mb-4">ارتباط با سایر دپارتمان‌های GIIG</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { to: '/construction', t: 'ساختمان و عمران', d: 'مشارکت در ساخت و اجرای پروژه' },
            { to: '/investment', t: 'سرمایه‌گذاری', d: 'جذب سرمایه و مشارکت اقتصادی' },
            { to: '/steel', t: 'صنعت و فولاد', d: 'تأمین آهن‌آلات پروژه‌ها' },
            { to: '/export', t: 'صادرات', d: 'شرکای خارجی و بازار بین‌الملل' },
          ].map((x) => (
            <Link
              key={x.to}
              to={x.to}
              className="p-4 rounded-xl bg-card border border-theme hover:border-amber-500/40 transition"
            >
              <p className="text-sm font-semibold text-primary mb-0.5">{x.t}</p>
              <p className="text-xs text-muted">{x.d}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ========== 10 CTA دو مسیره ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">دعوت به همکاری</h2>
          <p className="text-muted text-sm max-w-xl mx-auto">
            مالک ملک، زمین، کارخانه یا تجهیزات هستید؟ به‌دنبال خرید یا سرمایه‌گذاری ملکی؟ با کارشناسان
            GIIG در ارتباط باشید.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div id="list-property" className="p-6 md:p-8 rounded-2xl bg-card border border-theme shadow-card">
            <h3 className="text-lg font-bold text-primary mb-1">ثبت ملک یا پروژه</h3>
            <p className="text-xs text-muted mb-5">مالکان، سازندگان و نمایندگان مجاز</p>
            <ul className="space-y-2 text-sm text-secondary mb-6">
              <li>• نوع ملک / پروژه و موقعیت (مثلاً مشهد)</li>
              <li>• مشخصات، متراژ و شرایط عرضه</li>
              <li>• مستندات قابل ارائه برای بررسی اولیه</li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
            >
              ارسال برای بررسی
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div id="request-buy" className="p-6 md:p-8 rounded-2xl bg-card border border-theme shadow-card">
            <h3 className="text-lg font-bold text-primary mb-1">درخواست خرید / سرمایه‌گذاری</h3>
            <p className="text-xs text-muted mb-5">خریداران و سرمایه‌گذاران ملکی</p>
            <ul className="space-y-2 text-sm text-secondary mb-6">
              <li>• نوع ملک موردنیاز و شهر / منطقه</li>
              <li>• بودجه و افق زمانی</li>
              <li>• هدف: سکونت، سرمایه‌گذاری یا صنعتی</li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-theme hover:border-amber-500/40 text-secondary hover:text-amber-600 dark:hover:text-amber-400 font-semibold text-sm transition"
            >
              ثبت درخواست
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== 11 CTA نهایی ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-amber-600 to-amber-800 p-8 md:p-12">
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-950 mb-2">
              GIIG؛ همراه شما در شناسایی فرصت‌های ملکی، صنعتی و سرمایه‌گذاری
            </h2>
            <p className="text-slate-900/80 mb-6 max-w-2xl text-sm md:text-base">
              املاک حسن قاسمی — از املاک مشهد تا دارایی صنعتی و سرمایه‌گذاری املاک، در یک زنجیره منسجم
              با فولاد، ساختمان و سرمایه‌گذاری.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-950 text-amber-400 font-semibold rounded-xl hover:bg-slate-900 transition shadow-lg text-sm"
            >
              تماس با واحد املاک
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
