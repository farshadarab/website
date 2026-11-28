import { ArrowRight, Award, GraduationCap } from 'lucide-react';
import { PROFILE, RECOMMENDATIONS } from '../data/portfolioData';

interface AboutSectionProps {
  onJumpContact: () => void;
}

export function AboutSection({ onJumpContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-black/[0.06] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Personal Narrative + Education & Mentorship Cards */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#3569F6]">About &amp; Credibility</p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-4xl"
            >
              Engineering foundation, founder execution, commercial focus.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.75] text-[#374151]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'font-semibold text-[#111827]' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Education (Soft Blue) + Mentorship (Mint) */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-black/[0.06] bg-[#F3F6FB] p-5">
                <div className="flex items-center gap-2.5 text-[#163B5B]">
                  <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-extrabold">Education</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {PROFILE.education.map((edu) => (
                    <li
                      key={`${edu.degree}-${edu.institution}`}
                      className="rounded-2xl bg-white px-3.5 py-2.5"
                    >
                      <p className="font-bold text-[#111827]">{edu.degree}</p>
                      <p className="mt-0.5 text-xs text-[#5B6675]">{edu.institution}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-[#20B6B0]/25 bg-[#EFF8F7] p-5">
                <div>
                  <div className="flex items-center gap-2.5 text-[#0F766E]">
                    <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h3 className="text-base font-extrabold">Mentorship Recognition</h3>
                  </div>
                  <p className="mt-4 text-xl font-extrabold text-[#111827]">
                    {PROFILE.mentorship.recognition}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0F766E] tabular-nums">
                    {PROFILE.mentorship.detail}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#20B6B0]/20 pt-3.5 text-xs leading-relaxed text-[#263747]">
                  Advising product marketers, founders, and international career builders on
                  positioning, go-to-market systems, and structured growth execution.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Framed Editorial Portrait Card */}
          <div className="lg:col-span-5">
            <figure className="ge-card-shadow overflow-hidden rounded-3xl border border-black/[0.08] bg-[#FAF9F6] p-3">
              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={PROFILE.photoUrl}
                  alt={`${PROFILE.name}, ${PROFILE.role}`}
                  className="aspect-square w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-2 pt-3.5 pb-1">
                <div>
                  <p className="text-sm font-extrabold text-[#111827]">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs text-[#5B6675]">
                    GTM Engineer &amp; Technical PMM
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#163B5B] border border-black/[0.07]">
                  Armenia · UTC+4
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Selected Verified Recommendations */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {RECOMMENDATIONS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-[#FAF9F6] p-6 sm:p-7"
            >
              <blockquote className="text-sm leading-[1.75] text-[#263747] sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-black/[0.06] pt-4">
                <p className="text-sm font-bold text-[#111827]">{item.author}</p>
                <p className="mt-0.5 text-xs text-[#5B6675]">{item.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Dark Navy Highlight Banner (Dual Engagement Path) */}
        <div className="mt-12 rounded-[28px] bg-gradient-to-br from-[#0F2740] via-[#163B5B] to-[#1A456A] px-6 py-10 text-center text-white sm:px-10 sm:py-12">
          <p className="text-xs font-bold tracking-wide text-[#8CF0EB]">
            FULL-TIME ROLES &amp; FRACTIONAL GTM SPRINTS
          </p>
          <h3 className="mx-auto mt-3 max-w-3xl text-2xl font-extrabold text-white sm:text-3xl">
            Hiring a Technical PMM / GTM Engineer—or need a focused AI workflow sprint?
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Available for <span className="font-semibold text-[#FDBA74]">Global Remote</span>{' '}
            leadership roles or{' '}
            <span className="font-semibold text-[#8CF0EB]">Fractional / Agency</span> delivery
            across positioning, VoC intelligence, and CRM enrichment systems.
          </p>
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onJumpContact}
              className="ge-cta-shadow inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#D94E0F] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#B83D08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
