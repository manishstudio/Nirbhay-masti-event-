import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="cv-auto bg-white py-16 sm:py-20 midnight:bg-[#0A0D14]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#1C0D38] [text-wrap:balance] sm:text-4xl midnight:text-white"
          >
            Common questions.
          </h2>
        </div>

        {/* Ambient Gliding Accent Hairline */}
        <div
          aria-hidden="true"
          className="relative mt-8 h-px w-full overflow-hidden bg-[#240B4F]/12 midnight:bg-white/10"
        >
          <div className="flow-divider-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#EA580C] to-transparent midnight:via-[#22D3EE]" />
        </div>

        <div className="divide-y divide-[#240B4F]/10 border-b border-[#240B4F]/10 midnight:divide-white/10 midnight:border-white/10">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-11 w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] midnight:focus-visible:outline-[#22D3EE]"
                >
                  <span className="font-display text-base font-bold text-[#1C0D38] sm:text-lg midnight:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#EA580C] transition-transform duration-200 midnight:text-[#22D3EE] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="mt-2.5 pr-8 text-sm leading-relaxed text-[#52436E] sm:text-base midnight:text-[#A8B3C7]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
