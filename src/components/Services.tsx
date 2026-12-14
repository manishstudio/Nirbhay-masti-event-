import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteContent';
import { DirectionalLoopTrack } from './DirectionalLoopTrack';
import { ServiceArtwork } from './ServiceArtwork';

interface ServicesProps {
  activeService: ServiceItem | null;
  onSelectService: (service: ServiceItem | null) => void;
  onEnquireForService: (serviceTitle: string) => void;
}

export function Services({
  activeService,
  onSelectService,
  onEnquireForService,
}: ServicesProps) {
  useEffect(() => {
    if (!activeService) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeService, onSelectService]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="overflow-hidden bg-white py-16 sm:py-20 midnight:bg-[#05060A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#1C0D38] [text-wrap:balance] sm:text-4xl midnight:text-white"
            >
              Entertainment for every occasion.
            </h2>
          </div>
          <p className="text-xs font-medium text-[#6B5A87] midnight:text-[#64748B]">
            Slide left or right to steer flow
          </p>
        </div>
      </div>

      {/* Continuous Never-Stopping Directional Loop (Steerable Left / Right) */}
      <div className="mt-8">
        <DirectionalLoopTrack
          initialDirection={-1}
          speed={48}
          copies={2}
          ariaLabel="Event entertainment services — drag or swipe left or right to change flow direction"
        >
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex w-[265px] shrink-0 flex-col rounded-2xl border border-[#240B4F]/10 bg-white p-4 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#EA580C]/45 hover:shadow-xl hover:shadow-[#240B4F]/10 sm:w-[305px] sm:p-5 lg:w-[335px] midnight:border-white/10 midnight:bg-[#10141F] midnight:hover:border-[#F97316]/50 midnight:hover:shadow-black/60"
            >
              <ServiceArtwork
                artworkKey={service.artworkKey}
                title={service.title}
                imageUrl={service.imageUrl}
                imageAlt={service.imageAlt}
              />

              <div className="mt-4 flex flex-1 flex-col">
                <p className="text-xs font-medium text-[#6B5A87] midnight:text-[#22D3EE]">
                  <span className="tabular-nums">{service.number}</span>
                  <span aria-hidden="true" className="mx-1.5 opacity-40">
                    ·
                  </span>
                  <span className="midnight:text-[#94A3B8]">{service.category}</span>
                </p>

                <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#1C0D38] midnight:text-white">
                  {service.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52436E] midnight:text-[#A8B3C7]">
                  {service.shortDescription}
                </p>

                <div className="mt-4 border-t border-[#240B4F]/8 pt-3.5 midnight:border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#EA580C] transition-colors duration-150 hover:text-[#1C0D38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] midnight:text-[#F97316] midnight:hover:text-[#22D3EE]"
                  >
                    <span>Know More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </DirectionalLoopTrack>
      </div>

      {/* Accessible Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05060A]/80 p-4 backdrop-blur-xs"
          onClick={() => onSelectService(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-transparent bg-white p-6 shadow-2xl sm:p-8 midnight:border-white/12 midnight:bg-[#10141F]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
                  <span className="tabular-nums">{activeService.number}</span>
                  <span aria-hidden="true" className="mx-1.5 opacity-40">
                    ·
                  </span>
                  <span>{activeService.category}</span>
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-2xl font-extrabold text-[#1C0D38] midnight:text-white"
                >
                  {activeService.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(null)}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#240B4F]/15 text-[#1C0D38] transition-colors duration-150 hover:bg-[#F8F6FC] midnight:border-white/15 midnight:text-white midnight:hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <ServiceArtwork
                artworkKey={activeService.artworkKey}
                title={activeService.title}
                imageUrl={activeService.imageUrl}
                imageAlt={activeService.imageAlt}
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#52436E] sm:text-base midnight:text-[#CBD5E1]">
              {activeService.details}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-[#240B4F]/10 pt-5 midnight:border-white/10">
              {activeService.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-[#1C0D38] midnight:text-white/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C] midnight:text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => onSelectService(null)}
                className="min-h-11 rounded-xl border border-[#240B4F]/20 px-5 py-2.5 text-sm font-semibold text-[#1C0D38] transition-colors duration-150 hover:bg-[#F8F6FC] midnight:border-white/18 midnight:text-white midnight:hover:bg-white/10"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onEnquireForService(activeService.title)}
                className="min-h-11 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C]"
              >
                Plan This Event
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
