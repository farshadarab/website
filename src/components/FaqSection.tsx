import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-black/[0.06] bg-[#FAF9F6] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#3569F6]">FAQ</p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-4xl"
          >
            Common questions from founders and hiring teams.
          </h2>
        </div>

        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-[#FAF9F6]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3569F6] sm:px-6"
                >
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-mono text-sm font-bold text-[#3569F6] tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-sm font-bold text-[#111827] sm:text-base">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#5B6675] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#163B5B]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="border-t border-black/[0.06] px-5 pt-4 pb-5 text-sm leading-[1.75] text-[#4B5563] sm:px-6 sm:pl-14"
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
