import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  CONVERSATION_TOPICS,
  PROFILE,
  type ConversationTopic,
} from '../data/portfolioData';
import { buildTopicMailtoUrl } from '../utils/portfolioLogic';

export function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState<ConversationTopic>('Full-time opportunity');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      {/* Final CTA Section on Pure White with Centered .clay-hero-grid Card */}
      <section id="contact" aria-labelledby="contact-heading" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6">
          <div className="clay-hero-grid ge-card-shadow rounded-[32px] border border-black/[0.08] px-6 py-12 text-center sm:px-10 sm:py-16">
            <p className="text-sm font-semibold text-[#3569F6]">Contact</p>
            <h2
              id="contact-heading"
              className="mx-auto mt-2 max-w-3xl text-2xl font-extrabold text-[#111827] sm:text-4xl"
            >
              Have a product, GTM, or growth challenge to solve?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.7] text-[#4B5563]">
              I&apos;m interested in conversations with B2B SaaS and AI teams looking for a
              combination of product marketing, GTM engineering, and practical AI workflow
              execution.
            </p>

            {/* Linear 3-Step Next Action Indicator */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-[#263747]">
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-black/[0.08]">
                <span className="font-mono text-[#3569F6]">1.</span> Choose topic
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#5B6675]" aria-hidden="true" />
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-black/[0.08]">
                <span className="font-mono text-[#3569F6]">2.</span> Send direct note
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#5B6675]" aria-hidden="true" />
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-black/[0.08]">
                <span className="font-mono text-[#3569F6]">3.</span> 15-min intro call
              </span>
            </div>

            {/* Topic Radio Selector */}
            <div className="mt-8">
              <p className="text-xs font-semibold text-[#5B6675]">Topic for your note</p>
              <div
                role="radiogroup"
                aria-label="Conversation topic"
                className="mt-3 flex flex-wrap items-center justify-center gap-2"
              >
                {CONVERSATION_TOPICS.map((topic) => {
                  const isSelected = topic === selectedTopic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedTopic(topic)}
                      className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6] ${
                        isSelected
                          ? 'border-[#163B5B] bg-[#163B5B] text-white'
                          : 'border-black/[0.08] bg-white text-[#263747] hover:border-[#163B5B]/40'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Brick Orange CTA + Copy Email */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={buildTopicMailtoUrl(selectedTopic)}
                className="ge-cta-shadow inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#D94E0F] px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#B83D08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163B5B]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Let&apos;s Talk</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy Farshad Arab email address"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#163B5B]/20 bg-white px-6 py-3.5 font-mono text-xs font-semibold text-[#163B5B] transition-colors hover:border-[#163B5B] hover:bg-[#F3F6FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                    <span className="text-[#0F766E]">Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Verified Social Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-[#163B5B]">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D94E0F]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.xUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D94E0F]"
              >
                <span>X ({PROFILE.xHandle})</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Charcoal-Navy Footer #111827 */}
      <footer className="bg-[#111827] pt-10 pb-24 text-white lg:pb-10">
        <div className="mx-auto flex max-w-[1340px] flex-col justify-between gap-4 px-4 text-xs text-white/75 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-sm font-extrabold text-white">{PROFILE.name}</p>
            <p className="mt-1">{PROFILE.locationLine}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#8CF0EB]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.xUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#8CF0EB]"
            >
              X ({PROFILE.xHandle})
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono transition-colors hover:text-[#FDBA74]"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Compact Sticky Mobile Bottom Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-black/[0.08] bg-white/95 px-4 py-1.5 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={PROFILE.photoUrl}
              alt=""
              aria-hidden="true"
              className="h-8 w-8 shrink-0 rounded-full object-cover object-[50%_18%] ring-1 ring-black/[0.1]"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-xs font-extrabold text-[#111827]">{PROFILE.name}</p>
              <p className="truncate text-[11px] text-[#5B6675]">GTM Engineer · Technical PMM</p>
            </div>
          </div>
          <a
            href={buildTopicMailtoUrl(selectedTopic)}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D94E0F] px-4 py-1.5 text-xs font-bold text-white"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
