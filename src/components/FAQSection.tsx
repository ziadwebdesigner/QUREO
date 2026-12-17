import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WHATSAPP_NUMBER_LOCAL } from '../data/qureoPricing';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-g1',
    question: 'ما هو سعر حل منصة كيريو QUREO للصف الأول الثانوي؟',
    answer:
      'سعر حل منصة كيريو للصف الأول الثانوي (مادة JavaScript) هو 80 جنيه لجميع الأنظمة: عربي ولغات وأزهر وفني.',
  },
  {
    id: 'faq-g2',
    question: 'ما هي أسعار حل منصات تانية ثانوي (Python والثقافة المالية)؟',
    answer:
      'سعر حل مادة Python فقط هو 80 جنيه، وسعر الثقافة المالية فقط هو 80 جنيه، وعند حجز المادتين معاً يصبح الإجمالي 150 جنيه بدلاً من 160 جنيه.',
  },
  {
    id: 'faq-tracks',
    question: 'هل الخدمة متاحة لأنظمة عربي ولغات وأزهر وفني؟',
    answer:
      'نعم، يمكنك اختيار نظام دراستك (عربي، لغات، أزهر، أو فني) داخل الحاسبة وسيتم تجهيز الطلب حسب نظامك وصفك الدراسي.',
  },
  {
    id: 'faq-how',
    question: 'كيف يتم تأكيد الحجز وإرسال الطلب؟',
    answer:
      `بعد اختيار الصف والنظام والمواد، اضغط على زر "ابعت على واتساب دلوقتي" لتفتح محادثة واتساب مباشرة مع الرقم ${WHATSAPP_NUMBER_LOCAL} وبها كل تفاصيل طلبك جاهزة للإرسال.`,
  },
];

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="py-4 sm:py-5">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-[var(--shadow-card)] overflow-hidden">
          <div className="px-5 sm:px-7 py-5 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--accent-primary)]">
              الأسئلة الشائعة
            </div>
            <h2 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              إجابات سريعة عن حل منصات QUREO
            </h2>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-5 sm:px-7 py-4 text-start flex items-center justify-between gap-4 hover:bg-[var(--bg-inset)]/45 transition-colors cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-[15px] font-semibold text-[var(--text-primary)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[var(--accent-primary)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
