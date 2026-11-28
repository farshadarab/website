import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onJumpContact: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Selected Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function Navbar({ onOpenResume, onJumpContact }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#FAF9F6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1340px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px]">
        {/* Left: Clean Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3569F6]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#163B5B] font-mono text-xs font-medium text-white">
            {PROFILE.monogram}
          </span>
          <span className="text-base font-extrabold tracking-tight">{PROFILE.name}</span>
        </a>

        {/* Center: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-semibold text-[#263747] transition-colors hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3569F6]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="shrink-0 whitespace-nowrap text-sm font-semibold text-[#163B5B] underline decoration-[#163B5B]/30 underline-offset-4 transition-colors hover:decoration-[#163B5B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3569F6]"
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
