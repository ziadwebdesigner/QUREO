export type GradeId = 'grade1' | 'grade2';
export type TrackId = 'arabic' | 'languages' | 'azhar' | 'technical';
export type PlatformId = 'js' | 'python' | 'finance';

export interface GradeOption {
  id: GradeId;
  label: string;
  priceTag: string;
  subtitle: string;
  allowedPlatforms: PlatformId[];
}

export interface TrackOption {
  id: TrackId;
  label: string;
}

export interface PlatformOption {
  id: PlatformId;
  label: string;
  subtitle: string;
  isLatin: boolean;
  grade1Only?: boolean;
  grade2Only?: boolean;
}

export interface PricingResult {
  finalPrice: number;
  originalPrice: number;
  savings: number;
  packageLabel: string;
}

export interface QuickPreset {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  savingsNote?: string;
  grade: GradeId;
  platforms: PlatformId[];
}

import heroImage from '../assets/images/academic_coding_hero_1796138225912.jpg';

export const WHATSAPP_NUMBER_LOCAL = '+39 330 028 5226';
export const WHATSAPP_NUMBER_INTL = '393300285226';
export const HERO_IMAGE_PATH = heroImage;

export const GRADES: Record<GradeId, GradeOption> = {
  grade1: {
    id: 'grade1',
    label: 'أولى ثانوي',
    priceTag: '80 جنيه',
    subtitle: 'JavaScript فقط',
    allowedPlatforms: ['js'],
  },
  grade2: {
    id: 'grade2',
    label: 'تانية ثانوي',
    priceTag: '80 · 150 ج',
    subtitle: 'Python · الثقافة المالية',
    allowedPlatforms: ['python', 'finance'],
  },
};

export const TRACKS: Record<TrackId, TrackOption> = {
  arabic: { id: 'arabic', label: 'عربي' },
  languages: { id: 'languages', label: 'لغات' },
  azhar: { id: 'azhar', label: 'أزهر' },
  technical: { id: 'technical', label: 'فني' },
};

export const PLATFORMS: Record<PlatformId, PlatformOption> = {
  js: {
    id: 'js',
    label: 'JavaScript',
    subtitle: 'مقرر أولى ثانوي · 80 ج',
    isLatin: true,
    grade1Only: true,
  },
  python: {
    id: 'python',
    label: 'Python',
    subtitle: 'مقرر تانية ثانوي · 80 ج',
    isLatin: true,
    grade2Only: true,
  },
  finance: {
    id: 'finance',
    label: 'الثقافة المالية',
    subtitle: 'مقرر تانية ثانوي · 80 ج',
    isLatin: false,
    grade2Only: true,
  },
};

export const GRADE_LIST: GradeOption[] = [GRADES.grade1, GRADES.grade2];
export const TRACK_LIST: TrackOption[] = [
  TRACKS.arabic,
  TRACKS.languages,
  TRACKS.azhar,
  TRACKS.technical,
];
export const PLATFORM_LIST: PlatformOption[] = [
  PLATFORMS.js,
  PLATFORMS.python,
  PLATFORMS.finance,
];

export const QUICK_PRESETS: QuickPreset[] = [
  {
    id: 'preset-g1',
    indexLabel: '01.',
    title: 'أولى ثانوي — JavaScript',
    subtitle: 'حل منصة JavaScript كاملة للصف الأول',
    price: 80,
    grade: 'grade1',
    platforms: ['js'],
  },
  {
    id: 'preset-g2-single',
    indexLabel: '02.',
    title: 'تانية ثانوي — مادة واحدة',
    subtitle: 'Python بس (80 ج) أو الثقافة المالية بس (80 ج)',
    price: 80,
    grade: 'grade2',
    platforms: ['python'],
  },
  {
    id: 'preset-g2-both',
    indexLabel: '03.',
    title: 'تانية ثانوي — المادتين معاً',
    subtitle: 'Python + الثقافة المالية في باقة واحدة',
    price: 150,
    originalPrice: 160,
    savingsNote: 'وفر 10 جنيه',
    grade: 'grade2',
    platforms: ['python', 'finance'],
  },
];

export function calculateOrderPricing(
  grade: GradeId | null,
  platforms: PlatformId[]
): PricingResult | null {
  if (!grade || platforms.length === 0) {
    return null;
  }

  if (grade === 'grade1') {
    return {
      finalPrice: 80,
      originalPrice: 80,
      savings: 0,
      packageLabel: 'باقة أولى ثانوي',
    };
  }

  const validGrade2Platforms = platforms.filter((p) => p === 'python' || p === 'finance');
  if (validGrade2Platforms.length === 0) {
    return null;
  }

  if (validGrade2Platforms.length === 1) {
    return {
      finalPrice: 80,
      originalPrice: 80,
      savings: 0,
      packageLabel:
        validGrade2Platforms[0] === 'python' ? 'باقة بايثون بس' : 'باقة الثقافة المالية بس',
    };
  }

  return {
    finalPrice: 150,
    originalPrice: 160,
    savings: 10,
    packageLabel: 'باقة المادتين (بايثون + الثقافة)',
  };
}

export function buildOrderMessage(params: {
  grade: GradeId;
  track: TrackId;
  platforms: PlatformId[];
  pricing: PricingResult;
  studentName?: string;
  accountNumber?: string;
  accountPassword?: string;
  notes?: string;
}): string {
  const gradeLabel = GRADES[params.grade].label;
  const trackLabel = TRACKS[params.track].label;
  const platformLabels = params.platforms.map((id) => PLATFORMS[id].label).join(' + ');

  const lines = [
    'أهلا وزارة التربيه والتعليم، عاوز أحجز حل منصات QUREO:',
    `- الصف: ${gradeLabel}`,
    `- النظام: ${trackLabel}`,
    `- المواد: ${platformLabels}`,
    params.pricing.savings > 0
      ? `- السعر: ${params.pricing.finalPrice} جنيه (بدل ${params.pricing.originalPrice} جنيه — توفير ${params.pricing.savings} جنيه)`
      : `- السعر: ${params.pricing.finalPrice} جنيه`,
  ];

  const trimmedName = params.studentName?.trim();
  if (trimmedName) {
    lines.push(`- الاسم: ${trimmedName}`);
  }

  const trimmedAccount = params.accountNumber?.trim();
  if (trimmedAccount) {
    lines.push(`- رقم الحساب: ${trimmedAccount}`);
  }

  const trimmedPassword = params.accountPassword?.trim();
  if (trimmedPassword) {
    lines.push(`- باسورد المنصة: ${trimmedPassword}`);
  }

  const trimmedNotes = params.notes?.trim();
  if (trimmedNotes) {
    lines.push(`- ملاحظات: ${trimmedNotes}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return `https://wa.me/${WHATSAPP_NUMBER_INTL}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;
}
