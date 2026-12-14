import { BOOKING_STEPS } from '../data/siteContent';

export function BookingSteps() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="booking-steps-heading"
      className="cv-auto bg-[#F8F6FC] py-16 sm:py-20 midnight:bg-[#0A0D14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
            How Booking Works
          </p>
          <h2
            id="booking-steps-heading"
            className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#1C0D38] [text-wrap:balance] sm:text-4xl midnight:text-white"
          >
            Three simple steps to celebrate.
          </h2>
        </div>

        {/* Sequential Energy Beam Track + Staggered Wave Flow */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-10 hidden h-px overflow-hidden bg-[#240B4F]/12 md:block midnight:bg-white/12"
          >
            <div className="flow-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#EA580C] to-transparent midnight:via-[#22D3EE]" />
          </div>

          <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
            {BOOKING_STEPS.map((step, index) => (
              <li
                key={step.number}
                style={{ animationDelay: `${index * 2.1}s` }}
                className="flow-step-card rounded-2xl border border-[#240B4F]/10 bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#EA580C]/40 midnight:border-white/10 midnight:bg-[#10141F] midnight:hover:border-[#22D3EE]/45"
              >
                <span className="font-display text-2xl font-extrabold tabular-nums text-[#EA580C] midnight:text-[#22D3EE]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#1C0D38] midnight:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52436E] midnight:text-[#A8B3C7]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
