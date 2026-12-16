import { useState } from 'react';
import { ArrowDownLeft, GraduationCap } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/qureoPricing';

interface HeroSectionProps {
  onStartOrder: () => void;
  onViewPricing: () => void;
}

export function HeroSection({ onStartOrder, onViewPricing }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero-portal" className="pt-6 pb-5 sm:pt-8 sm:pb-6">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden shadow-[var(--shadow-card)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)]">
                <span>بوابة طلبات وحلول منصة</span>
                <span aria-hidden="true">·</span>
                <span className="ltr-inline">QUREO</span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-muted)]">أولى وتانية ثانوي</span>
              </div>

              <h1
                className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold leading-[1.3] tracking-tight text-[var(--text-primary)]"
                style={{ textWrap: 'balance' }}
              >
                حلول منصة كيريو بدقة وسرعة لجميع الأنظمة الثانوية
              </h1>

              <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-[54ch]">
                اختار الصف الدراسي ونظام التعليم والمواد المطلوبة في خطوات واضحة، وشاهد السعر النهائي والتوفير فوراً قبل الإرسال عبر واتساب.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onStartOrder}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl bg-[var(--accent-primary)] text-white dark:text-[#0b1310] font-display font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <span>ابدأ تخصيص طلبك</span>
                  <ArrowDownLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onViewPricing}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-inset)] text-[var(--text-primary)] font-display font-semibold text-sm hover:bg-[var(--bg-inset-hover)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  عرض جدول الباقات
                </button>
              </div>
            </div>

            {/* Clean unboxed key-metrics strip */}
            <div className="pt-5 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-[var(--text-muted)]">أولى ثانوي</div>
                <div className="mt-0.5 font-display text-base sm:text-lg font-bold num-tabular text-[var(--text-primary)]">
                  80 جنيه
                </div>
              </div>
              <div className="border-s border-[var(--border-subtle)] ps-4">
                <div className="text-xs text-[var(--text-muted)]">تانية ثانوي</div>
                <div className="mt-0.5 font-display text-base sm:text-lg font-bold num-tabular text-[var(--text-primary)]">
                  80 · 150 ج
                </div>
              </div>
              <div className="border-s border-[var(--border-subtle)] ps-4">
                <div className="text-xs text-[var(--text-muted)]">الأنظمة المدعومة</div>
                <div className="mt-0.5 font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  4 أنظمة
                </div>
              </div>
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[var(--bg-inset)] border-t lg:border-t-0 lg:border-s border-[var(--border-subtle)]">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="بيئة دراسة البرمجة ومنصات QUREO"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3 bg-[var(--accent-primary-soft)]">
                <GraduationCap className="w-10 h-10 text-[var(--accent-primary)]" />
                <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  منصة <span className="ltr-inline">QUREO</span> التعليمية
                </span>
              </div>
            )}

            <div
              className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white"
              style={{
                background:
                  'linear-gradient(to top, rgba(16, 24, 32, 0.85) 0%, rgba(16, 24, 32, 0.42) 60%, transparent 100%)',
              }}
            >
              <div className="text-xs text-white/85 font-medium">
                عربي · لغات · أزهر · فني
              </div>
              <div className="mt-0.5 font-display text-sm font-semibold">
                <span className="ltr-inline">JavaScript</span> ·{' '}
                <span className="ltr-inline">Python</span> · الثقافة المالية
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
