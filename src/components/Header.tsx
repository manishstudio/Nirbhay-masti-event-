import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  BRAND,
  MotionPreference,
  NAV_ITEMS,
  ThemeName,
} from '../data/siteContent';
import { SettingsPanel } from './SettingsPanel';

interface HeaderProps {
  onNavigate: (href: string) => void;
  theme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
  motionPreference: MotionPreference;
  onMotionChange: (pref: MotionPreference) => void;
}

export function Header({
  onNavigate,
  theme,
  onThemeChange,
  motionPreference,
  onMotionChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [closeSettingsSignal, setCloseSettingsSignal] = useState(0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    setCloseSettingsSignal((n) => n + 1);
    onNavigate(href);
  };

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setCloseSettingsSignal((n) => n + 1);
      }
      return next;
    });
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#240B4F]/10 bg-white/95 backdrop-blur-sm midnight:border-white/10 midnight:bg-[#05060A]/95">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo + Single-line Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] sm:gap-3"
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#240B4F]/15 bg-[#1C073B] shadow-xs sm:h-10 sm:w-10 midnight:border-[#F97316]/40">
            <img
              src={BRAND.logoUrl}
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.22] object-cover object-[50%_40%]"
            />
          </span>
          <span className="font-display text-base font-extrabold tracking-tight text-[#1C0D38] transition-colors duration-150 group-hover:text-[#4C1D95] sm:text-xl midnight:text-white midnight:group-hover:text-[#22D3EE]">
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-sm font-semibold text-[#3B265C] transition-colors duration-150 hover:border-[#EA580C] hover:text-[#1C0D38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] midnight:text-[#CBD5E1] midnight:hover:border-[#22D3EE] midnight:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Settings Control + Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <SettingsPanel
            theme={theme}
            onThemeChange={onThemeChange}
            motionPreference={motionPreference}
            onMotionChange={onMotionChange}
            forceCloseSignal={closeSettingsSignal}
            onOpen={() => setMobileMenuOpen(false)}
          />

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden whitespace-nowrap shrink-0 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#240B4F] sm:inline-flex sm:items-center sm:px-5 midnight:focus-visible:outline-[#22D3EE]"
          >
            Plan Your Event
          </a>

          <button
            type="button"
            onClick={handleToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#240B4F]/15 text-[#1C0D38] transition-colors duration-150 hover:bg-[#F8F6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] lg:hidden midnight:border-white/15 midnight:text-white midnight:hover:bg-[#141722]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-b border-[#240B4F]/10 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden midnight:border-white/10 midnight:bg-[#0D1017]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-base font-semibold text-[#1C0D38] transition-colors duration-150 hover:bg-[#F8F6FC] hover:text-[#EA580C] midnight:text-white midnight:hover:bg-[#141722] midnight:hover:text-[#22D3EE]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#240B4F]/10 pt-4 sm:hidden midnight:border-white/10">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="flex min-h-11 w-full items-center justify-center rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C]"
            >
              Plan Your Event
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
