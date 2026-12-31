import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HardHat,
  ArrowLeft,
  Handshake,
  Hammer,
  Building2,
  CheckCircle2,
  ClipboardList,
  Shield,
  Factory,
} from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import DepartmentOrbit from '../components/DepartmentOrbit';
import {
  constructionDept,
  constructionServices,
  constructionGroups,
  constructionCtas,
  constructionProcess,
  constructionStandards,
  portfolioCategories,
  constructionSeo,
} from '../data/construction';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}

export default function Construction() {
  usePageSeo({
    title: constructionSeo.title,
    description: constructionSeo.description,
    keywords: constructionSeo.keywords,
    canonicalPath: constructionSeo.canonicalPath,
    image: 'https://www.giig-invest.ir' + constructionDept.coverImage,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'ساختمان، عمران و توسعه پروژه‌ها — حسن قاسمی',
        alternateName: 'GIIG Construction & Civil Engineering',
        description: constructionSeo.description,
        provider: {
          '@type': 'Organization',
          name: 'گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
          url: 'https://www.giig-invest.ir/',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'مشهد',
            addressRegion: 'خراسان رضوی',
            addressCountry: 'IR',
          },
        },
        areaServed: { '@type': 'City', name: 'مشهد' },
        serviceType: [
          'مشارکت در ساخت',
          'پیمانکاری ساختمان',
          'بازسازی و نوسازی',
          'ساخت ویلا',
          'مدیریت پیمان',
        ],
        url: 'https://www.giig-invest.ir/construction',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://www.giig-invest.ir/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'ساختمان و عمران',
            item: 'https://www.giig-invest.ir/construction',
          },
        ],
      },
    ],
  });

  return (
    <div className="overflow-x-hidden">
      <section className="relative isolate min-h-[52vh] overflow-hidden md:min-h-[58vh] flex items-end">
        <img
          src={constructionDept.coverImage}
          alt="تصویر مفهومی ساختمان و عمران؛ این تصویر نمونه‌کار اجراشده نیست"
          width={1915}
          height={821}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/40" />
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-28 md:pb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-medium mb-4">
            <HardHat className="w-3.5 h-3.5" />
            دپارتمان شماره ۲ · گروه صنعتی و سرمایه‌گذاری حسن قاسمی
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-3xl">
            {constructionSeo.h1}
          </h1>
          <p className="mt-2 text-amber-400/90 text-sm md:text-base tracking-wide">
            {constructionDept.titleEn}
          </p>
          <p className="mt-4 text-slate-200/90 max-w-2xl text-sm md:text-base leading-relaxed">
            {constructionSeo.lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {constructionCtas.map((c) => (
              <Link
                key={c.path}
                to={c.path}
                className={
                  c.tone === 'primary'
                    ? 'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition'
                    : 'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/25 text-white text-sm hover:border-amber-400/60 hover:text-amber-300 transition'
                }
              >
                {c.title}
                <ArrowLeft className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DepartmentOrbit
        currentId="construction"
        title="ساختمان و عمران در پیوند با فولاد، املاک و سرمایه‌گذاری"
        description="دپارتمان ساختمان و عمران در کنار فولاد و ملزومات فلزی، املاک و سرمایه‌گذاری گروه فعالیت می‌کند. مسیر هر همکاری و خدمات تخصصی بر اساس شرایط پروژه و با همکاری عوامل واجد صلاحیت بررسی می‌شود."
        icon={HardHat}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <Reveal>
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                از ایده تا اجرا؛ ساخت آینده با نگاهی حرفه‌ای
              </h2>
              <p className="text-muted leading-relaxed text-sm md:text-base">{constructionDept.intro}</p>
              <p className="text-muted leading-relaxed text-sm md:text-base mt-4">{constructionDept.approach}</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { icon: Handshake, t: 'مشارکت در ساخت مشهد' },
                { icon: Building2, t: 'پیمانکاری ساختمان' },
                { icon: Hammer, t: 'بازسازی و نوسازی' },
              ].map(({ icon: Icon, t }) => (
                <div key={t} className="rounded-2xl border border-theme bg-card p-5 text-center hover:border-amber-500/40 transition group">
                  <div className="w-11 h-11 mx-auto rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-medium text-primary">{t}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {constructionGroups.map((group) => {
        const items = constructionServices.filter((s) => s.group === group.id);
        return (
          <section key={group.id} className="border-t border-theme">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
              <Reveal>
                <div className="mb-8">
                  <p className="text-amber-600 dark:text-amber-400 text-xs font-medium tracking-wide mb-1">{group.titleEn}</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-primary">{group.title}</h2>
                </div>
              </Reveal>
              <div className="grid md:grid-cols-2 gap-5">
                {items.map((svc, idx) => (
                  <Reveal key={svc.id} delay={idx * 70}>
                    <article className="h-full rounded-2xl border border-theme bg-card overflow-hidden hover:border-amber-500/35 transition group">
                      {svc.image && (
                        <div className="relative h-40 overflow-hidden">
                          <img src={svc.image} alt={`${svc.title} — حسن قاسمی مشهد`} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" loading="lazy" />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                        </div>
                      )}
                      <div className="p-5 md:p-6">
                        <h3 className="text-lg font-bold text-primary mb-1">{svc.title}</h3>
                        <p className="text-[11px] text-amber-600 dark:text-amber-400 mb-3">{svc.titleEn}</p>
                        <p className="text-sm text-muted leading-relaxed mb-4">{svc.summary}</p>
                        <ul className="space-y-1.5 mb-5">
                          {svc.items.slice(0, 6).map((it) => (
                            <li key={it} className="flex items-start gap-2 text-xs text-secondary">
                              <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                              {it}
                            </li>
                          ))}
                        </ul>
                        <Link to={svc.ctaPath} className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 dark:text-amber-400 hover:text-amber-500 transition">
                          {svc.cta}
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-muted/40 border-y border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <Reveal>
            <div className="flex items-center gap-2 mb-2 text-amber-600 dark:text-amber-400 text-sm font-medium">
              <ClipboardList className="w-4 h-4" />
              مسیر مشارکت در ساخت مشهد
            </div>
            <h2 className="text-2xl font-bold text-primary mb-8">از بررسی ملک تا تحویل واحد</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {constructionProcess.map((step, i) => (
              <Reveal key={step} delay={i * 60}>
                <div className="relative rounded-2xl border border-theme bg-card p-4 h-full">
                  <span className="text-3xl font-bold text-amber-500/25 absolute top-2 left-3">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-sm text-primary font-medium relative pt-6">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">سوابق و پروژه‌های ساختمانی حسن قاسمی</h2>
          <p className="text-muted text-sm mb-8 max-w-2xl">
            فقط پروژه‌هایی که واقعاً اجرا شده یا نقش مستند در آن‌ها داشته‌اید به‌عنوان نمونه‌کار نمایش داده می‌شوند.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {portfolioCategories.map((c, i) => (
            <Reveal key={c.id} delay={i * 50}>
              <div className="rounded-xl border border-dashed border-theme bg-card/50 p-5 text-center min-h-[100px] flex items-center justify-center">
                <span className="text-sm text-secondary font-medium">{c.title}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150}>
          <div className="mt-6">
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-amber-700 dark:text-amber-400 font-medium">
              مشاهده صفحه پروژه‌ها
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <Reveal>
            <div className="flex items-center gap-2 mb-3 text-amber-600 dark:text-amber-400 text-sm font-medium">
              <Shield className="w-4 h-4" />
              کیفیت، ایمنی و استانداردهای ساخت
            </div>
            <p className="text-sm text-muted max-w-2xl mb-6 leading-relaxed">
              خدمات نظارت رسمی مهندسی تابع صلاحیت و مجوز قانونی است و صرفاً توسط افراد دارای صلاحیت معرفی می‌شود.
            </p>
          </Reveal>
          <div className="flex flex-wrap gap-2">
            {constructionStandards.map((s) => (
              <span key={s} className="px-3 py-1.5 rounded-full text-xs border border-theme bg-card text-secondary">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-3">دعوت به همکاری با حسن قاسمی در مشهد</h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">{constructionDept.invite}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact?topic=construction" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition">
                درخواست مشاوره و برآورد
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link to="/steel" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/20 text-sm hover:border-amber-400/50 transition">
                <Factory className="w-4 h-4 text-amber-400" />
                تأمین آهن‌آلات از دپارتمان فولاد
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-amber-400 text-sm font-medium mb-2">سه مسیر اصلی مشتری</p>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex gap-2"><span className="text-amber-500">۱.</span> مالک زمین / کلنگی → مشارکت در ساخت</li>
              <li className="flex gap-2"><span className="text-amber-500">۲.</span> سرمایه‌گذار → ساخت و توسعه پروژه</li>
              <li className="flex gap-2"><span className="text-amber-500">۳.</span> مالک واحد → بازسازی و دکوراسیون</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}