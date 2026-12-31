import { useEffect, useRef } from 'react';
import type { ReactNode } from "react";
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Factory,
  Globe,
  Building2,
  Newspaper,
  TrendingUp,
  Shield,
  Target,
  Briefcase,
  GraduationCap,
  HardHat,
} from 'lucide-react';
import { departments } from '../data/content';

const icons: Record<string, ReactNode> = {
  Factory: <Factory className="w-8 h-8" />,
  Globe: <Globe className="w-8 h-8" />,
  Building2: <Building2 className="w-8 h-8" />,
  Newspaper: <Newspaper className="w-8 h-8" />,
  GraduationCap: <GraduationCap className="w-8 h-8" />,
  MapPin: <TrendingUp className="w-8 h-8" />,
  HardHat: <HardHat className="w-8 h-8" />,
  TrendingUp: <TrendingUp className="w-8 h-8" />,
};

const domains3d = [
  {
    id: 'steel',
    title: 'فولاد و صنعت',
    subtitle: 'تأمین و زنجیره ارزش',
    icon: Factory,
    path: '/steel',
  },
  {
    id: 'construction',
    title: 'ساختمان و عمران',
    subtitle: 'ساخت و مشارکت',
    icon: HardHat,
    path: '/construction',
  },
  {
    id: 'export',
    title: 'صادرات',
    subtitle: 'بازارهای بین‌المللی',
    icon: Globe,
    path: '/export',
  },
  {
    id: 'realestate',
    title: 'املاک و ساختمان',
    subtitle: 'مشارکت و توسعه',
    icon: Building2,
    path: '/realestate',
  },
  {
    id: 'news',
    title: 'رسانه تخصصی',
    subtitle: 'اخبار و تحلیل بازار',
    icon: Newspaper,
    path: '/news',
  },
  {
    id: 'investment',
    title: 'سرمایه‌گذاری',
    subtitle: 'فرصت‌های اقتصادی',
    icon: Target,
    path: '/investment',
  },
  {
    id: 'projects',
    title: 'پروژه‌ها',
    subtitle: 'اجرا و راهبری',
    icon: Briefcase,
    path: '/projects',
  },
  {
    id: 'education',
    title: 'مرکز دانش و آموزش',
    subtitle: 'یادگیری و توسعه مهارت',
    icon: GraduationCap,
    path: '/education',
  },
];

export default function Home() {
  const n = domains3d.length;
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
      <section
        aria-labelledby="hero-title"
        className="relative w-full h-[calc(100svh-64px)] md:h-[calc(100svh-75px)] min-h-[500px] overflow-hidden bg-slate-950"
      >
        <picture className="absolute inset-0 block">
          <source media="(max-width: 639px)" srcSet="/images/hero-mobile.webp" width="900" height="1600" />
          <source media="(max-width: 1023px)" srcSet="/images/hero-tablet.webp" width="1200" height="900" />
          <img
            src="/images/hero-bg.webp"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width="1920"
            height="1080"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </picture>

        <div className="absolute z-10 right-[7%] top-1/2 -translate-y-1/2 w-[43%] flex flex-col items-center text-center bg-slate-950/55 backdrop-blur-sm rounded-3xl p-6 md:p-5 shadow-2xl shadow-slate-950/40 max-md:top-auto max-md:bottom-[10%] max-md:right-1/2 max-md:translate-x-1/2 max-md:translate-y-0 max-md:w-[85%] max-sm:bottom-[6%] max-sm:w-[88%] max-sm:p-5">
          <img src="/logo.webp" alt="لوگوی گروه صنعتی و ساختمانی حسن قاسمی" width="200" height="200" fetchPriority="high" loading="eager" decoding="async" className="w-40 h-40 md:w-32 md:h-32 max-md:w-28 max-md:h-28 max-sm:w-[130px] max-sm:h-[130px] object-contain mb-5 max-sm:mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]" />
          <p className="text-xl md:text-lg max-md:text-base max-sm:text-[16px] font-bold text-white leading-relaxed mb-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">گروه صنعتی و ساختمانی و سرمایه‌گذاری</p>
          <h1 id="hero-title" className="text-6xl lg:text-7xl md:text-5xl max-md:text-4xl max-sm:text-[44px] font-black text-white leading-tight whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">حسن قاسمی</h1>
          <div aria-hidden="true" className="w-full max-w-[360px] h-[3px] bg-gradient-to-l from-transparent via-amber-500 to-transparent mt-6 mb-6 max-sm:mt-4 max-sm:mb-4 shadow-[0_0_12px_rgba(245,158,11,0.6)]" />
          <p className="text-lg md:text-base max-md:text-sm max-sm:text-[15px] text-slate-100 font-medium leading-8 max-sm:leading-7 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">توسعه، مدیریت و سرمایه‌گذاری در صنعت و ساختمان</p>
          <Link to="/contact" className="mt-7 px-8 py-3.5 max-md:px-6 max-md:py-3 max-sm:mt-5 max-sm:px-6 max-sm:py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base max-sm:text-[15px] shadow-lg shadow-amber-500/30 transition-colors">درخواست همکاری</Link>
        </div>
      </section>

      <section aria-labelledby="intro-title" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-400 text-xs font-medium">
              <Shield className="w-3.5 h-3.5" />
              گروه صنعتی، ساختمانی و سرمایه‌گذاری
            </div>
            <h2 id="intro-title" className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary leading-snug">ساختن ارزش پایدار در صنعت، ساختمان و سرمایه‌گذاری</h2>
            <p className="text-secondary leading-relaxed text-base md:text-lg">گروه صنعتی و ساختمانی و سرمایه‌گذاری حسن قاسمی با تکیه بر بیش از دو دهه تجربه، در حوزه‌های فولاد، صادرات، املاک و مستغلات و توسعه پروژه‌های ساختمانی فعالیت می‌کند. مأموریت ما اتصال تجربه، دانش و سرمایه برای خلق فرصت‌های اقتصادی ماندگار است.</p>
            <p className="text-muted leading-relaxed text-sm md:text-base">از تأمین و فروش مقاطع فولادی و توسعه بازارهای صادراتی گرفته تا مشارکت در ساخت، مدیریت املاک و طراحی ساختارهای سازمانی — همه در یک بستر یکپارچه برای رشد کسب‌وکارها و همکاری‌های بلندمدت.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/about" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition">بیشتر درباره ما <ArrowLeft className="w-4 h-4" /></Link>
              <Link to="/projects" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-theme text-secondary hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/40 font-medium text-sm transition">مشاهده پروژه‌ها</Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative flex items-center justify-center">
            <div ref={sceneRef} className="scene-3d">
              <div className="orbit-shadow" aria-hidden="true" />
              {domains3d.map((domain, i) => {
                const Icon = domain.icon;
                return (
                  <Link key={domain.id} to={domain.path} className="orbit-slot" style={{ '--i': i, '--angle': `${angleStep}deg` } as React.CSSProperties}>
                    <div className="orbit-card group">
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:bg-amber-500/25 transition">
                        <Icon className="w-5 h-5 md:w-6 md:h-6" />
                      </div>
                      <h3 className="font-bold text-primary text-[11px] md:text-xs text-center leading-tight">{domain.title}</h3>
                    </div>
                  </Link>
                );
              })}
              <div className="orbit-core">
                <span className="orbit-glow" aria-hidden="true" />
                <img src="/logo.webp" alt="لوگوی گروه صنعتی و سرمایه‌گذاری حسن قاسمی" width="220" height="220" loading="lazy" decoding="async" className="orbit-logo w-[120px] h-[120px] md:w-[176px] md:h-[176px] lg:w-[208px] lg:h-[208px]" />
              </div>
            </div>
            <div aria-hidden="true" className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />
          </div>
        </div>
      </section>

      <section aria-labelledby="departments-title" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 id="departments-title" className="text-2xl md:text-3xl font-bold text-primary mb-3">حوزه‌های فعالیت</h2>
          <p className="text-muted max-w-2xl mx-auto">دپارتمان‌های تخصصی گروه در فولاد، ساختمان و عمران، صادرات، املاک، سرمایه‌گذاری، رسانه و آموزش</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <Link key={dept.id} to={dept.path} className="group relative p-6 rounded-2xl bg-card border border-theme hover:border-amber-500/40 transition-all duration-300 shadow-card hover:shadow-lg hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5 group-hover:bg-amber-500/20 transition">
                {icons[dept.icon] || <Factory className="w-8 h-8" />}
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">{dept.title}</h3>
              <p className="text-sm text-muted leading-relaxed line-clamp-3">{dept.description}</p>
              <div className="mt-4 flex items-center gap-1 text-amber-600 dark:text-amber-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition">مشاهده جزئیات <ArrowLeft className="w-4 h-4" /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-amber-600 to-amber-800 p-8 md:p-12">
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-950 mb-2">آماده‌اید همکاری را شروع کنید؟</h2>
              <p className="text-slate-900/80">برای خرید اعتباری، صادرات، ساخت یا سرمایه‌گذاری با ما در ارتباط باشید.</p>
            </div>
            <Link to="/contact" className="shrink-0 px-8 py-3.5 bg-slate-950 text-amber-400 font-semibold rounded-xl hover:bg-slate-900 transition shadow-lg">فرم تماس و همکاری</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
