/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { BookingSteps } from './components/BookingSteps';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MascotGallery } from './components/MascotGallery';
import { Services } from './components/Services';
import {
  MascotPreviewSlot,
  MotionPreference,
  ServiceItem,
  ThemeName,
} from './data/siteContent';

const MascotDetailModal = lazy(() =>
  import('./components/MascotDetailModal').then((m) => ({
    default: m.MascotDetailModal,
  }))
);

const AboutLearnMoreModal = lazy(() =>
  import('./components/AboutLearnMoreModal').then((m) => ({
    default: m.AboutLearnMoreModal,
  }))
);

const THEME_STORAGE_KEY = 'nirbhay-masti-theme';
const MOTION_STORAGE_KEY = 'nirbhay-masti-motion';

function getInitialTheme(): ThemeName {
  if (typeof window === 'undefined') return 'midnight';
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'festive' || stored === 'midnight') {
    return stored;
  }
  return 'midnight';
}

function getInitialMotion(): MotionPreference {
  if (typeof window === 'undefined') return 'smooth';
  const stored = window.localStorage.getItem(MOTION_STORAGE_KEY);
  return stored === 'reduced' ? 'reduced' : 'smooth';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeName>(getInitialTheme);
  const [motionPreference, setMotionPreference] =
    useState<MotionPreference>(getInitialMotion);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [selectedMascotModal, setSelectedMascotModal] =
    useState<MascotPreviewSlot | null>(null);
  const [isAboutGuideOpen, setIsAboutGuideOpen] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<string>('');
  const [selectedServiceName, setSelectedServiceName] = useState<string>('');
  const [selectedMascotName, setSelectedMascotName] = useState<string>('');

  // Dynamic canonical & OpenGraph URL sync for SEO
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentUrl = window.location.origin + window.location.pathname;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColorMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );
    if (themeColorMeta) {
      themeColorMeta.content = theme === 'midnight' ? '#05060A' : '#240B4F';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.motion = motionPreference;
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, motionPreference);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [motionPreference]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const listener = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const isMotionReduced = prefersReducedMotion || motionPreference === 'reduced';

  const scrollToSection = useCallback(
    (href: string) => {
      const targetId = href.replace(/^#/, '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({
          behavior: isMotionReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [isMotionReduced]
  );

  const handleEnquireForService = useCallback(
    (serviceTitle: string) => {
      setSelectedEventType(serviceTitle);
      setSelectedServiceName(serviceTitle);
      setActiveService(null);
      scrollToSection('#contact');
    },
    [scrollToSection]
  );

  const handlePlanEventFromMascotModal = useCallback(() => {
    const mascot = selectedMascotModal;
    setSelectedMascotModal(null);

    if (mascot) {
      setSelectedMascotName(mascot.name);
      if (!selectedEventType && mascot.suitableEvents.length > 0) {
        setSelectedEventType(mascot.suitableEvents[0]);
      }
    }
    scrollToSection('#contact');
  }, [selectedMascotModal, selectedEventType, scrollToSection]);

  const handlePlanEventFromAboutGuide = useCallback(() => {
    setIsAboutGuideOpen(false);
    scrollToSection('#contact');
  }, [scrollToSection]);

  const handleSelectServiceFromFooter = useCallback(
    (service: ServiceItem) => {
      scrollToSection('#services');
      setActiveService(service);
    },
    [scrollToSection]
  );

  const handleClearSelections = useCallback(() => {
    setSelectedServiceName('');
    setSelectedMascotName('');
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#1C0D38] transition-colors duration-200 midnight:bg-[#05060A] midnight:text-[#F8FAFC]">
      <Header
        onNavigate={scrollToSection}
        theme={theme}
        onThemeChange={setTheme}
        motionPreference={motionPreference}
        onMotionChange={setMotionPreference}
      />

      <main>
        <Hero
          onNavigate={scrollToSection}
          onViewMascot={setSelectedMascotModal}
          isMascotModalOpen={Boolean(selectedMascotModal)}
          isMotionReduced={isMotionReduced}
        />
        <Services
          activeService={activeService}
          onSelectService={setActiveService}
          onEnquireForService={handleEnquireForService}
        />
        <MascotGallery onViewMascot={setSelectedMascotModal} />
        <ContactSection
          selectedEventType={selectedEventType}
          selectedService={selectedServiceName}
          selectedMascot={selectedMascotName}
          onClearExternalSelections={handleClearSelections}
        />
        <BookingSteps />
        <About onOpenLearnMore={() => setIsAboutGuideOpen(true)} />
        <FaqSection />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectServiceFromFooter={handleSelectServiceFromFooter}
      />

      <Suspense fallback={null}>
        {selectedMascotModal && (
          <MascotDetailModal
            mascot={selectedMascotModal}
            prefersReducedMotion={isMotionReduced}
            onClose={() => setSelectedMascotModal(null)}
            onPlanEvent={handlePlanEventFromMascotModal}
          />
        )}

        {isAboutGuideOpen && (
          <AboutLearnMoreModal
            isOpen={isAboutGuideOpen}
            onClose={() => setIsAboutGuideOpen(false)}
            onPlanEvent={handlePlanEventFromAboutGuide}
          />
        )}
      </Suspense>
    </div>
  );
}
