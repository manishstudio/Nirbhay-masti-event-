import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BRAND,
  HERO_CONTENT,
  MASCOT_GALLERY_SLOTS,
  MascotPreviewSlot,
} from '../data/siteContent';
import { MascotArtwork } from './MascotArtwork';

interface HeroProps {
  onNavigate: (href: string) => void;
  onViewMascot: (mascot: MascotPreviewSlot) => void;
  isMascotModalOpen: boolean;
  isMotionReduced: boolean;
}

const SWIPE_THRESHOLD_PX = 36;
const AUTO_ROTATE_MS = 3400;

export function Hero({
  onNavigate,
  onViewMascot,
  isMascotModalOpen,
  isMotionReduced,
}: HeroProps) {
  // Featured Hero Trio: 0 = Black Gorilla (Main), 1 = Grey Gorilla (Second), 2 = Playful Panda
  const featuredTrio = MASCOT_GALLERY_SLOTS.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loopDirection, setLoopDirection] = useState<1 | -1>(1);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const isDraggingRef = useRef(false);
  const didSwipeRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);

  const count = featuredTrio.length;

  const stepIndex = (delta: 1 | -1) => {
    setActiveIndex((prev) => (prev + delta + count) % count);
  };

  // Continuous moving loop bringing each of the 3 mascots one by one to center & big
  useEffect(() => {
    if (isMascotModalOpen || isMotionReduced) return;

    const timer = window.setInterval(() => {
      if (!isDraggingRef.current) {
        setActiveIndex((prev) => (prev + loopDirection + count) % count);
      }
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [count, isMascotModalOpen, isMotionReduced, loopDirection]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    isDraggingRef.current = true;
    didSwipeRef.current = false;
    pointerIdRef.current = event.pointerId;
    startXRef.current = event.clientX;
    setDragOffsetX(0);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerIdRef.current !== event.pointerId) return;
    const deltaX = event.clientX - startXRef.current;

    if (!didSwipeRef.current && Math.abs(deltaX) > 10) {
      didSwipeRef.current = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if unavailable
      }
    }

    if (didSwipeRef.current) {
      setDragOffsetX(Math.max(-90, Math.min(90, deltaX * 0.45)));
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerIdRef.current !== event.pointerId) return;

    const totalDeltaX = event.clientX - startXRef.current;

    if (Math.abs(totalDeltaX) >= SWIPE_THRESHOLD_PX) {
      if (totalDeltaX > 0) {
        // Swiped right -> bring the LEFT mascot to center and continue loop in that direction
        setLoopDirection(-1);
        stepIndex(-1);
      } else {
        // Swiped left -> bring the RIGHT mascot to center and continue loop in that direction
        setLoopDirection(1);
        stepIndex(1);
      }
    }

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    isDraggingRef.current = false;
    pointerIdRef.current = null;
    setDragOffsetX(0);

    window.setTimeout(() => {
      didSwipeRef.current = false;
    }, 0);
  };

  const handleMascotClick = (slotIndex: number, mascot: MascotPreviewSlot) => {
    if (didSwipeRef.current) return;

    if (slotIndex === activeIndex) {
      onViewMascot(mascot);
      return;
    }

    const relative = (slotIndex - activeIndex + count) % count;
    if (relative === 1) {
      setLoopDirection(1);
      setActiveIndex(slotIndex);
    } else {
      setLoopDirection(-1);
      setActiveIndex(slotIndex);
    }
  };

  const handleAction = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[84vh] flex-col justify-center overflow-x-clip bg-gradient-to-b from-[#0E041E] via-[#170636] to-[#0B0418] text-white sm:min-h-[88vh] midnight:from-[#05060A] midnight:via-[#070910] midnight:to-[#05060A]"
    >
      {/* Lightweight GPU-Free Volumetric Spotlights (Pure Radial Gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 46% 36% at 50% 56%, rgba(249,115,22,0.22) 0%, transparent 72%), radial-gradient(ellipse 34% 30% at 20% 34%, rgba(34,211,238,0.14) 0%, transparent 70%), radial-gradient(ellipse 34% 30% at 80% 74%, rgba(34,211,238,0.14) 0%, transparent 70%)',
        }}
      />

      {/* Centered Hero Content + 20% Larger 3D Mascot Moving Loop (Mobile, Tablet & Desktop) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-10 pt-5 text-center sm:px-6 sm:pb-14 sm:pt-7 lg:px-8 lg:pb-14 lg:pt-8">
        <p className="relative z-30 text-xs font-semibold tracking-wide text-[#FACC15] sm:text-sm midnight:text-[#22D3EE]">
          {BRAND.tagline}
        </p>

        <h1
          id="hero-heading"
          className="relative z-30 mt-2 max-w-3xl font-display text-[clamp(2.1rem,4.6vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
        >
          {HERO_CONTENT.heading}
        </h1>

        {/* Centered 3D Mascot Moving Loop Stage (+20% Larger & Tuned for Mobile / Tablet / Desktop) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured 3D mascot showcase — slide left or right to bring any mascot to the center"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="hero-stage-vars relative z-20 mt-10 flex h-[385px] w-full max-w-5xl cursor-grab items-center justify-center select-none touch-pan-y active:cursor-grabbing sm:mt-12 sm:h-[490px] lg:mt-14 lg:h-[550px]"
        >
          {/* Luminous Stage Floor Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-1/2 h-11 w-64 -translate-x-1/2 rounded-full border border-[#FACC15]/30 bg-[#F97316]/25 blur-md sm:w-80 lg:w-96 midnight:border-[#22D3EE]/35 midnight:bg-[#22D3EE]/18"
          />

          {featuredTrio.map((mascot, index) => {
            // Relative position among 3 mascots: 0 = Center (BIG), 1 = Right flank, 2 = Left flank
            const rel = (index - activeIndex + count) % count;
            const isCenter = rel === 0;
            const isRight = rel === 1;

            const flankDirection = isCenter ? 0 : isRight ? 1 : -1;
            const scale = isCenter ? 1.14 : 0.72;
            const translateY = isCenter ? -6 : 22;
            const opacity = isCenter ? 1 : 0.58;
            const zIndex = isCenter ? 30 : 15;

            return (
              <button
                key={mascot.id}
                type="button"
                onClick={() => handleMascotClick(index, mascot)}
                aria-label={
                  isCenter
                    ? `View ${mascot.name} details`
                    : `Bring ${mascot.name} to center`
                }
                style={{
                  transform: `translate3d(calc(var(--hero-flank-x) * ${flankDirection} + ${dragOffsetX}px), ${translateY}px, 0) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className="absolute bottom-3 left-1/2 -ml-[138px] h-[330px] w-[276px] origin-bottom transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] sm:-ml-[174px] sm:h-[420px] sm:w-[348px] lg:-ml-[198px] lg:h-[476px] lg:w-[396px]"
              >
                <MascotArtwork
                  slot={mascot}
                  size="hero-bg"
                  isDancing={isCenter && !isMascotModalOpen && !isMotionReduced}
                  priority
                  isActive={isCenter}
                />
              </button>
            );
          })}
        </div>

        {/* Single Primary Action: Plan Your Event */}
        <div className="mt-5 flex flex-col items-center sm:mt-6">
          <a
            href="#contact"
            onClick={(e) => handleAction(e, '#contact')}
            className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#EA580C] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#EA580C]/30 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:text-base midnight:focus-visible:outline-[#22D3EE]"
          >
            <span>{HERO_CONTENT.secondaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <p className="mt-4 text-xs text-white/65 midnight:text-[#64748B]">
            {BRAND.location}
          </p>
        </div>
      </div>
    </section>
  );
}
