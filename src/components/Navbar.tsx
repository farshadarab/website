import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onJumpContact: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Selected Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#experience', label: 'Experience' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function Navbar({ onOpenResume, onJumpContact }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#FAF9F6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1340px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px]">
        {/* Left: Editorial Portrait Brand Lockup */}
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3569F6]"
        >
          <span className="relative inline-flex h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white p-[1.5px] ring-1 ring-[#163B5B]/20 shadow-xs transition-transform group-hover:scale-[1.03] sm:h-10 sm:w-10">
            <img
              src={PROFILE.photoUrl}
              alt={PROFILE.name}
              className="h-full w-full rounded-full object-cover object-[50%_18%]"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-extrabold tracking-tight text-[#111827]">
              {PROFILE.name}
            </span>
            <span className="hidden text-[11px] font-medium text-[#5B6675] sm:block">
              GTM Engineer · Technical PMM
            </span>
          </span>
        </a>

        {/* Center: Header Style One — Crisp White Frosted Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-black/[0.07] bg-white/90 px-2 py-1.5 shadow-[0_2px_10px_rgba(17,24,39,0.04)] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-[#263747] transition-colors hover:bg-[#FAF9F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6]"
            >
              {link.label}
            </a>
          ))}
          <span className="mx-1 h-4 w-px bg-black/[0.08]" aria-hidden="true" />
          <button
            type="button"
            onClick={onOpenResume}
            className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-[#163B5B] transition-colors hover:bg-[#F3F6FB] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6]"
          >
            Resume
          </button>
        </nav>

        {/* Right: Single Primary Brick Orange Capsule CTA + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onJumpContact}
            className="ge-cta-shadow hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#D94E0F] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B83D08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163B5B] sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111827] transition-colors hover:bg-[#F3F6FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-black/[0.06] bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#FAF9F6]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#163B5B] hover:bg-[#F3F6FB]"
            >
              Resume Summary
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJumpContact();
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D94E0F] px-5 py-3 text-sm font-bold text-white"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
