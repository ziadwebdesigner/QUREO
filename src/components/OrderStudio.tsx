import { useMemo, useState } from 'react';
import { Check, Copy, Eye, EyeOff, Info, RotateCcw } from 'lucide-react';
import {
  GRADE_LIST,
  GRADES,
  PLATFORM_LIST,
  PLATFORMS,
  TRACK_LIST,
  TRACKS,
  WHATSAPP_NUMBER_LOCAL,
  buildOrderMessage,
  buildWhatsAppUrl,
  calculateOrderPricing,
  type GradeId,
  type PlatformId,
  type TrackId,
} from '../data/qureoPricing';

interface OrderStudioProps {
  grade: GradeId | null;
  track: TrackId | null;
  platforms: PlatformId[];
  studentName: string;
  accountNumber: string;
  accountPassword: string;
  notes: string;
  ruleAlert: string | null;
  onSelectGrade: (grade: GradeId) => void;
  onSelectTrack: (track: TrackId) => void;
  onTogglePlatform: (platform: PlatformId) => void;
  onChangeStudentName: (name: string) => void;
  onChangeAccountNumber: (accountNumber: string) => void;
  onChangeAccountPassword: (password: string) => void;
  onChangeNotes: (notes: string) => void;
  onReset: () => void;
  onShowToast: (message: string) => void;
}

export function OrderStudio({
  grade,
  track,
  platforms,
  studentName,
  accountNumber,
  accountPassword,
  notes,
  ruleAlert,
  onSelectGrade,
  onSelectTrack,
  onTogglePlatform,
  onChangeStudentName,
  onChangeAccountNumber,
  onChangeAccountPassword,
  onChangeNotes,
  onReset,
  onShowToast,
}: OrderStudioProps) {
  const [showPassword, setShowPassword] = useState(false);

  const hasStudentInfo = Boolean(
    studentName.trim() && accountNumber.trim() && accountPassword.trim()
  );

  const completedSteps =
    (grade ? 1 : 0) +
    (track ? 1 : 0) +
    (platforms.length > 0 ? 1 : 0) +
    (hasStudentInfo ? 1 : 0);

  const pricing = useMemo(
    () => calculateOrderPricing(grade, platforms),
    [grade, platforms]
  );

  const isOrderReady = Boolean(
    grade && track && platforms.length > 0 && pricing && hasStudentInfo
  );

  const preparedMessage = useMemo(() => {
    if (!grade || !track || platforms.length === 0 || !pricing || !hasStudentInfo) {
      return null;
    }
    return buildOrderMessage({
      grade,
      track,
      platforms,
      pricing,
      studentName,
      accountNumber,
      accountPassword,
      notes,
    });
  }, [
    grade,
    track,
    platforms,
    pricing,
    hasStudentInfo,
    studentName,
    accountNumber,
    accountPassword,
    notes,
  ]);

  const whatsappUrl = useMemo(() => {
    return buildWhatsAppUrl(preparedMessage ?? undefined);
  }, [preparedMessage]);

  const handleCopyOrder = async () => {
    if (!preparedMessage) return;

    try {
      await navigator.clipboard.writeText(preparedMessage);
      onShowToast('تم نسخ رسالة الواتساب جاهزة للإرسال');
    } catch {
      onShowToast('تعذر النسخ التلقائي — يمكنك استخدام زر واتساب مباشرة');
    }
  };

  return (
    <section id="workspace" className="py-4 sm:py-6">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Open Hairline-Separated Configurator (8 cols) */}
          <div className="lg:col-span-8 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-[var(--shadow-card)] overflow-hidden">
            {/* Horizontal Step Progress Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-inset)]/60 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-display font-semibold">
                <span
                  className={
                    grade ? 'text-[var(--accent-primary)]' : 'text-[var(--text-primary)]'
                  }
                >
                  01. الصف
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  /
                </span>
                <span
                  className={
                    track
                      ? 'text-[var(--accent-primary)]'
                      : grade
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)]'
                  }
                >
                  02. النظام
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  /
                </span>
                <span
                  className={
                    platforms.length > 0
                      ? 'text-[var(--accent-primary)]'
                      : track
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)]'
                  }
                >
                  03. المواد
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  /
                </span>
                <span
                  className={
                    hasStudentInfo
                      ? 'text-[var(--accent-primary)]'
                      : platforms.length > 0
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)]'
                  }
                >
                  04. بيانات المنصة
                </span>
              </div>

              {completedSteps > 0 && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة ضبط</span>
                </button>
              )}
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {/* Step 1: Grade */}
              <div className="p-5 sm:p-7 flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    01. اختار الصف الدراسي
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {grade ? GRADES[grade].label : 'مطلوب'}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="اختار الصف الدراسي"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  {GRADE_LIST.map((item) => {
                    const isSelected = grade === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectGrade(item.id)}
                        className={`text-start px-4 py-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)]'
                            : 'bg-[var(--bg-inset)] border-transparent hover:bg-[var(--bg-inset-hover)]'
                        }`}
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                            {item.label}
                          </span>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {item.subtitle}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="text-xs font-bold num-tabular text-[var(--accent-primary)]">
                            {item.priceTag}
                          </span>
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white dark:text-[#0b1310]'
                                : 'border-[var(--border-medium)] bg-transparent'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Track */}
              <div
                className={`p-5 sm:p-7 flex flex-col gap-3.5 transition-opacity ${
                  !grade ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    02. اختار النظام التعليمي
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {track ? TRACKS[track].label : grade ? 'مطلوب' : 'اختار الصف أولاً'}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="اختار النظام"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                >
                  {TRACK_LIST.map((item) => {
                    const isSelected = track === item.id;
                    const isDisabled = !grade;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isDisabled}
                        aria-pressed={isSelected}
                        onClick={() => onSelectTrack(item.id)}
                        className={`min-h-[46px] px-3 py-2.5 rounded-xl border font-display text-sm font-semibold transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
                          isDisabled
                            ? 'bg-[var(--bg-inset)] border-transparent text-[var(--text-muted)] cursor-not-allowed'
                            : isSelected
                              ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] text-[var(--accent-primary)] cursor-pointer'
                              : 'bg-[var(--bg-inset)] border-transparent text-[var(--text-primary)] hover:bg-[var(--bg-inset-hover)] cursor-pointer'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Platforms */}
              <div
                className={`p-5 sm:p-7 flex flex-col gap-4 transition-opacity ${
                  !track ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    03. اختار المواد المطلوبة
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {platforms.length > 0
                      ? `${platforms.length} ${platforms.length === 1 ? 'مادة' : 'مواد'}`
                      : track
                        ? grade === 'grade1'
                          ? 'مادة واحدة متاحة'
                          : 'يمكن اختيار أكتر من مادة'
                        : 'اختار النظام أولاً'}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="اختار المواد"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                >
                  {PLATFORM_LIST.map((item) => {
                    const isLockedByFlow = !track;
                    const isBlockedForGrade1 = grade === 'grade1' && Boolean(item.grade2Only);
                    const isBlockedForGrade2 = grade === 'grade2' && Boolean(item.grade1Only);
                    const isBlockedByGrade = isBlockedForGrade1 || isBlockedForGrade2;
                    const isSelected = platforms.includes(item.id);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isLockedByFlow}
                        aria-disabled={isBlockedByGrade}
                        aria-pressed={isSelected}
                        onClick={() => onTogglePlatform(item.id)}
                        className={`text-start px-4 py-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 min-h-[78px] ${
                          isLockedByFlow
                            ? 'bg-[var(--bg-inset)] border-transparent cursor-not-allowed'
                            : isBlockedByGrade
                              ? 'bg-[var(--bg-inset)] border-transparent opacity-55 cursor-not-allowed'
                              : isSelected
                                ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] cursor-pointer'
                                : 'bg-[var(--bg-inset)] border-transparent hover:bg-[var(--bg-inset-hover)] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span
                            className={`font-bold text-sm text-[var(--text-primary)] whitespace-nowrap ${
                              item.isLatin ? 'ltr-inline' : 'font-display'
                            }`}
                          >
                            {item.label}
                          </span>

                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white dark:text-[#0b1310]'
                                : 'border-[var(--border-medium)] bg-transparent'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 w-full text-xs">
                          <span className="text-[var(--text-secondary)]">{item.subtitle}</span>
                          {isBlockedForGrade1 && (
                            <span className="text-[var(--text-muted)]">تانية بس</span>
                          )}
                          {isBlockedForGrade2 && (
                            <span className="text-[var(--text-muted)]">أولى بس</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {ruleAlert && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--accent-amber-soft)] border border-[var(--accent-amber-border)] text-[var(--accent-amber)] text-xs font-medium"
                  >
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{ruleAlert}</span>
                  </div>
                )}
              </div>

              {/* Step 4: Student & Platform Account Credentials */}
              <div
                className={`p-5 sm:p-7 flex flex-col gap-4 transition-opacity ${
                  platforms.length === 0 || !track ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    04. بيانات الطالب وحساب المنصة
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {hasStudentInfo ? 'مكتملة' : 'مطلوبة لإرسال الطلب'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="studentName"
                      className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                    >
                      الاسم <span className="text-[var(--accent-amber)]">*</span>
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      disabled={platforms.length === 0 || !track}
                      value={studentName}
                      onChange={(e) => onChangeStudentName(e.target.value)}
                      placeholder="اكتب اسم الطالب..."
                      maxLength={80}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors disabled:cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="accountNumber"
                      className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                    >
                      رقم الحساب <span className="text-[var(--accent-amber)]">*</span>
                    </label>
                    <input
                      id="accountNumber"
                      type="text"
                      dir="ltr"
                      disabled={platforms.length === 0 || !track}
                      value={accountNumber}
                      onChange={(e) => onChangeAccountNumber(e.target.value)}
                      placeholder="Account ID / رقم حساب المنصة"
                      maxLength={80}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] placeholder:text-right focus:outline-none focus:border-[var(--accent-primary)] transition-colors disabled:cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="accountPassword"
                      className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                    >
                      باسورد المنصة <span className="text-[var(--accent-amber)]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="accountPassword"
                        type={showPassword ? 'text' : 'password'}
                        dir="ltr"
                        disabled={platforms.length === 0 || !track}
                        value={accountPassword}
                        onChange={(e) => onChangeAccountPassword(e.target.value)}
                        placeholder="Password"
                        maxLength={80}
                        className="w-full ps-10 pe-3.5 py-2.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors disabled:cursor-not-allowed"
                      />
                      <button
                        type="button"
                        disabled={platforms.length === 0 || !track}
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'إخفاء الباسورد' : 'إظهار الباسورد'}
                        className="absolute inset-y-0 start-0 px-3 flex items-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer disabled:cursor-not-allowed"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="orderNotes"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      ملاحظات إضافية (اختياري)
                    </label>
                    <input
                      id="orderNotes"
                      type="text"
                      disabled={platforms.length === 0 || !track}
                      value={notes}
                      onChange={(e) => onChangeNotes(e.target.value)}
                      placeholder="مثال: محتاج الحل قبل بكرة أو من درس معين..."
                      maxLength={140}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors disabled:cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Academic Order Receipt Card (4 cols) */}
          <aside
            id="orderSummaryCard"
            aria-live="polite"
            className="lg:col-span-4 lg:sticky lg:top-[76px] bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-[var(--shadow-stage)] overflow-hidden"
          >
            {/* Institutional Header Strip */}
            <div
              className="px-5 py-4 text-white flex items-center justify-between gap-3"
              style={{ backgroundColor: 'var(--bg-receipt-head)' }}
            >
              <div>
                <h2 className="font-display text-base font-bold">ملخص الطلب</h2>
                <div className="text-xs text-white/80 mt-0.5">وزارة التربيه والتعليم</div>
              </div>
              <span className="text-xs font-bold num-tabular bg-white/15 px-2.5 py-1 rounded-md whitespace-nowrap">
                {completedSteps} / 4
              </span>
            </div>

            <div className="p-5 flex flex-col gap-4">
              {/* Itemized Receipt Rows */}
              <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
                <div className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[var(--text-muted)]">الصف الدراسي</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {grade ? GRADES[grade].label : '—'}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[var(--text-muted)]">النظام</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {track ? TRACKS[track].label : '—'}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[var(--text-muted)] shrink-0">المواد</span>
                  <span className="font-semibold text-end text-[var(--text-primary)]">
                    {platforms.length > 0
                      ? platforms.map((id) => PLATFORMS[id].label).join(' · ')
                      : '—'}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[var(--text-muted)] shrink-0">الاسم</span>
                  <span className="font-semibold text-end text-[var(--text-primary)] truncate max-w-[170px]">
                    {studentName.trim() || '—'}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[var(--text-muted)] shrink-0">رقم الحساب</span>
                  <span className="font-semibold text-end text-[var(--text-primary)] ltr-inline num-tabular truncate max-w-[170px]">
                    {accountNumber.trim() || '—'}
                  </span>
                </div>
              </div>

              {pricing && (
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-xs text-[var(--text-muted)]">
                      الإجمالي · {pricing.packageLabel}
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-display text-3xl font-bold num-tabular text-[var(--text-primary)]">
                        {pricing.finalPrice}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-secondary)]">
                        جنيه
                      </span>
                    </div>
                  </div>

                  {pricing.savings > 0 && (
                    <div className="text-end">
                      <div className="text-xs line-through num-tabular text-[var(--text-muted)]">
                        بدل {pricing.originalPrice} ج
                      </div>
                      <div className="text-xs font-bold num-tabular text-[var(--accent-amber)] mt-0.5">
                        توفير {pricing.savings} جنيه
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!isOrderReady || !pricing ? (
                <div className="rounded-xl bg-[var(--bg-inset)] p-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {!grade
                    ? 'ابدأ باختيار الصف الدراسي (أولى أو تانية ثانوي) من القائمة.'
                    : !track
                      ? 'اختار النظام الدراسي عشان تقدر تحدد المواد.'
                      : platforms.length === 0
                        ? 'اختار مادة واحدة على الأقل عشان نحسبلك السعر.'
                        : 'اكتب الاسم ورقم الحساب وباسورد المنصة في الخطوة 04 عشان تجهز رسالة الواتساب.'}
                </div>
              ) : (
                <div className="flex flex-col gap-3.5">
                  {preparedMessage && (
                    <div className="rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] p-3.5">
                      <div className="flex items-center justify-between gap-2 mb-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                        <span>الرسالة الجاهزة للدردشة</span>
                        <span className="ltr-inline num-tabular">{WHATSAPP_NUMBER_LOCAL}</span>
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[var(--text-primary)]">
                        {preparedMessage}
                      </pre>
                    </div>
                  )}

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-5 py-3 rounded-xl font-display font-semibold text-sm text-white flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 active:scale-[0.99] whitespace-nowrap"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-wa) 0%, var(--accent-wa-dark) 100%)',
                      boxShadow: '0 8px 20px rgba(15, 110, 59, 0.24)',
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.9 11.9 0 0 0 5.75 1.46h.01c6.57 0 11.92-5.34 11.92-11.91 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.26C2.17 6.46 6.61 2.02 12.06 2.02c2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                    <span>ابعت على واتساب دلوقتي</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="w-full min-h-[40px] px-4 py-2 rounded-xl bg-[var(--bg-inset)] hover:bg-[var(--bg-inset-hover)] text-xs font-semibold text-[var(--text-primary)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    <span>نسخ تفاصيل الطلب</span>
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
