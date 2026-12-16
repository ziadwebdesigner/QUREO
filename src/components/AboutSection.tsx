import { Copy } from 'lucide-react';
import {
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
} from '../data/qureoPricing';
import { BrandMark } from './BrandMark';

interface AboutSectionProps {
  onShowToast: (message: string) => void;
}

export function AboutSection({ onShowToast }: AboutSectionProps) {
  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_LOCAL);
      onShowToast(`تم نسخ رقم الواتساب ${WHATSAPP_NUMBER_LOCAL}`);
    } catch {
      onShowToast('تعذر النسخ التلقائي');
    }
  };

  return (
    <section id="about-contact" className="pt-4 pb-10 sm:pt-6 sm:pb-12">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 shadow-[var(--shadow-card)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <BrandMark sizeClass="w-14 h-14 rounded-xl" />
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                <span>تواصل مباشر</span>
                <span aria-hidden="true">·</span>
                <span>
                  دعم منصات <span className="ltr-inline">QUREO</span>
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                وزارة التربيه والتعليم
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-[54ch]">
                حل منصات <span className="ltr-inline font-semibold">QUREO</span> لأولى وتانية ثانوي
                بسرعة ودقة لجميع الأنظمة التعليمية.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyPhone}
              title="اضغط لنسخ الرقم"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[var(--bg-inset)] hover:bg-[var(--bg-inset-hover)] border border-[var(--border-subtle)] text-sm font-bold text-[var(--text-primary)] ltr-inline num-tabular transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span>{WHATSAPP_NUMBER_LOCAL}</span>
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl font-display font-semibold text-sm text-white transition-transform hover:-translate-y-0.5 active:scale-[0.99] whitespace-nowrap"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-wa) 0%, var(--accent-wa-dark) 100%)',
                boxShadow: '0 8px 18px rgba(15, 110, 59, 0.22)',
              }}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.9 11.9 0 0 0 5.75 1.46h.01c6.57 0 11.92-5.34 11.92-11.91 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.26C2.17 6.46 6.61 2.02 12.06 2.02c2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              <span>تواصل واتساب</span>
            </a>
          </div>
        </div>

        <footer className="mt-5 px-1 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>دايمًا بنسعى نقدم لكم أحسن تجربة</span>
          <span>
            © <span className="num-tabular">2026</span>{' '}
            <strong className="font-display font-semibold text-[var(--text-secondary)]">
              وزارة التربيه والتعليم
            </strong>
          </span>
        </footer>
      </div>
    </section>
  );
}
