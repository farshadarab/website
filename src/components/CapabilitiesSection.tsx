import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  CAPABILITY_GROUPS,
  FIT_COMPARISON,
  TOOLING_TIERS,
  WORK_PROCESS_STEPS,
} from '../data/portfolioData';

export function CapabilitiesSection() {
  return (
    <>
      {/* Capabilities + Two-Tier Tooling on Alabaster #FAF9F6 */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="border-b border-black/[0.06] bg-[#FAF9F6] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold text-[#3569F6]">Capabilities</p>
            <h2
              id="capabilities-heading"
              className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-4xl"
            >
              What I bring to a B2B SaaS or AI team.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-[1.7] text-[#4B5563]">
              Three connected disciplines—positioning, workflow engineering, and customer
              intelligence—backed by transparent technical depth.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {CAPABILITY_GROUPS.map((group, idx) => (
              <article
                key={group.id}
                className="ge-card-shadow flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-7"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#3569F6] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-[#111827]">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{group.summary}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-black/[0.06] pt-5 text-sm text-[#263747]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#20B6B0]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Soft Blue Tooling Proficiency Strip */}
          <div className="mt-8 rounded-3xl border border-black/[0.06] bg-[#F3F6FB] p-6 sm:p-7">
            <p className="text-sm font-bold text-[#163B5B]">Tools &amp; Technical Familiarity</p>
            <div className="mt-3 grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs font-bold text-[#0F766E]">
                  {TOOLING_TIERS.handsOn.label}
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#263747]">
                  {TOOLING_TIERS.handsOn.tools.join(' · ')}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs font-bold text-[#163B5B]">
                  {TOOLING_TIERS.workingFamiliarity.label}
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#263747]">
                  {TOOLING_TIERS.workingFamiliarity.tools.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Fit / Not a Fit + 5-Step Process on Pure White #FFFFFF */}
      <section
        aria-labelledby="fit-process-heading"
        className="border-b border-black/[0.06] bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold text-[#3569F6]">Alignment &amp; Process</p>
            <h2
              id="fit-process-heading"
              className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-4xl"
            >
              Where I add the most value—and how engagements run.
            </h2>
          </div>

          {/* 2-Column Fit Comparison: Mint vs White/Amber */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#20B6B0]/25 bg-[#EFF8F7] p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-[#0F766E] sm:text-xl">
                Strong fit if you need
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#263747]">
                {FIT_COMPARISON.goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#20B6B0]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-[#B45309] sm:text-xl">
                Probably not the right fit if
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#374151]">
                {FIT_COMPARISON.notFit.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5-Step Numbered Process */}
          <div className="mt-12">
            <h3 className="text-lg font-extrabold text-[#111827] sm:text-xl">
              How I approach GTM execution (5 stages)
            </h3>
            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WORK_PROCESS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="rounded-3xl border border-black/[0.08] bg-[#FAF9F6] p-5"
                >
                  <p className="font-mono text-sm font-bold text-[#3569F6] tabular-nums">
                    {item.step}
                  </p>
                  <h4 className="mt-2.5 text-base font-bold text-[#111827]">{item.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
