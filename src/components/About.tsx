import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/siteContent';

interface AboutProps {
  onOpenLearnMore: () => void;
}

export function About({ onOpenLearnMore }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#240B4F] py-16 text-white sm:py-20 midnight:border-y midnight:border-white/10 midnight:bg-[#05060A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Concise Story + Learn More Multi-Page Trigger */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-[0.01em] text-[#FACC15] midnight:text-[#22D3EE]">
              {ABOUT_CONTENT.kicker}
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-white [text-wrap:balance] sm:text-4xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed tracking-[0.01em] text-[#E9D5FF] midnight:text-[#CBD5E1]">
              {ABOUT_CONTENT.shortSummary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenLearnMore}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FACC15] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] midnight:border-[#22D3EE]/40 midnight:bg-[#10141F] midnight:hover:border-[#22D3EE] midnight:hover:text-[#22D3EE]"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="text-xs tracking-[0.01em] text-[#FDE68A] sm:text-sm midnight:text-[#94A3B8]">
                <span className="font-semibold text-[#FACC15] midnight:text-[#F97316]">
                  {BRAND.tagline}
                </span>
                <span aria-hidden="true" className="mx-2 text-white/35">
                  ·
                </span>
                <span>Kosi Kalan, Mathura</span>
              </p>
            </div>
          </div>

          {/* Who We Serve Highlights */}
          <div className="flex flex-col justify-center gap-3.5 lg:col-span-5">
            {ABOUT_CONTENT.audiences.map((audience, index) => (
              <div
                key={audience.title}
                style={{ animationDelay: `${index * 1.3}s` }}
                className={`${
                  index % 2 === 0 ? 'flow-about-item' : 'flow-about-item-alt'
                } rounded-2xl border border-white/14 bg-white/[0.06] px-6 py-4 backdrop-blur-xs transition-colors duration-200 hover:border-[#FACC15]/45 midnight:border-white/10 midnight:bg-[#10141F] midnight:hover:border-[#22D3EE]/40`}
              >
                <h3 className="font-display text-base font-bold tracking-[0.01em] text-[#FACC15] midnight:text-[#22D3EE]">
                  {audience.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed tracking-[0.01em] text-white/85 midnight:text-[#A8B3C7]">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
