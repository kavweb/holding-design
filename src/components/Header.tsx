import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, Sun, Moon } from 'lucide-react';
import { navigation, siteInfo } from '../data/content';
import { useTheme } from '../hooks/useTheme';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deptOpen, setDeptOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-header backdrop-blur border-b border-theme shadow-header transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.webp"
              alt="لوگوی هلدینگ قاسمی"
              className="h-10 md:h-12 w-auto object-contain group-hover:scale-105 transition"
            />
            <div className="hidden sm:block">
              <div className="text-sm md:text-base font-bold text-primary leading-tight">{siteInfo.shortName}</div>
              <div className="text-[10px] md:text-xs text-amber-600 dark:text-amber-400/80">{siteInfo.tagline}</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) =>
              item.children ? (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setDeptOpen(true)}
                  onMouseLeave={() => setDeptOpen(false)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm text-secondary hover:text-amber-600 dark:hover:text-amber-400 transition rounded-lg hover:bg-muted">
                    {item.title}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {deptOpen && (
                    <div className="absolute top-full right-0 mt-1 w-64 bg-surface border border-theme rounded-xl shadow-card py-2 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2.5 text-sm text-secondary hover:bg-muted hover:text-amber-600 dark:hover:text-amber-400 transition"
                          onClick={() => setDeptOpen(false)}
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm rounded-lg transition ${
                      isActive
                        ? 'text-amber-600 dark:text-amber-400 bg-muted'
                        : 'text-secondary hover:text-amber-600 dark:hover:text-amber-400 hover:bg-muted'
                    }`
                  }
                >
                  {item.title}
                </NavLink>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg text-secondary hover:text-amber-600 dark:hover:text-amber-400 hover:bg-muted transition"
              aria-label={theme === 'dark' ? 'تغییر به تم روشن' : 'تغییر به تم تیره'}
              title={theme === 'dark' ? 'تم روشن' : 'تم تیره'}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <Link
              to="/contact"
              className="hidden md:inline-flex px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition shadow-lg shadow-amber-500/20"
            >
              درخواست همکاری
            </Link>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 text-secondary hover:text-primary"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="منو"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-theme bg-surface">
          <div className="px-4 py-4 space-y-1">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.path}>
                  <button
                    className="w-full flex items-center justify-between px-3 py-2.5 text-secondary hover:text-amber-600 dark:hover:text-amber-400"
                    onClick={() => setDeptOpen(!deptOpen)}
                  >
                    {item.title}
                    <ChevronDown className={`w-4 h-4 transition ${deptOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {deptOpen && (
                    <div className="pr-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-3 py-2 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block px-3 py-2.5 text-secondary hover:text-amber-600 dark:hover:text-amber-400"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.title}
                </Link>
              )
            )}
            <Link
              to="/contact"
              className="block mt-3 text-center px-4 py-2.5 bg-amber-500 text-slate-950 font-medium rounded-lg"
              onClick={() => setMobileOpen(false)}
            >
              درخواست همکاری
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
