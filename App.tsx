import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FAQSection } from './components/FAQSection';
import { Header, type NavSectionId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OrderStudio } from './components/OrderStudio';
import { PricingStrip } from './components/PricingStrip';
import type {
  GradeId,
  PlatformId,
  QuickPreset,
  TrackId,
} from './data/qureoPricing';

const THEME_STORAGE_KEY = 'qureo-order-theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  });

  const [activeSection, setActiveSection] = useState<NavSectionId>('hero-portal');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [grade, setGrade] = useState<GradeId | null>(null);
  const [track, setTrack] = useState<TrackId | null>(null);
  const [platforms, setPlatforms] = useState<PlatformId[]>([]);
  const [studentName, setStudentName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountPassword, setAccountPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [ruleAlert, setRuleAlert] = useState<string | null>(null);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0e1318' : '#f5f6f4');
    }
  }, [isDark]);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, []);

  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'hero-portal',
      'pricing-overview',
      'workspace',
      'about-contact',
    ];
    const handleScroll = () => {
      const scrollY = window.scrollY + 150;
      let current: NavSectionId = 'hero-portal';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleSelectGrade = (selectedGrade: GradeId) => {
    setGrade(selectedGrade);
    setActivePresetId(null);
    setRuleAlert(null);

    if (selectedGrade === 'grade1') {
      const hadGrade2Only = platforms.some((p) => p !== 'js');
      setPlatforms(['js']);
      if (hadGrade2Only) {
        setRuleAlert('في أولى ثانوي، المنهج المتاح على منصة كيريو هو JavaScript فقط (80 جنيه).');
      }
    } else {
      const validGrade2 = platforms.filter((p) => p === 'python' || p === 'finance');
      setPlatforms(validGrade2);
    }
  };

  const handleSelectTrack = (selectedTrack: TrackId) => {
    if (!grade) return;
    setTrack(selectedTrack);
    setRuleAlert(null);
  };

  const handleTogglePlatform = (platformId: PlatformId) => {
    if (!grade || !track) return;

    if (grade === 'grade1' && platformId !== 'js') {
      setRuleAlert('مادتي Python والثقافة المالية متاحتين لطلاب تانية ثانوي فقط.');
      return;
    }

    if (grade === 'grade2' && platformId === 'js') {
      setRuleAlert('مادة JavaScript متاحة لطلاب أولى ثانوي فقط — اختار Python أو الثقافة المالية.');
      return;
    }

    setRuleAlert(null);
    setActivePresetId(null);
    setPlatforms((prev) => {
      if (prev.includes(platformId)) {
        return prev.filter((p) => p !== platformId);
      }
      return [...prev, platformId];
    });
  };

  const handleSelectPreset = (preset: QuickPreset) => {
    setGrade(preset.grade);
    setPlatforms(preset.platforms);
    setActivePresetId(preset.id);
    setRuleAlert(null);
    handleNavigate('workspace');
    handleShowToast(
      track
        ? `تم اختيار "${preset.title}" — طلبك جاهز للإرسال`
        : `تم اختيار "${preset.title}" — اختار النظام الدراسي للمتابعة`
    );
  };

  const handleReset = () => {
    setGrade(null);
    setTrack(null);
    setPlatforms([]);
    setStudentName('');
    setAccountNumber('');
    setAccountPassword('');
    setNotes('');
    setRuleAlert(null);
    setActivePresetId(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="ambient-mesh" aria-hidden="true" />

      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        <HeroSection
          onStartOrder={() => handleNavigate('workspace')}
          onViewPricing={() => handleNavigate('pricing-overview')}
        />
        <PricingStrip
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
        />
        <OrderStudio
          grade={grade}
          track={track}
          platforms={platforms}
          studentName={studentName}
          accountNumber={accountNumber}
          accountPassword={accountPassword}
          notes={notes}
          ruleAlert={ruleAlert}
          onSelectGrade={handleSelectGrade}
          onSelectTrack={handleSelectTrack}
          onTogglePlatform={handleTogglePlatform}
          onChangeStudentName={setStudentName}
          onChangeAccountNumber={setAccountNumber}
          onChangeAccountPassword={setAccountPassword}
          onChangeNotes={setNotes}
          onReset={handleReset}
          onShowToast={handleShowToast}
        />
        <FAQSection />
        <AboutSection onShowToast={handleShowToast} />
      </main>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-page)] text-xs font-semibold shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
