import { ArrowLeft } from 'lucide-react';
import { QUICK_PRESETS, type QuickPreset } from '../data/qureoPricing';

interface PricingStripProps {
  activePresetId: string | null;
  onSelectPreset: (preset: QuickPreset) => void;
}

export function PricingStrip({ activePresetId, onSelectPreset }: PricingStripProps) {
  return (
    <section id="pricing-overview" className="py-4 sm:py-5">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <div className="text-xs font-semibold text-[var(--accent-primary)]">
              باقات الحجز السريع
            </div>
            <h2 className="mt-0.5 font-display text-xl font-bold text-[var(--text-primary)]">
              اختار الباقة المناسبة واضغط للتخصيص
            </h2>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            خصم تلقائي عند حجز أكتر من منصة لتانية ثانوي
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QUICK_PRESETS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`text-start p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 bg-[var(--bg-card)] shadow-[var(--shadow-card)] hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--accent-primary-border)]'
                }`}
              >
                <div className="flex flex-col gap-1.5 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold num-tabular text-[var(--accent-primary)]">
                      {preset.indexLabel}
                    </span>
                    {preset.savingsNote && (
                      <span className="text-xs font-bold text-[var(--accent-amber)]">
                        {preset.savingsNote}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {preset.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {preset.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-baseline justify-between gap-3 w-full">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold num-tabular text-[var(--text-primary)]">
                      {preset.price}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      جنيه
                    </span>
                    {preset.originalPrice && (
                      <span className="text-xs line-through num-tabular text-[var(--text-muted)]">
                        {preset.originalPrice} ج
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] whitespace-nowrap">
                    <span>اختار</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
