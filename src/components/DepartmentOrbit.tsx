import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Briefcase,
  Factory,
  Globe,
  GraduationCap,
  HardHat,
  Newspaper,
  TrendingUp,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const DEPARTMENTS = [
  { id: 'steel', title: 'فولاد و صنعت', icon: Factory, path: '/steel' },
  { id: 'construction', title: 'ساختمان و عمران', icon: HardHat, path: '/construction' },
  { id: 'realestate', title: 'املاک', icon: Building2, path: '/realestate' },
  { id: 'investment', title: 'سرمایه‌گذاری', icon: TrendingUp, path: '/investment' },
  { id: 'export', title: 'صادرات', icon: Globe, path: '/export' },
  { id: 'news', title: 'رسانه', icon: Newspaper, path: '/news' },
  { id: 'projects', title: 'پروژه‌ها', icon: Briefcase, path: '/projects' },
  { id: 'education', title: 'دانش و آموزش', icon: GraduationCap, path: '/education' },
];

type DepartmentOrbitProps = {
  currentId: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function DepartmentOrbit({ currentId, title, description, icon: CurrentIcon }: DepartmentOrbitProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const departments = DEPARTMENTS.filter((department) => department.id !== currentId);
  const count = departments.length;
  const multiArc = count > 6;
  const cardSize = multiArc ? 72 : 82;
  const desktopRadius = multiArc
    ? 220
    : count > 1
      ? Math.max(160, Math.ceil((cardSize * Math.SQRT2 + 8) / (2 * Math.sin(Math.PI / (2 * (count - 1))))))
      : 160;
  const desktopHeight = desktopRadius * 2 + cardSize + 32;
  const arcAngleStep = count > 1 ? 180 / (count - 1) : 0;

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const observer = new IntersectionObserver(
      ([entry]) => scene.classList.toggle('in-view', entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby={`${currentId}-orbit-title`}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="order-2 space-y-4 lg:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
            <CurrentIcon className="h-4 w-4" aria-hidden="true" /> دپارتمان‌های گروه صنعتی و سرمایه‌گذاری حسن قاسمی
          </p>
          <h2 id={`${currentId}-orbit-title`} className="text-2xl font-bold leading-snug text-primary md:text-3xl">
            {title}
          </h2>
          <p className="leading-7 text-secondary">{description}</p>
          <p className="text-sm leading-7 text-muted">
            دپارتمان این صفحه در مرکز مشخص است؛ کارت‌های متحرک اطراف لوگو پیوند مستقیم به دیگر بخش‌های گروه هستند.
          </p>
        </div>

        <div className="order-1 relative lg:order-2">
          <div className="inv-stage">
            <div className="inv-stage-featured">
              <div className="inv-featured-card">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 md:h-16 md:w-16">
                  <CurrentIcon className="h-7 w-7 md:h-8 md:w-8" aria-hidden="true" />
                </div>
                <p className="mb-1 text-[11px] font-medium tracking-wide text-amber-600 dark:text-amber-400">دپارتمان فعلی</p>
                <h3 className="mb-2 text-lg font-extrabold leading-snug text-primary md:text-xl">{title}</h3>
                <p className="mb-4 text-xs leading-6 text-muted md:text-sm">{description}</p>
                <span className="inline-flex w-fit items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                  صفحهٔ فعال
                </span>
              </div>
            </div>

            <div className="inv-stage-orbit relative flex items-center justify-center">
              <div
                ref={sceneRef}
                className={`scene-3d investment-orbit-scene ${multiArc ? 'investment-orbit-many' : ''}`}
                style={{
                  '--desktop-radius': `${desktopRadius}px`,
                  '--desktop-height': `${desktopHeight}px`,
                } as React.CSSProperties}
              >
                <div className="orbit-shadow" aria-hidden="true" />
                {departments.map(({ id, title: departmentTitle, icon: Icon, path }, index) => (
                  <Link
                    key={id}
                    to={path}
                    aria-label={`رفتن به دپارتمان ${departmentTitle}`}
                    className={`orbit-slot ${multiArc ? (index % 2 === 0 ? 'investment-lane-outer' : 'investment-lane-inner') : ''}`}
                    style={{
                      '--i': index,
                      '--angle': `${-90 - index * arcAngleStep}deg`,
                      '--mobile-angle': `${index * arcAngleStep}deg`,
                    } as React.CSSProperties}
                  >
                    <div className="orbit-card group">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 transition group-hover:bg-amber-500/25 dark:text-amber-400 md:h-10 md:w-10">
                        <Icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-center text-[11px] font-bold leading-tight text-primary md:text-xs">{departmentTitle}</h3>
                    </div>
                  </Link>
                ))}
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
