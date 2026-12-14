import {
  BRAND,
  CONTACT_PLACEHOLDERS,
  NAV_ITEMS,
  SERVICES,
  SOCIAL_PLACEHOLDERS,
  ServiceItem,
} from '../data/siteContent';

interface FooterProps {
  onNavigate: (href: string) => void;
  onSelectServiceFromFooter: (service: ServiceItem) => void;
}

export function Footer({
  onNavigate,
  onSelectServiceFromFooter,
}: FooterProps) {
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-[#170636] text-white midnight:border-t midnight:border-white/10 midnight:bg-[#05060A]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary + Official Logo */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="group inline-flex items-center gap-3.5"
            >
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-[#1C073B] shadow-md midnight:border-[#F97316]/45">
                <img
                  src={BRAND.logoUrl}
                  alt={`${BRAND.name} logo`}
                  width={48}
                  height={48}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full scale-[1.22] object-cover object-[50%_40%] transition-transform duration-200 group-hover:scale-[1.28]"
                />
              </span>
              <span>
                <span className="block font-display text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#FACC15] midnight:group-hover:text-[#22D3EE]">
                  {BRAND.name}
                </span>
                <span className="block text-sm font-semibold tracking-[0.01em] text-[#FACC15] midnight:text-[#22D3EE]">
                  {BRAND.tagline}
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed tracking-[0.01em] text-[#DDD6FE] midnight:text-[#94A3B8]">
              {BRAND.shortDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-[0.01em] text-white">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#DDD6FE] midnight:text-[#94A3B8]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="transition-colors duration-150 hover:text-[#FACC15] midnight:hover:text-[#22D3EE]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.01em] text-white">
              Services
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#DDD6FE] midnight:text-[#94A3B8]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceFromFooter(service)}
                    className="text-left transition-colors duration-150 hover:text-[#FACC15] midnight:hover:text-[#22D3EE]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.01em] text-white">
              Contact
            </h3>
            <address className="mt-3.5 not-italic">
              <ul className="space-y-2 text-sm text-[#DDD6FE] midnight:text-[#94A3B8]">
                <li>{CONTACT_PLACEHOLDERS.location}</li>
                <li>
                  <a
                    href={`mailto:${CONTACT_PLACEHOLDERS.businessEmail}`}
                    className="text-white/95 transition-colors duration-150 hover:text-[#FACC15] midnight:text-[#22D3EE] midnight:hover:text-[#F97316]"
                  >
                    {CONTACT_PLACEHOLDERS.businessEmail}
                  </a>
                </li>
                <li className="text-white/60">{CONTACT_PLACEHOLDERS.phonePlaceholder}</li>
              </ul>
            </address>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/12 pt-3.5 text-xs text-white/70">
              {SOCIAL_PLACEHOLDERS.map((social) => (
                <span key={social.name}>
                  {social.name} ({social.status})
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/12 pt-5 text-xs tracking-[0.01em] text-white/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.location}</p>
        </div>
      </div>
    </footer>
  );
}
