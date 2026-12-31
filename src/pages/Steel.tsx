import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Factory,
  ArrowLeft,
  Search,
  TrendingUp,
  Truck,
  Shield,
  Handshake,
  FileText,
  Phone,
} from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import DepartmentOrbit from '../components/DepartmentOrbit';
import {
  steelDept,
  steelScopes,
  steelSections,
  steelTrustItems,
  steelSeo,
  steelFaqs,
  seedSteelBoard,
} from '../data/steel';
import type { SteelPriceBoardRow } from '../types/steel';
import { fetchSteelPriceBoard } from '../lib/steelApi';

function formatToman(n: number | null | undefined): string {
  if (n == null || Number.isNaN(n)) return '—';
  return new Intl.NumberFormat('fa-IR').format(n);
}

function formatDateFa(iso: string | null): string {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function PriceTable({
  title,
  rows,
  mode,
}: {
  title: string;
  rows: SteelPriceBoardRow[];
  mode: 'branch' | 'kg';
}) {
  if (rows.length === 0) return null;
  return (
    <div className="rounded-2xl border border-theme bg-card overflow-hidden shadow-sm">
      <div className="px-4 py-3 border-b border-theme flex flex-wrap items-center justify-between gap-2 bg-muted/30">
        <h3 className="font-bold text-primary text-sm md:text-base">{title}</h3>
        <span className="text-[11px] text-muted">
          {mode === 'branch' ? 'قیمت به ازای هر شاخه' : 'قیمت به ازای هر کیلوگرم'}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-right min-w-[640px]">
          <thead>
            <tr className="bg-muted/40 text-secondary text-xs">
              <th className="px-3 py-2.5 font-medium">محصول</th>
              <th className="px-3 py-2.5 font-medium">گرید</th>
              <th className="px-3 py-2.5 font-medium">سایز</th>
              {mode === 'branch' && <th className="px-3 py-2.5 font-medium">وزن شاخه</th>}
              <th className="px-3 py-2.5 font-medium">کارخانه</th>
              {mode === 'branch' ? (
                <>
                  <th className="px-3 py-2.5 font-medium">قیمت شاخه</th>
                  <th className="px-3 py-2.5 font-medium">قیمت کیلو</th>
                </>
              ) : (
                <th className="px-3 py-2.5 font-medium">قیمت هر کیلو</th>
              )}
              <th className="px-3 py-2.5 font-medium">استعلام</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.productId}-${r.priceType}`} className="border-t border-theme hover:bg-muted/20 transition">
                <td className="px-3 py-2.5 text-primary font-medium">{r.productName}</td>
                <td className="px-3 py-2.5 text-secondary">{r.grade || '—'}</td>
                <td className="px-3 py-2.5 text-secondary tabular-nums">{r.sizeLabel}</td>
                {mode === 'branch' && (
                  <td className="px-3 py-2.5 text-secondary tabular-nums">
                    {r.weightPerBranchKg != null ? `${formatToman(r.weightPerBranchKg)} کیلو` : '—'}
                  </td>
                )}
                <td className="px-3 py-2.5 text-secondary">{r.millName || '—'}</td>
                {mode === 'branch' ? (
                  <>
                    <td className="px-3 py-2.5 font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                      {r.isStale ? 'استعلام' : `${formatToman(r.pricePerBranch)} تومان`}
                    </td>
                    <td className="px-3 py-2.5 text-secondary tabular-nums">
                      {r.pricePerKg != null ? formatToman(r.pricePerKg) : '—'}
                    </td>
                  </>
                ) : (
                  <td className="px-3 py-2.5 font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                    {r.isStale ? 'استعلام' : `${formatToman(r.pricePerKg)} تومان`}
                  </td>
                )}
                <td className="px-3 py-2.5">
                  <Link
                    to={`/contact?topic=steel-inquiry&product=${encodeURIComponent(r.productName + ' ' + r.sizeLabel)}`}
                    className="text-xs text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    درخواست
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Steel() {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<'all' | 'ibeam' | 'rebar'>('all');
  const [rows, setRows] = useState<SteelPriceBoardRow[]>(seedSteelBoard.items);
  const [updatedAt, setUpdatedAt] = useState<string | null>(seedSteelBoard.updatedAt);
  const [loading, setLoading] = useState(true);

  usePageSeo({
    title: steelSeo.title,
    description: steelSeo.description,
    keywords: steelSeo.keywords,
    canonicalPath: steelSeo.canonicalPath,
    image: `https://www.giig-invest.ir${steelDept.coverImage}`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: steelSeo.h1,
        description: steelSeo.description,
        url: 'https://www.giig-invest.ir/steel',
        inLanguage: 'fa-IR',
        isPartOf: {
          '@type': 'WebSite',
          name: 'گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
          url: 'https://www.giig-invest.ir/',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'تأمین و فروش آهن‌آلات و محصولات فولادی',
        alternateName: 'GIIG Steel & Metal Products',
        description: steelSeo.description,
        provider: {
          '@type': 'Organization',
          name: 'گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
          alternateName: ['GIIG', 'هلدینگ حسن قاسمی'],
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
          'قیمت روز آهن',
          'فروش میلگرد',
          'فروش تیرآهن',
          'تأمین فولاد پروژه‌ای',
          'پیش‌فاکتور آهن‌آلات',
        ],
        url: 'https://www.giig-invest.ir/steel',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://www.giig-invest.ir/' },
          { '@type': 'ListItem', position: 2, name: 'فولاد و آهن‌آلات', item: 'https://www.giig-invest.ir/steel' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: steelFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetchSteelPriceBoard({ type: 'market' });
      if (!cancelled) {
        setRows(res.items);
        setUpdatedAt(res.updatedAt);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const marketRows = useMemo(
    () => rows.filter((r) => r.priceType === 'market' || !r.priceType),
    [rows]
  );

  const filtered = useMemo(() => {
    let list = marketRows;
    if (tab === 'ibeam') list = list.filter((r) => r.categorySlug === 'ibeam');
    if (tab === 'rebar') list = list.filter((r) => r.categorySlug === 'rebar');
    if (q.trim()) {
      const s = q.trim();
      list = list.filter(
        (r) =>
          r.productName.includes(s) ||
          r.sizeLabel.includes(s) ||
          (r.grade && r.grade.includes(s)) ||
          (r.millName && r.millName.includes(s))
      );
    }
    return list;
  }, [marketRows, tab, q]);

  const ibeam = filtered.filter((r) => r.categorySlug === 'ibeam');
  const rebar = filtered.filter((r) => r.categorySlug === 'rebar');

  return (
    <div className="overflow-x-hidden">
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden border-b border-theme text-white md:min-h-[600px]">
        <img
          src={steelDept.coverImage}
          alt="تصویر معرفی دپارتمان فولاد و محصولات فلزی گروه صنعتی و سرمایه‌گذاری حسن قاسمی"
          width={1976}
          height={796}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-slate-950/45 md:bg-gradient-to-l md:from-slate-950/85 md:via-slate-950/60 md:to-slate-950/15" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 pb-14 pt-28 sm:px-6 md:pb-20 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-medium mb-4">
            <Factory className="w-3.5 h-3.5" />
            دپارتمان شماره ۱ · گروه صنعتی و سرمایه‌گذاری حسن قاسمی
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight max-w-3xl">{steelSeo.h1}</h1>
          <p className="mt-2 text-amber-400/90 text-sm md:text-base tracking-wide">{steelDept.titleEn}</p>
          <p className="mt-4 text-slate-200/90 max-w-2xl text-sm md:text-base leading-relaxed">
            {steelSeo.lead ?? steelDept.slogan}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#prices"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition"
            >
              مشاهده قیمت روز
              <TrendingUp className="w-4 h-4" />
            </a>
            <Link
              to="/contact?topic=steel-preinvoice"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/25 text-white text-sm hover:border-amber-400/60 transition"
            >
              درخواست پیش‌فاکتور
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <DepartmentOrbit
        currentId="steel"
        title="هم‌افزایی فولاد با ساختمان، املاک و سرمایه‌گذاری"
        description="دپارتمان فولاد در کنار بخش‌های ساختمان، املاک، سرمایه‌گذاری و دیگر حوزه‌های گروه فعالیت می‌کند تا نیازهای تأمین و فرصت‌های مرتبط با پروژه‌ها هماهنگ بررسی شوند."
        icon={Factory}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">تأمین تخصصی محصولات فولادی در مشهد</h2>
            <p className="text-muted text-sm md:text-base leading-relaxed">{steelDept.intro}</p>
            <p className="text-muted text-sm md:text-base leading-relaxed mt-4">{steelDept.approach}</p>
            <p className="mt-4 text-amber-700 dark:text-amber-400 font-medium text-sm">{steelDept.tagline}</p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-2">
            {steelScopes.map((s) => (
              <li key={s} className="flex gap-2 text-sm text-secondary p-3 rounded-xl border border-theme bg-card">
                <span className="text-amber-500 shrink-0">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="prices" className="border-y border-theme bg-muted/20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <p className="text-amber-600 dark:text-amber-400 text-xs font-medium mb-1">Daily Steel Prices · مشهد</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary">قیمت روز میلگرد و تیرآهن در مشهد</h2>
              <p className="text-muted text-sm mt-1">
                آخرین به‌روزرسانی: {formatDateFa(updatedAt)} · منبع: اعلام GIIG · قابل استعلام
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {([['all', 'همه'], ['ibeam', 'تیرآهن'], ['rebar', 'میلگرد']] as const).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTab(k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    tab === k
                      ? 'bg-amber-500 text-slate-950 border-amber-500'
                      : 'border-theme text-secondary hover:border-amber-500/40'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mb-6 max-w-md">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جست‌وجوی سایز، محصول یا کارخانه..."
              className="w-full pr-10 pl-3 py-2.5 rounded-xl border border-theme bg-card text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>

          {loading && <p className="text-sm text-muted mb-4">در حال بارگذاری قیمت‌ها…</p>}

          <div className="space-y-6">
            {(tab === 'all' || tab === 'ibeam') && <PriceTable title="تیرآهن" rows={ibeam} mode="branch" />}
            {(tab === 'all' || tab === 'rebar') && <PriceTable title="میلگرد" rows={rebar} mode="kg" />}
            {filtered.length === 0 && <p className="text-center text-muted py-10 text-sm">موردی یافت نشد.</p>}
          </div>

          <p className="mt-6 text-xs text-muted leading-relaxed max-w-3xl">
            قیمت‌های نمایش‌داده‌شده قیمت اعلامی بازار/مجموعه است و نهایی بودن خرید منوط به تأیید موجودی، شرایط پرداخت و محل
            تحویل توسط کارشناس فروش GIIG است. قیمت بورس کالا در صورت ثبت، جداگانه نمایش داده می‌شود.
          </p>
        </div>
      </section>

      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 scroll-mt-24">
        <h2 className="text-2xl font-bold text-primary mb-6">خدمات و زیرمجموعه‌های دپارتمان فولاد</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steelSections.map((s) => (
            <Link
              key={s.id}
              to={s.path}
              className="group p-5 rounded-2xl border border-theme bg-card hover:border-amber-500/40 transition"
            >
              <p className="text-[11px] text-amber-600 dark:text-amber-400 mb-1">{s.titleEn}</p>
              <h3 className="font-semibold text-primary text-sm mb-2 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition">
                {s.title}
              </h3>
              <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="qc" className="border-t border-theme bg-muted/20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex items-center gap-2 mb-2 text-amber-600 dark:text-amber-400 text-sm font-medium">
            <Shield className="w-4 h-4" />
            اعتمادسازی و شفافیت
          </div>
          <h2 className="text-2xl font-bold text-primary mb-6">چرا خرید آهن از GIIG</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {steelTrustItems.map((item) => (
              <div key={item.title} className="p-4 rounded-xl border border-theme bg-card">
                <h3 className="text-sm font-semibold text-primary mb-1">{item.title}</h3>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 scroll-mt-24">
        <h2 className="text-2xl font-bold text-primary mb-2">سؤالات پرتکرار درباره قیمت و خرید آهن</h2>
        <p className="text-sm text-muted mb-8 max-w-2xl">
          پاسخ به پرسش‌های رایج سازندگان و پیمانکاران درباره قیمت روز میلگرد، تیرآهن و تأمین در مشهد.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {steelFaqs.map((f) => (
            <article
              key={f.q}
              className="rounded-2xl border border-theme bg-card p-5 hover:border-amber-500/30 transition"
            >
              <h3 className="text-sm font-semibold text-primary mb-2 leading-relaxed">{f.q}</h3>
              <p className="text-xs text-muted leading-relaxed">{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-3">درخواست تأمین و پیش‌فاکتور آهن‌آلات</h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              لیست آهن‌آلات پروژه را ارسال کنید تا پیشنهاد رسمی و شرایط تحویل در مشهد اعلام شود.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact?topic=steel-preinvoice"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition"
              >
                <FileText className="w-4 h-4" />
                پیش‌فاکتور
              </Link>
              <Link
                to="/contact?topic=steel-project"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/20 text-sm hover:border-amber-400/50 transition"
              >
                <Handshake className="w-4 h-4 text-amber-400" />
                تأمین پروژه‌ای
              </Link>
              <a
                href="tel:+989901171059"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/20 text-sm hover:border-amber-400/50 transition"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                تماس فروش
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-3 text-sm text-slate-200">
            <div className="flex gap-2 items-start">
              <Truck className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              هماهنگی حمل و تحویل در مقصد
            </div>
            <div className="flex gap-2 items-start">
              <TrendingUp className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              به‌روزرسانی قیمت با ثبت تاریخ و ساعت
            </div>
            <div className="flex gap-2 items-start">
              <Shield className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              تفکیک قیمت بازار، بورس و فروش GIIG
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
