import { useState } from 'react';
import { ServiceArtworkKey } from '../data/siteContent';

interface ServiceArtworkProps {
  artworkKey: ServiceArtworkKey;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
}

export function ServiceArtwork({
  artworkKey,
  title,
  imageUrl,
  imageAlt,
}: ServiceArtworkProps) {
  const [hasError, setHasError] = useState(false);
  const showPhoto = Boolean(imageUrl && !hasError);

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0B0E17]"
      role={showPhoto ? undefined : 'img'}
      aria-label={showPhoto ? undefined : `Event illustration for ${title}`}
    >
      {showPhoto ? (
        <>
          <img
            src={imageUrl}
            alt={imageAlt || `${title} — Nirbhay Masti Events`}
            width={640}
            height={480}
            loading="lazy"
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full select-none object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/40 via-transparent to-transparent"
          />
        </>
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#3B0764]">
          {artworkKey === 'birthday' && (
            <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
              <rect width="320" height="200" fill="#3B0764" />
              <path d="M0 32 Q160 66 320 32" fill="none" stroke="#FACC15" strokeWidth="2" strokeOpacity="0.65" />
              <rect x="112" y="132" width="96" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.94" />
              <rect x="126" y="102" width="68" height="32" rx="6" fill="#FACC15" />
            </svg>
          )}
          {artworkKey === 'wedding' && (
            <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
              <rect width="320" height="200" fill="#2E1065" />
              <circle cx="144" cy="110" r="24" fill="none" stroke="#FACC15" strokeWidth="4.5" />
              <circle cx="176" cy="110" r="24" fill="none" stroke="#FFFFFF" strokeWidth="4.5" />
            </svg>
          )}
          {artworkKey === 'school' && (
            <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
              <rect width="320" height="200" fill="#1E0B3B" />
              <polygon
                points="160,44 172,76 206,76 178,96 188,128 160,108 132,128 142,96 114,76 148,76"
                fill="#FACC15"
              />
            </svg>
          )}
          {artworkKey === 'festival' && (
            <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
              <rect width="320" height="200" fill="#3B0764" />
              <circle cx="160" cy="104" r="42" fill="#F97316" fillOpacity="0.35" stroke="#FACC15" strokeWidth="2.5" />
              <circle cx="160" cy="104" r="20" fill="#FACC15" />
            </svg>
          )}
          {artworkKey === 'corporate' && (
            <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
              <rect width="320" height="200" fill="#1E0B3B" />
              <polygon points="122,96 196,64 196,128" fill="#F97316" stroke="#FACC15" strokeWidth="2.5" />
            </svg>
          )}
          {artworkKey === 'opening' && (
            <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
              <rect width="320" height="200" fill="#2E1065" />
              <line x1="40" y1="120" x2="280" y2="120" stroke="#FACC15" strokeWidth="8" />
              <circle cx="160" cy="120" r="14" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.5" />
            </svg>
          )}
        </div>
      )}
    </div>
  );
}
