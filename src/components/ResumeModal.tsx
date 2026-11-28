import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EXPERIENCE, IMPACT_METRICS, PROFILE, TOOLING_TIERS } from '../data/portfolioData';
import { generateResumeText } from '../utils/portfolioLogic';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const content = generateResumeText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Farshad-Arab-Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-dialog-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111827]/55 backdrop-blur-xs sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="ge-modal-shadow flex max-h-[85vh] w-full flex-col overflow-hidden rounded-t-3xl bg-[#FAF9F6] sm:max-w-[780px] sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Sticky Deep Navy Header */}
        <div className="flex items-start justify-between gap-4 bg-[#163B5B] px-6 py-5 text-white">
          <div>
            <p className="text-xs font-semibold text-[#8CF0EB]">Executive Resume Summary</p>
            <h2 id="resume-dialog-title" className="mt-1 text-xl font-extrabold text-white">
              {PROFILE.name} — {PROFILE.role}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6 text-sm text-[#263747]">
          <div className="rounded-2xl border border-black/[0.06] bg-white p-5">
            <p className="font-mono text-xs text-[#5B6675]">
              {PROFILE.email} · {PROFILE.locationLine}
            </p>
            <p className="mt-2.5 leading-relaxed text-[#374151]">{PROFILE.intro}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-black/[0.06] pt-4 sm:grid-cols-4">
              {IMPACT_METRICS.map((m) => (
                <div key={m.label}>
                  <p className="text-lg font-extrabold text-[#111827] tabular-nums">{m.value}</p>
                  <p className="text-[11px] leading-snug text-[#5B6675]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.06] bg-white p-5">
            <h3 className="text-xs font-bold text-[#3569F6]">Experience</h3>
            <div className="mt-3 space-y-3.5">
              {EXPERIENCE.map((item) => (
                <div key={item.id} className="border-b border-black/[0.06] pb-3 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-[#111827]">
                      {item.role} — {item.organization}
                    </p>
                    <p className="font-mono text-xs text-[#3569F6] tabular-nums">{item.period}</p>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    {item.highlights.join(' ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#F3F6FB] p-4">
              <h3 className="text-xs font-bold text-[#163B5B]">Education</h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[#263747]">
                {PROFILE.education.map((edu) => (
                  <li key={`${edu.degree}-${edu.institution}`}>
                    <strong className="font-bold text-[#111827]">{edu.degree}</strong> —{' '}
                    {edu.institution}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#EFF8F7] p-4">
              <h3 className="text-xs font-bold text-[#0F766E]">Hands-on Tooling</h3>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#263747]">
                {TOOLING_TIERS.handsOn.tools.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky White Footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-black/[0.08] bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#163B5B]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#163B5B] transition-colors hover:bg-[#163B5B] hover:text-white"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="ge-cta-shadow inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D94E0F] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#B83D08]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download .TXT Resume</span>
          </button>
        </div>
      </div>
    </div>
  );
}
