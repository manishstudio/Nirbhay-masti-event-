import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  ABOUT_LEARN_MORE_PAGES,
  BRAND,
} from '../data/siteContent';

interface AboutLearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanEvent: () => void;
}

export function AboutLearnMoreModal({
  isOpen,
  onClose,
  onPlanEvent,
}: AboutLearnMoreModalProps) {
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setPageIndex((prev) =>
          Math.min(ABOUT_LEARN_MORE_PAGES.length - 1, prev + 1)
        );
      } else if (event.key === 'ArrowLeft') {
        setPageIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setPageIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const totalPages = ABOUT_LEARN_MORE_PAGES.length;
  const currentPage = ABOUT_LEARN_MORE_PAGES[pageIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05060A]/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#240B4F]/15 bg-white shadow-2xl midnight:border-white/12 midnight:bg-[#10141F]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#240B4F]/10 px-6 py-5 sm:px-8 midnight:border-white/10">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#240B4F]/15 bg-[#1C073B] midnight:border-[#F97316]/40">
              <img
                src={BRAND.logoUrl}
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.22] object-cover object-[50%_40%]"
              />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
                <span>{BRAND.name}</span>
                <span aria-hidden="true" className="mx-1.5 opacity-40">
                  ·
                </span>
                <span className="tabular-nums">
                  Page {pageIndex + 1} of {totalPages}
                </span>
              </p>
              <h2
                id="about-guide-title"
                className="mt-1 font-display text-xl font-extrabold text-[#1C0D38] sm:text-2xl midnight:text-white"
              >
                {currentPage.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close about guide"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#240B4F]/15 text-[#1C0D38] transition-colors hover:bg-[#F8F6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] midnight:border-white/15 midnight:text-white midnight:hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Page Selector Tabs (Pages 1–4) */}
        <div
          role="tablist"
          aria-label="About guide pages"
          className="flex items-center gap-1.5 overflow-x-auto border-b border-[#240B4F]/10 bg-[#F8F6FC] px-6 py-2.5 sm:px-8 midnight:border-white/10 midnight:bg-[#0A0D14]"
        >
          {ABOUT_LEARN_MORE_PAGES.map((page, index) => {
            const isSelected = index === pageIndex;
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setPageIndex(index)}
                className={`min-h-9 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                  isSelected
                    ? 'bg-[#240B4F] text-white midnight:bg-[#EA580C] midnight:text-white'
                    : 'text-[#52436E] hover:text-[#1C0D38] midnight:text-[#94A3B8] midnight:hover:text-white'
                }`}
              >
                {index + 1}. {page.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Page Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <p className="text-sm leading-relaxed text-[#52436E] sm:text-base midnight:text-[#CBD5E1]">
            {currentPage.summary}
          </p>

          <ul className="mt-5 space-y-3 border-t border-[#240B4F]/10 pt-5 midnight:border-white/10">
            {currentPage.points.map((point) => (
              <li
                key={point.heading}
                className="rounded-xl border border-[#240B4F]/8 bg-[#F8F6FC] p-4 midnight:border-white/10 midnight:bg-[#0A0D14]"
              >
                <h3 className="font-display text-sm font-bold text-[#1C0D38] sm:text-base midnight:text-white">
                  {point.heading}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#52436E] midnight:text-[#A8B3C7]">
                  {point.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Pagination & CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#240B4F]/10 bg-[#F8F6FC] px-6 py-4 sm:px-8 midnight:border-white/10 midnight:bg-[#0A0D14]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pageIndex === 0}
              onClick={() => setPageIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-xl border border-[#240B4F]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#1C0D38] transition-colors hover:bg-[#F3EEFF] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm midnight:border-white/15 midnight:bg-[#10141F] midnight:text-white midnight:hover:border-[#22D3EE]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              disabled={pageIndex === totalPages - 1}
              onClick={() =>
                setPageIndex((prev) => Math.min(totalPages - 1, prev + 1))
              }
              className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-xl border border-[#240B4F]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#1C0D38] transition-colors hover:bg-[#F3EEFF] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm midnight:border-white/15 midnight:bg-[#10141F] midnight:text-white midnight:hover:border-[#22D3EE]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onPlanEvent}
            className="min-h-10 whitespace-nowrap rounded-xl bg-[#EA580C] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] sm:text-sm"
          >
            Plan Your Event
          </button>
        </div>
      </div>
    </div>
  );
}
