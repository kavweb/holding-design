import type { ReactNode } from "react";
import { Link } from 'react-router-dom';
import { ArrowLeft, Factory, Globe, Building2, Newspaper, TrendingUp } from 'lucide-react';
import { departments } from '../data/content';

const icons: Record<string, ReactNode> = {
  Factory: <Factory className="w-8 h-8" />,
  Globe: <Globe className="w-8 h-8" />,
  Building2: <Building2 className="w-8 h-8" />,
  Newspaper: <Newspaper className="w-8 h-8" />,
  MapPin: <TrendingUp className="w-8 h-8" />,
};

// داده‌های همکاران – بعداً می‌توانید به صفحه جداگانه منتقل کنید
const partners = [
  {
    id: 1,
    name: "همکار ۱",
    logo: "/partners/partner-1.webp",
    description: "تأمین‌کننده و شریک تجاری",
  },
  {
    id: 2,
    name: "همکار ۲",
    logo: "/partners/partner-2.webp",
    description: "شریک صادراتی",
  },
  {
    id: 3,
    name: "همکار ۳",
    logo: "/partners/partner-3.webp",
    description: "همکار ساختمانی",
  },
  {
    id: 4,
    name: "همکار ۴",
    logo: "/partners/partner-4.webp",
    description: "شریک صنعتی",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero – SEO optimized */}
      <section
        aria-labelledby="hero-title"
        className="relative w-full h-[calc(100svh-64px)] md:h-[calc(100svh-75px)] min-h-[500px] overflow-hidden bg-slate-950"
      >
        {/* Responsive Background */}
        <picture className="absolute inset-0 block">
          <source
            media="(max-width: 639px)"
            srcSet="/images/hero-mobile.webp"
            width="900"
            height="1600"
          />
          <source
            media="(max-width: 1023px)"
            srcSet="/images/hero-tablet.webp"
            width="1200"
            height="900"
          />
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

        {/* Hero Content Box */}
        <div className="
          absolute z-10
          right-[7%] top-1/2 -translate-y-1/2
          w-[43%]
          flex flex-col items-center text-center

          bg-slate-950/55 backdrop-blur-sm
          rounded-3xl p-6 md:p-5
          shadow-2xl shadow-slate-950/40

          max-md:top-auto
          max-md:bottom-[10%]
          max-md:right-1/2
          max-md:translate-x-1/2
          max-md:translate-y-0
          max-md:w-[85%]

          max-sm:bottom-[6%]
          max-sm:w-[88%]
          max-sm:p-5
        ">
          {/* Logo */}
          <img
            src="/logo.webp"
            alt="لوگوی گروه صنعتی و ساختمانی حسن قاسمی"
            width="200"
            height="200"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="
              w-40 h-40
              md:w-32 md:h-32
              max-md:w-28 max-md:h-28
              max-sm:w-[130px] max-sm:h-[130px]
              object-contain
              mb-5 max-sm:mb-4
              drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]
            "
          />

          {/* Group Title */}
          <p className="
            text-xl md:text-lg max-md:text-base max-sm:text-[16px]
            font-bold text-white leading-relaxed mb-2
            drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]
          ">
            گروه صنعتی و ساختمانی و سرمایه‌گذاری
          </p>

          {/* Main H1 – SEO critical */}
          <h1
            id="hero-title"
            className="
              text-6xl lg:text-7xl md:text-5xl
              max-md:text-4xl max-sm:text-[44px]
              font-black text-white
              leading-tight whitespace-nowrap
              drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]
            "
          >
            حسن قاسمی
          </h1>

          {/* Decorative Line */}
          <div
            aria-hidden="true"
            className="
              w-full max-w-[360px] h-[3px]
              bg-gradient-to-l from-transparent via-amber-500 to-transparent
              mt-6 mb-6 max-sm:mt-4 max-sm:mb-4
              shadow-[0_0_12px_rgba(245,158,11,0.6)]
            "
          />

          {/* Description */}
          <p className="
            text-lg md:text-base max-md:text-sm max-sm:text-[15px]
            text-slate-100 font-medium leading-8 max-sm:leading-7
            drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]
          ">
            توسعه، مدیریت و سرمایه‌گذاری در صنعت و ساختمان
          </p>

          {/* CTA */}
          <Link
            to="/contact"
            className="
              mt-7 px-8 py-3.5
              max-md:px-6 max-md:py-3
              max-sm:mt-5 max-sm:px-6 max-sm:py-3
              rounded-xl bg-amber-500 hover:bg-amber-400
              text-slate-950 font-bold text-base max-sm:text-[15px]
              shadow-lg shadow-amber-500/30 transition-colors
            "
          >
            درخواست همکاری
          </Link>
        </div>
      </section>

      {/* ========== بخش همکاران (زیر باکس درخواست همکاری) ========== */}
      <section
        aria-labelledby="partners-title"
        className="relative -mt-6 md:-mt-10 z-20 max-w-5xl mx-auto px-4 sm:px-6"
      >
        <div className="
          bg-card border border-theme rounded-2xl shadow-card
          px-5 py-6 md:px-8 md:py-7
          transition-colors duration-300
        ">
          {/* عنوان و توضیح */}
          <div className="text-center mb-6">
            <h2
              id="partners-title"
              className="text-xl md:text-2xl font-bold text-primary mb-2"
            >
              همکاران ما
            </h2>
            <p className="text-sm md:text-base text-muted max-w-xl mx-auto leading-relaxed">
              شبکه‌ای از شرکای تجاری، تأمین‌کنندگان و همکاران تخصصی در حوزه‌های فولاد، ساختمان و سرمایه‌گذاری
            </p>
          </div>

          {/* لوگوهای همکاران – اندازه متوسط */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="
                  group flex flex-col items-center
                  p-4 rounded-xl
                  bg-body border border-theme
                  hover:border-amber-500/40 hover:shadow-md
                  transition-all duration-300
                "
              >
                <div className="
                  w-16 h-16 md:w-20 md:h-20
                  rounded-xl overflow-hidden
                  bg-white dark:bg-slate-800
                  flex items-center justify-center
                  mb-3
                  border border-theme
                ">
                  <img
                    src={partner.logo}
                    alt={`لوگوی ${partner.name}`}
                    width="80"
                    height="80"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.innerHTML = `
                        <span class="text-xs text-muted font-medium text-center px-1">${partner.name}</span>
                      `;
                    }}
                  />
                </div>
                <span className="text-xs md:text-sm font-medium text-primary text-center line-clamp-1">
                  {partner.name}
                </span>
                <span className="text-[11px] text-muted text-center mt-0.5 line-clamp-1">
                  {partner.description}
                </span>
              </div>
            ))}
          </div>

          {/* لینک برای صفحه کامل بعدی */}
          <div className="mt-6 text-center">
            <Link
              to="/partners"
              className="
                inline-flex items-center gap-1.5
                text-sm font-medium
                text-amber-600 dark:text-amber-400
                hover:text-amber-500 transition
              "
            >
              مشاهده همه همکاران
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Departments grid */}
      <section
        aria-labelledby="departments-title"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
      >
        <div className="text-center mb-12">
          <h2 id="departments-title" className="text-2xl md:text-3xl font-bold text-primary mb-3">
            حوزه‌های فعالیت
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            چهار ستون اصلی گروه: فولاد، صادرات، املاک و اخبار و رویدادهای تخصصی
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.slice(0, 6).map((dept) => (
            <Link
              key={dept.id}
              to={dept.path}
              className="group relative p-6 rounded-2xl bg-card border border-theme hover:border-amber-500/40 transition-all shadow-card hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5 group-hover:bg-amber-500/20 transition">
                {icons[dept.icon] || <Factory className="w-8 h-8" />}
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                {dept.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed line-clamp-3">
                {dept.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-amber-600 dark:text-amber-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                مشاهده جزئیات
                <ArrowLeft className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-amber-600 to-amber-800 p-8 md:p-12">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-950 mb-2">
                آماده‌اید همکاری را شروع کنید؟
              </h2>
              <p className="text-slate-900/80">
                برای خرید اعتباری، صادرات یا سرمایه‌گذاری با ما در ارتباط باشید.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 px-8 py-3.5 bg-slate-950 text-amber-400 font-semibold rounded-xl hover:bg-slate-900 transition shadow-lg"
            >
              فرم تماس و همکاری
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
