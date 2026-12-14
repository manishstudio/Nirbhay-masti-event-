import { useState } from 'react';
import { Eye } from 'lucide-react';
import {
  GALLERY_FILTERS,
  GalleryFilterKey,
  MASCOT_GALLERY_SLOTS,
  MascotPreviewSlot,
} from '../data/siteContent';
import { DirectionalLoopTrack } from './DirectionalLoopTrack';
import { MascotArtwork } from './MascotArtwork';

interface MascotGalleryProps {
  onViewMascot: (mascot: MascotPreviewSlot) => void;
}

export function MascotGallery({ onViewMascot }: MascotGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilterKey>('all');

  const filteredMascots =
    activeFilter === 'all'
      ? MASCOT_GALLERY_SLOTS
      : MASCOT_GALLERY_SLOTS.filter((slot) =>
          slot.filterTags.includes(activeFilter)
        );

  // Guarantee full-viewport seamless wrap even when filtered to 2–3 mascots
  const requiredCopies = filteredMascots.length <= 3 ? 4 : 2;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="overflow-hidden bg-[#F8F6FC] py-16 sm:py-20 midnight:bg-[#0A0D14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Category Filter */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
              Mascot Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#1C0D38] [text-wrap:balance] sm:text-4xl midnight:text-white"
            >
              Our mascot lineup.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter mascots by event type"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#240B4F]/10 bg-white p-1 midnight:border-white/10 midnight:bg-[#10141F]"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  aria-pressed={isSelected}
                  className={`min-h-9 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                    isSelected
                      ? 'bg-[#240B4F] text-white midnight:bg-[#EA580C] midnight:text-white'
                      : 'text-[#52436E] hover:text-[#1C0D38] midnight:text-[#A8B3C7] midnight:hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Continuous Never-Stopping Directional Loop (Same Tactile Feel as Services) */}
      <div className="mt-8">
        <DirectionalLoopTrack
          key={activeFilter}
          initialDirection={1}
          speed={44}
          copies={requiredCopies}
          ariaLabel="Mascot gallery — drag or swipe left or right to change flow direction"
        >
          {filteredMascots.map((slot) => (
            <article
              key={slot.id}
              className="group flex w-[265px] shrink-0 flex-col rounded-2xl border border-[#240B4F]/10 bg-white p-4 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#EA580C]/45 hover:shadow-xl hover:shadow-[#240B4F]/10 sm:w-[305px] sm:p-5 lg:w-[335px] midnight:border-white/10 midnight:bg-[#10141F] midnight:hover:border-[#22D3EE]/50 midnight:hover:shadow-black/60"
            >
              <MascotArtwork slot={slot} size="card" />

              <div className="mt-4 flex flex-1 flex-col px-1">
                <p className="text-xs font-medium text-[#6B5A87] midnight:text-[#22D3EE]">
                  <span>{slot.characterType}</span>
                  <span aria-hidden="true" className="mx-1.5 opacity-40">
                    ·
                  </span>
                  <span className="midnight:text-[#94A3B8]">{slot.idealFor}</span>
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#1C0D38] midnight:text-white">
                  {slot.name}
                </h3>

                <div className="mt-4 border-t border-[#240B4F]/8 pt-3.5 midnight:border-white/10">
                  <button
                    type="button"
                    onClick={() => onViewMascot(slot)}
                    className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#EA580C] transition-colors duration-150 hover:text-[#1C0D38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] midnight:text-[#F97316] midnight:hover:text-[#22D3EE]"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Mascot</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </DirectionalLoopTrack>
      </div>
    </section>
  );
}
