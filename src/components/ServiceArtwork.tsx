import { ServiceArtworkKey } from '../data/siteContent';

interface ServiceArtworkProps {
  artworkKey: ServiceArtworkKey;
  title: string;
}

export function ServiceArtwork({ artworkKey, title }: ServiceArtworkProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#3B0764]"
      role="img"
      aria-label={`Visual placeholder for ${title}`}
    >
      {artworkKey === 'birthday' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-birthday" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B0764" />
              <stop offset="100%" stopColor="#5B21B6" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#bg-birthday)" />
          {/* Festive bunting */}
          <path d="M0 32 Q160 66 320 32" fill="none" stroke="#FACC15" strokeWidth="2" strokeOpacity="0.65" />
          <polygon points="48,40 68,43 56,64" fill="#F97316" />
          <polygon points="96,48 118,50 105,72" fill="#FACC15" />
          <polygon points="150,51 172,51 161,74" fill="#FFFFFF" fillOpacity="0.9" />
          <polygon points="204,50 226,48 216,72" fill="#F97316" />
          <polygon points="252,43 272,40 264,64" fill="#FACC15" />
          {/* Celebration cake */}
          <rect x="112" y="132" width="96" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.94" />
          <rect x="126" y="102" width="68" height="32" rx="6" fill="#FACC15" />
          <path d="M112 146 Q128 156 144 146 T176 146 T208 146" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
          {/* Candles */}
          <rect x="142" y="82" width="6" height="20" rx="2" fill="#FFFFFF" />
          <rect x="157" y="76" width="6" height="26" rx="2" fill="#F97316" />
          <rect x="172" y="82" width="6" height="20" rx="2" fill="#FFFFFF" />
          <circle cx="145" cy="76" r="4" fill="#FACC15" />
          <circle cx="160" cy="70" r="4.5" fill="#FACC15" />
          <circle cx="175" cy="76" r="4" fill="#FACC15" />
          {/* Confetti */}
          <circle cx="52" cy="136" r="5" fill="#FACC15" fillOpacity="0.7" />
          <circle cx="268" cy="126" r="6" fill="#F97316" fillOpacity="0.8" />
        </svg>
      )}

      {artworkKey === 'wedding' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-wedding" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2E1065" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#bg-wedding)" />
          {/* Decorative wedding arch */}
          <path
            d="M72 178 V96 C72 48 110 34 160 34 C210 34 248 48 248 96 V178"
            fill="none"
            stroke="#FACC15"
            strokeWidth="3"
            strokeOpacity="0.8"
          />
          <path
            d="M90 178 V100 C90 62 120 50 160 50 C200 50 230 62 230 100 V178"
            fill="none"
            stroke="#F97316"
            strokeWidth="2"
            strokeOpacity="0.65"
          />
          {/* Marigold garland accents */}
          <circle cx="160" cy="34" r="9" fill="#F97316" />
          <circle cx="136" cy="39" r="7" fill="#FACC15" />
          <circle cx="184" cy="39" r="7" fill="#FACC15" />
          <circle cx="114" cy="49" r="6" fill="#F97316" />
          <circle cx="206" cy="49" r="6" fill="#F97316" />
          {/* Interlocking celebration rings */}
          <circle cx="144" cy="122" r="24" fill="none" stroke="#FACC15" strokeWidth="4.5" />
          <circle cx="176" cy="122" r="24" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeOpacity="0.92" />
          <circle cx="62" cy="70" r="4" fill="#FACC15" fillOpacity="0.65" />
          <circle cx="258" cy="70" r="4" fill="#FACC15" fillOpacity="0.65" />
        </svg>
      )}

      {artworkKey === 'school' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-school" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E0B3B" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#bg-school)" />
          {/* Stage curtains */}
          <path d="M0 0 H74 Q54 90 18 168 H0 Z" fill="#F97316" fillOpacity="0.78" />
          <path d="M320 0 H246 Q266 90 302 168 H320 Z" fill="#F97316" fillOpacity="0.78" />
          {/* Stage floor */}
          <rect x="0" y="162" width="320" height="38" fill="#2E1065" />
          <line x1="0" y1="162" x2="320" y2="162" stroke="#FACC15" strokeWidth="2.5" />
          {/* Center celebration star trophy emblem */}
          <polygon
            points="160,44 172,76 206,76 178,96 188,128 160,108 132,128 142,96 114,76 148,76"
            fill="#FACC15"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Music notes / joy accents */}
          <circle cx="96" cy="56" r="5" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx="224" cy="56" r="5" fill="#FACC15" fillOpacity="0.85" />
        </svg>
      )}

      {artworkKey === 'festival' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-festival" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B0764" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#bg-festival)" />
          {/* Radiant festive sunburst / rangoli symmetry */}
          <circle cx="160" cy="104" r="64" fill="none" stroke="#FACC15" strokeWidth="2" strokeDasharray="6 6" strokeOpacity="0.7" />
          <circle cx="160" cy="104" r="42" fill="#F97316" fillOpacity="0.3" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="160" cy="104" r="20" fill="#FACC15" />
          {/* Hanging lanterns */}
          <line x1="76" y1="0" x2="76" y2="54" stroke="#FACC15" strokeWidth="2" />
          <rect x="64" y="54" width="24" height="34" rx="12" fill="#F97316" stroke="#FACC15" strokeWidth="2" />
          <line x1="244" y1="0" x2="244" y2="54" stroke="#FACC15" strokeWidth="2" />
          <rect x="232" y="54" width="24" height="34" rx="12" fill="#F97316" stroke="#FACC15" strokeWidth="2" />
          {/* Sparkle rays */}
          <line x1="160" y1="22" x2="160" y2="40" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="160" y1="168" x2="160" y2="186" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="78" y1="104" x2="96" y2="104" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="224" y1="104" x2="242" y2="104" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {artworkKey === 'corporate' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-corporate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E0B3B" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#bg-corporate)" />
          {/* Modern event stage backdrop */}
          <rect x="52" y="38" width="216" height="114" rx="12" fill="#FFFFFF" fillOpacity="0.08" stroke="#FACC15" strokeOpacity="0.45" strokeWidth="2" />
          {/* Megaphone / promotional energy graphic */}
          <polygon points="122,96 196,64 196,128" fill="#F97316" stroke="#FACC15" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="104" y="86" width="20" height="20" rx="4" fill="#FFFFFF" />
          <path d="M126 106 L136 132 H122 L114 106 Z" fill="#FACC15" />
          {/* Sound waves */}
          <path d="M210 80 Q224 96 210 112" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <path d="M224 68 Q246 96 224 124" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {artworkKey === 'opening' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-opening" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2E1065" />
              <stop offset="100%" stopColor="#5B21B6" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#bg-opening)" />
          {/* Storefront awning */}
          <path d="M56 54 H264 L276 86 H44 Z" fill="#F97316" />
          <rect x="64" y="86" width="192" height="86" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="2" />
          {/* Ribbon across entrance */}
          <line x1="40" y1="128" x2="280" y2="128" stroke="#FACC15" strokeWidth="8" />
          {/* Ribbon bow center */}
          <circle cx="160" cy="128" r="14" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M160 128 L138 152 M160 128 L182 152" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          {/* Spotlight beams */}
          <circle cx="90" cy="30" r="5" fill="#FACC15" />
          <circle cx="160" cy="24" r="6" fill="#FFFFFF" />
          <circle cx="230" cy="30" r="5" fill="#FACC15" />
        </svg>
      )}

    </div>
  );
}
