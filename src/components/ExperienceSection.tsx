import { CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-black/[0.06] bg-[#F7F5F0] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold text-[#3569F6]">Track Record</p>
          <h2
            id="experience-heading"
            className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-4xl"
          >
            Experience across product marketing, RevOps, and founding roles.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-[1.7] text-[#4B5563]">
            Verified commercial outcomes spanning multi-market launches, analytics automation, and
            founder-led B2B growth.
          </p>
        </div>

        <ol className="mt-10 space-y-5">
          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className="ge-card-shadow grid grid-cols-1 gap-5 rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold text-[#3569F6] tabular-nums">
                  {item.period}
                </p>
                <h3 className="mt-1.5 text-xl font-extrabold text-[#111827]">
                  {item.organization}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#163B5B]">{item.role}</p>
              </div>

              <div className="border-t border-black/[0.06] pt-4 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {item.summary && (
                  <p className="text-sm font-medium leading-relaxed text-[#263747]">
                    {item.summary}
                  </p>
                )}
                <ul
                  className={`space-y-2 text-sm leading-relaxed text-[#374151] ${
                    item.summary ? 'mt-3' : ''
                  }`}
                >
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#20B6B0]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
