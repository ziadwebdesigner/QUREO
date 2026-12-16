import { Moon, Sun } from 'lucide-react';

export type NavSectionId = 'hero-portal' | 'pricing-overview' | 'workspace' | 'about-contact';

interface HeaderProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'pricing-overview', label: 'الأسعار' },
  { id: 'workspace', label: 'تخصيص الطلب' },
  { id: 'about-contact', label: 'تواصل معنا' },
];

export function Header({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/92 backdrop-blur-md transition-colors">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="flex items-center justify-between gap-8 h-14">
          <a
            href="#hero-portal"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero-portal');
            }}
            className="font-display font-bold text-base tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
          >
            وزارة التربيه والتعليم
          </a>

          <nav
            aria-label="أقسام الموقع"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[var(--accent-primary)] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'التبديل للمظهر الفاتح' : 'التبديل للمظهر الليلي'}
              className="inline-flex items-center justify-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary-border)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                  <span className="hidden sm:inline">فاتح</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span className="hidden sm:inline">ليلي</span>
                </>
              )}
            </button>
          </div>
        </div>

        <nav
          aria-label="تنقل سريع للموبايل"
          className="flex md:hidden items-center justify-between gap-2 pb-2 pt-1.5 border-t border-[var(--border-subtle)] text-xs font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`flex-1 text-center py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[var(--accent-primary)] font-semibold bg-[var(--accent-primary-soft)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
