import type { CSSProperties } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Compass,
  Database,
  Layers,
  MessageSquareText,
} from 'lucide-react';
import {
  FLOATING_HERO_CARDS,
  HERO_OVERVIEW_CELLS,
  PROFILE,
} from '../data/portfolioData';

interface HeroSectionProps {
  onExploreWork: () => void;
  onGetInTouch: () => void;
  onOpenResume: () => void;
}

const FLOATING_ICON_MAP = {
  pos: Compass,
  crm: Database,
  voc: MessageSquareText,
  gtm: Layers,
  ai: Bot,
  revops: BarChart3,
} as const;

const FLOATING_TONE_MAP = {
  blue: 'bg-[#F3F6FB] text-[#163B5B] border-[#3569F6]/15',
  mint: 'bg-[#EFF8F7] text-[#0F766E] border-[#20B6B0]/20',
  warm: 'bg-[#FFF7F3] text-[#B45309] border-[#D94E0F]/15',
} as const;

export function HeroSection({
  onExploreWork,
  onGetInTouch,
  onOpenResume,
}: HeroSectionProps) {
  const leftCards = FLOATING_HERO_CARDS.filter((card) => card.side === 'left');
  const rightCards = FLOATING_HERO_CARDS.filter((card) => card.side === 'right');

  return (
    <section
      id="top"
      className="clay-hero-grid relative border-b border-black/[0.06] pt-8 pb-12 sm:pt-10 sm:pb-16"
    >
      <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6">
        {/* Upper Hero Block (Floating Badges Scoped Strictly Above Bento Strip) */}
        <div className="relative">
          {/* Desktop Floating Discipline Badges (Left & Right) */}
          <div aria-hidden="true" className="pointer-events-none hidden xl:block">
            {leftCards.map((card, index) => {
              const Icon = FLOATING_ICON_MAP[card.id as keyof typeof FLOATING_ICON_MAP];
              const leftTops = ['10%', '48%', '82%'];
              return (
                <div
                  key={card.id}
                  style={
                    {
                      top: leftTops[index] ?? card.top,
                      left: index === 1 ? '0.5rem' : '1.75rem',
                      '--float-rotate': card.rotate,
                    } as CSSProperties
                  }
                  className={`${card.anim} ge-card-shadow absolute flex items-center gap-2.5 rounded-2xl border bg-white px-3.5 py-2.5 ${FLOATING_TONE_MAP[card.tone]}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-xs font-medium text-[#111827] whitespace-nowrap">
                    {card.label}
                  </span>
                </div>
              );
            })}

            {rightCards.map((card, index) => {
              const Icon = FLOATING_ICON_MAP[card.id as keyof typeof FLOATING_ICON_MAP];
              const rightTops = ['14%', '50%', '84%'];
              return (
                <div
                  key={card.id}
                  style={
                    {
                      top: rightTops[index] ?? card.top,
                      right: index === 1 ? '0.5rem' : '1.75rem',
                      '--float-rotate': card.rotate,
                    } as CSSProperties
                  }
                  className={`${card.anim} ge-card-shadow absolute flex items-center gap-2.5 rounded-2xl border bg-white px-3.5 py-2.5 ${FLOATING_TONE_MAP[card.tone]}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-xs font-medium text-[#111827] whitespace-nowrap">
                    {card.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Centered Editorial Hero Content */}
          <div className="mx-auto max-w-3xl text-center">
            {/* Personal Portrait Avatar + Breadcrumb */}
            <div className="flex flex-col items-center">
              <div className="ge-card-shadow h-16 w-16 overflow-hidden rounded-full border-2 border-white bg-white ring-1 ring-black/[0.08] sm:h-[72px] sm:w-[72px]">
                <img
                  src={PROFILE.photoUrl}
                  alt={`${PROFILE.name} — ${PROFILE.role}`}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <nav aria-label="Breadcrumb" className="mt-3 text-xs font-medium text-[#5B6675]">
                <span>{PROFILE.name}</span>
                <span className="mx-2 text-[#9CA3AF]" aria-hidden="true">
                  /
                </span>
                <span>GTM Engineering &amp; Technical Product Marketing</span>
              </nav>
            </div>

            {/* Two Distinct Key Tags Above H1 */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-[#EEF4FF] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
                {PROFILE.role}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#EFF8F7] px-3.5 py-1 text-xs font-semibold text-[#0F766E]">
                Armenia · UTC+4 · International Remote
              </span>
            </div>

            {/* Crisp ExtraBold H1 */}
            <h1 className="mt-5 text-[1.95rem] leading-[1.18] font-extrabold text-[#111827] sm:text-[2.65rem] lg:text-[3rem]">
              {PROFILE.headline}
            </h1>

            {/* Concise 2-Line Subtitle */}
            <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.7] text-[#4B5563] sm:text-lg">
              {PROFILE.intro}
            </p>

            {/* Capsule CTA Row */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onExploreWork}
                className="ge-cta-shadow inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#D94E0F] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#B83D08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163B5B]"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onGetInTouch}
                className="inline-flex items-center whitespace-nowrap rounded-full border border-[#163B5B]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#163B5B] transition-colors hover:bg-[#163B5B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6]"
              >
                Get in Touch
              </button>
            </div>

            <div className="mt-3.5">
              <button
                type="button"
                onClick={onOpenResume}
                className="text-xs font-semibold text-[#4B5563] underline decoration-[#163B5B]/25 underline-offset-4 transition-colors hover:text-[#111827] hover:decoration-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3569F6]"
              >
                View &amp; Download Resume Summary
              </button>
            </div>
          </div>
        </div>

        {/* 6-Column Overview Bento Strip */}
        <div
          aria-label="Verified overview metrics"
          className="ge-card-shadow mt-10 overflow-hidden rounded-3xl border border-black/[0.08] bg-white"
        >
          <dl className="grid grid-cols-2 divide-y divide-black/[0.06] sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0 lg:divide-x">
            {HERO_OVERVIEW_CELLS.map((cell) => (
              <div key={cell.label} className="px-4 py-5 text-center sm:px-5">
                <dd className="text-xl font-extrabold text-[#111827] tabular-nums sm:text-2xl">
                  {cell.value}
                </dd>
                <dt className="mt-1 text-xs font-bold text-[#263747]">{cell.label}</dt>
                <p className="mt-0.5 text-[11px] text-[#5B6675]">{cell.sub}</p>
              </div>
            ))}
          </dl>

          {/* Sand Bottom Key-Facts Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-black/[0.06] bg-[#F6F5F0] px-5 py-3 text-xs font-medium text-[#4B5563]">
            <span>MSc Electrical Engineering + MBA</span>
            <span className="hidden text-black/20 sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Ex-Founder &amp; B2B Product Marketer</span>
            <span className="hidden text-black/20 sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Human-in-the-Loop AI &amp; CRM Workflows</span>
            <span className="hidden text-black/20 sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Full-Time or Focused Fractional Sprints</span>
          </div>
        </div>
      </div>
    </section>
  );
}
