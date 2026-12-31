import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpenCheck,
  Building2,
  ChartNoAxesCombined,
  Factory,
  Globe2,
  GraduationCap,
  Lightbulb,
  Target,
} from 'lucide-react';
import { departments } from '../data/content';

const learningAreas = [
  {
    title: 'فولاد و زنجیره تأمین',
    description: 'آشنایی با محصولات فولادی، بازار، تأمین و مفاهیم زنجیره ارزش صنعت.',
    icon: Factory,
  },
  {
    title: 'ساختمان و املاک',
    description: 'مبانی پروژه‌های ساختمانی، شناخت بازار ملک و مسیرهای توسعه دارایی.',
    icon: Building2,
  },
  {
    title: 'سرمایه‌گذاری و امکان‌سنجی',
    description: 'آشنایی با ارزیابی فرصت، برآورد هزینه، تحلیل ریسک و تصمیم‌گیری اقتصادی.',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'صادرات و تجارت',
    description: 'مفاهیم پایه توسعه بازار، تجارت بین‌الملل و آمادگی برای همکاری‌های صادراتی.',
    icon: Globe2,
  },
  {
    title: 'توسعه کسب‌وکار',
    description: 'موضوعات کاربردی مدیریت، برنامه‌ریزی رشد و توسعه مهارت‌های حرفه‌ای.',
    icon: Target,
  },
];

const learningFormats = [
  'مقاله‌ها و راهنماهای کاربردی',
  'کارگاه‌ها و نشست‌های تخصصی',
  'دوره‌های مهارت‌افزایی',
  'گفت‌وگو با فعالان صنعت و کسب‌وکار',
];

export default function Education() {
  const department = departments.find((item) => item.id === 'education');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <section className="relative mb-14 overflow-hidden rounded-3xl border border-amber-500/20 bg-card p-6 shadow-card sm:p-10 md:p-14">
        <div className="pointer-events-none absolute -left-12 -top-14 h-52 w-52 rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
            <GraduationCap className="h-4 w-4" /> دپارتمان‌های گروه حسن قاسمی
          </div>
          <h1 className="text-4xl font-black leading-tight text-primary sm:text-5xl md:text-6xl">
            مرکز دانش و آموزش
          </h1>
          <p className="mt-3 text-lg font-bold text-amber-700 dark:text-amber-300 sm:text-xl">
            یادگیری کاربردی؛ زمینه‌ساز رشد حرفه‌ای و توسعه کسب‌وکار
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted sm:text-lg">
            {department?.description} این مرکز با هدف گردآوری و به‌اشتراک‌گذاری دانش مرتبط با فعالیت‌های گروه و نیازهای یادگیری فعالان اقتصادی شکل می‌گیرد.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#learning-areas" className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-bold text-slate-950 transition hover:bg-amber-400">
              مشاهده محورهای آموزشی <ArrowLeft className="h-4 w-4" />
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl border border-theme px-5 py-3 font-semibold text-secondary transition hover:border-amber-500/40 hover:text-amber-700 dark:hover:text-amber-300">
              پیشنهاد همکاری آموزشی
            </Link>
          </div>
        </div>
      </section>

      <section id="learning-areas" className="py-4 md:py-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-extrabold tracking-[.16em] text-amber-700 dark:text-amber-300">KNOWLEDGE & LEARNING</p>
          <h2 className="mt-3 text-3xl font-black text-primary sm:text-4xl">حوزه‌های یادگیری</h2>
          <p className="mt-3 leading-8 text-muted">محورهای پیشنهادی، دانش و تجربهٔ بخش‌های مختلف گروه را در دسترس علاقه‌مندان و فعالان اقتصادی قرار می‌دهند.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningAreas.map(({ title, description, icon: Icon }, index) => (
            <article key={title} className="rounded-2xl border border-theme bg-card p-5 shadow-card transition hover:-translate-y-1 hover:border-amber-500/35 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300"><Icon className="h-6 w-6" /></span>
                <span className="text-sm font-black text-amber-600/70 dark:text-amber-300/70">0{index + 1}</span>
              </div>
              <h3 className="text-lg font-extrabold text-primary">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="my-14 grid gap-8 rounded-3xl border border-theme bg-surface p-6 sm:p-8 md:grid-cols-[.8fr_1.2fr] md:items-center md:p-10">
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300"><BookOpenCheck className="h-6 w-6" /></span>
          <h2 className="mt-5 text-2xl font-black text-primary sm:text-3xl">شیوه‌های انتقال دانش</h2>
          <p className="mt-3 leading-8 text-muted">محتوا و برنامه‌ها با توجه به نیاز مخاطبان و ظرفیت تخصصی همکاران تدوین و معرفی خواهند شد.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {learningFormats.map((format) => <div key={format} className="flex items-center gap-3 rounded-xl border border-theme bg-card p-4 text-sm font-semibold text-secondary"><Lightbulb className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-300" />{format}</div>)}
        </div>
      </section>

      <section className="rounded-2xl border border-sky-500/20 bg-sky-500/[.05] p-5 sm:p-6">
        <p className="text-sm leading-7 text-secondary">
          <strong className="text-primary">وضعیت برنامه‌ها:</strong> این صفحه محورهای مرکز دانش و آموزش را معرفی می‌کند؛ زمان‌بندی و ثبت‌نام دوره‌ها پس از نهایی‌شدن برنامه‌ها اعلام خواهد شد.
        </p>
      </section>
    </div>
  );
}
