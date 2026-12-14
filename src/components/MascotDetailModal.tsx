import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { MascotPreviewSlot } from '../data/siteContent';
import { MascotArtwork } from './MascotArtwork';

interface MascotDetailModalProps {
  mascot: MascotPreviewSlot | null;
  prefersReducedMotion?: boolean;
  onClose: () => void;
  onPlanEvent: () => void;
}

export function MascotDetailModal({
  mascot,
  prefersReducedMotion = false,
  onClose,
  onPlanEvent,
}: MascotDetailModalProps) {
  useEffect(() => {
    if (!mascot) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mascot, onClose]);

  if (!mascot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mascot-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080D]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-transparent bg-white p-6 shadow-2xl sm:p-8 midnight:border-white/12 midnight:bg-[#141722]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
              {mascot.characterType}
            </p>
            <h3
              id="mascot-detail-title"
              className="mt-1 font-display text-2xl font-extrabold text-[#1C0D38] midnight:text-white"
            >
              {mascot.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close mascot details"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#240B4F]/15 text-[#1C0D38] transition-colors duration-150 hover:bg-[#F8F6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] midnight:border-white/15 midnight:text-white midnight:hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Animated Mascot Preview */}
        <div className="mt-5">
          <MascotArtwork
            slot={mascot}
            size="modal"
            isDancing={!prefersReducedMotion}
            priority
            isActive
          />
        </div>

        {/* Character Description */}
        <p className="mt-5 text-sm leading-relaxed text-[#52436E] sm:text-base midnight:text-[#CBD5E1]">
          {mascot.summary}
        </p>

        {/* Suitable Event Types */}
        <div className="mt-5 border-t border-[#240B4F]/10 pt-5 midnight:border-white/10">
          <h4 className="font-display text-sm font-bold text-[#1C0D38] midnight:text-white">
            Suitable Event Types
          </h4>
          <ul className="mt-3 space-y-2">
            {mascot.suitableEvents.map((eventType) => (
              <li
                key={eventType}
                className="flex items-start gap-2.5 text-sm text-[#3B265C] midnight:text-white/90"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C] midnight:text-[#22D3EE]"
                  aria-hidden="true"
                />
                <span>{eventType}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-xl border border-[#240B4F]/20 px-5 py-2.5 text-sm font-semibold text-[#1C0D38] transition-colors duration-150 hover:bg-[#F8F6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] midnight:border-white/18 midnight:text-white midnight:hover:bg-white/10"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onPlanEvent}
            className="min-h-11 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#240B4F] midnight:focus-visible:outline-[#22D3EE]"
          >
            Plan Event Enquiry
          </button>
        </div>
      </div>
    </div>
  );
}
