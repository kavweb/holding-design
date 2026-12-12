import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { siteInfo, navigation } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-theme mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-12 items-start">

          {/* عکس سمت چپ — در دسکتاپ ~500px */}
          <div className="w-full lg:w-[500px] lg:shrink-0">
            <img
              src="/images/dicts.webp"
              alt="گروه صنعتی"
              className="w-full h-auto rounded-2xl object-cover shadow-lg"
              loading="lazy"
            />
          </div>

          {/* بقیه محتوا سمت راست */}
          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

            {/* Quick links */}
            <div>
              <h3 className="text-sm font-semibold text-primary mb-4">دسترسی سریع</h3>
              <ul className="space-y-2">
                {navigation.slice(0, 6).map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 transition">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Departments */}
            <div>
              <h3 className="text-sm font-semibold text-primary mb-4">دپارتمان‌ها</h3>
              <ul className="space-y-2">
                {navigation.find((n) => n.children)?.children?.map((child) => (
                  <li key={child.path}>
                    <Link to={child.path} className="text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 transition">
                      {child.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-semibold text-primary mb-4">تماس با ما</h3>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-amber-500 shrink-0" />
                  <Link to="https://nshn.ir/vb1OFtQJFXWY">مشهد، بلوار امامت، حدفاصل امامت 33 و 35</Link>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>09901171059</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>09158589019</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>051-91011059</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                  <span dir='ltr'>info@giig-invest.ir</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-theme flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {siteInfo.name}. تمامی حقوق محفوظ است.
          </p>
          <div className="flex gap-4 text-xs text-muted">
            <Link to="/contact" className="hover:text-amber-600 dark:hover:text-amber-400">حریم خصوصی</Link>
            <span>|</span>
            <Link to="/contact" className="hover:text-amber-600 dark:hover:text-amber-400">شرایط استفاده</Link>
            <span>|</span>
            <span className="opacity-70">نسخه میانی – بخش‌هایی در دست ساخت</span>
          </div>
        </div>
      </div>
    </footer>
  );
}