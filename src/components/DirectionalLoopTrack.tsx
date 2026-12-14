import { ReactNode, useEffect, useRef, useState } from 'react';

interface DirectionalLoopTrackProps {
  children: ReactNode;
  /** -1 moves cards leftward (right-to-left); +1 moves cards rightward (left-to-right). */
  initialDirection?: -1 | 1;
  /** Pixels per second of continuous loop flow. */
  speed?: number;
  /** Number of visual copies rendered to guarantee seamless infinite wrapping on wide viewports. */
  copies?: number;
  /** Accessible label describing the interactive scrolling showcase. */
  ariaLabel: string;
}

const DRAG_THRESHOLD_PX = 8;

export function DirectionalLoopTrack({
  children,
  initialDirection = -1,
  speed = 46,
  copies = 2,
  ariaLabel,
}: DirectionalLoopTrackProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSegmentRef = useRef<HTMLDivElement | null>(null);

  const offsetRef = useRef<number>(0);
  const directionRef = useRef<-1 | 1>(initialDirection);
  const segmentWidthRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const hasDraggedRef = useRef<boolean>(false);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef<number>(0);
  const lastXRef = useRef<number>(0);
  const dragVelocityDirRef = useRef<-1 | 1>(initialDirection);

  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [isInView, setIsInView] = useState(true);

  // Only animate while visible in/near viewport to save CPU and battery
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '140px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep segment width accurately measured across resizes / filter changes
  useEffect(() => {
    const segmentEl = firstSegmentRef.current;
    if (!segmentEl) return;

    const updateWidth = () => {
      const nextWidth = segmentEl.offsetWidth;
      if (nextWidth > 0) {
        segmentWidthRef.current = nextWidth;
        // Normalize offset inside [-nextWidth, 0]
        let o = offsetRef.current % nextWidth;
        if (o > 0) o -= nextWidth;
        offsetRef.current = o;
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(segmentEl);
    return () => observer.disconnect();
  }, [children, copies]);

  // Continuous GPU-accelerated rAF loop — runs only while in view; never stops on hover; reverses direction on swipe
  useEffect(() => {
    if (!isInView) return;

    let rafId = 0;
    let lastTime = performance.now();

    const prefersReducedMq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const segmentWidth = segmentWidthRef.current;
      const isUserPaused =
        document.documentElement.dataset.motion === 'reduced' ||
        Boolean(prefersReducedMq?.matches);

      if (segmentWidth > 0) {
        if (!isDraggingRef.current && !isUserPaused) {
          offsetRef.current += directionRef.current * speed * dt;
        }

        // Wrap seamlessly within [-segmentWidth, 0]
        while (offsetRef.current <= -segmentWidth) {
          offsetRef.current += segmentWidth;
        }
        while (offsetRef.current > 0) {
          offsetRef.current -= segmentWidth;
        }

        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [speed, isInView]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    pointerIdRef.current = event.pointerId;
    startXRef.current = event.clientX;
    lastXRef.current = event.clientX;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerIdRef.current !== event.pointerId) return;

    const deltaFromStart = event.clientX - startXRef.current;
    const stepDelta = event.clientX - lastXRef.current;
    lastXRef.current = event.clientX;

    if (!hasDraggedRef.current && Math.abs(deltaFromStart) >= DRAG_THRESHOLD_PX) {
      hasDraggedRef.current = true;
      setIsDraggingUI(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    if (hasDraggedRef.current) {
      offsetRef.current += stepDelta;
      if (Math.abs(stepDelta) > 0.5) {
        const nextDir: -1 | 1 = stepDelta > 0 ? 1 : -1;
        dragVelocityDirRef.current = nextDir;
        directionRef.current = nextDir;
      }
    }
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerIdRef.current !== event.pointerId) return;

    if (hasDraggedRef.current) {
      directionRef.current = dragVelocityDirRef.current;
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }

    isDraggingRef.current = false;
    pointerIdRef.current = null;
    setIsDraggingUI(false);

    // Clear click-suppress flag after current click cycle
    window.setTimeout(() => {
      hasDraggedRef.current = false;
    }, 0);
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (hasDraggedRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 4) {
      // Horizontal swipe/trackpad scroll steers the continuous flow direction
      directionRef.current = event.deltaX > 0 ? -1 : 1;
    }
  };

  const copyIndices = Array.from({ length: Math.max(2, copies) }, (_, i) => i);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onClickCapture={handleClickCapture}
      onWheel={handleWheel}
      className={`flow-marquee-mask relative w-full overflow-hidden py-4 select-none touch-pan-y ${
        isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
      >
        {copyIndices.map((copyIndex) => (
          <div
            key={copyIndex}
            ref={copyIndex === 0 ? firstSegmentRef : undefined}
            aria-hidden={copyIndex > 0 || undefined}
            className="flex shrink-0 gap-6 pr-6"
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
