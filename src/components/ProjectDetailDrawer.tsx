import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { buildTopicMailtoUrl } from '../utils/portfolioLogic';

interface ProjectDetailDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailDrawer({ project, onClose }: ProjectDetailDrawerProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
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
            <p className="text-xs font-semibold text-[#8CF0EB]">
              {project.category} · {project.provenance}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-xs text-white/80">{project.role}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project notes"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Alabaster Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6 text-sm leading-[1.7] text-[#263747]">
          <section className="rounded-2xl border border-black/[0.06] bg-[#F3F6FB] p-5">
            <h4 className="font-mono text-xs font-semibold text-[#3569F6]">
              01. Context &amp; Problem
            </h4>
            <p className="mt-1.5 text-[#111827]">{project.problem}</p>
          </section>

          <section className="rounded-2xl border border-black/[0.06] bg-white p-5">
            <h4 className="font-mono text-xs font-semibold text-[#3569F6]">
              02. Approach &amp; Architecture
            </h4>
            <p className="mt-1.5">{project.approach}</p>

            {project.inputs && project.outputs && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F3F6FB] p-3.5">
                  <p className="text-xs font-bold text-[#163B5B]">Inputs</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#263747]">
                    {project.inputs.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-[#EFF8F7] p-3.5">
                  <p className="text-xs font-bold text-[#0F766E]">Outputs</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#263747]">
                    {project.outputs.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-black/[0.06] bg-white p-5">
            <h4 className="font-mono text-xs font-semibold text-[#3569F6]">
              03. Implementation
            </h4>
            <p className="mt-1.5">{project.implementation}</p>
          </section>

          <section className="rounded-2xl border border-black/[0.06] bg-[#EFF8F7] p-5">
            <h4 className="font-mono text-xs font-semibold text-[#0F766E]">
              04. Current Status &amp; Provenance
            </h4>
            <p className="mt-1.5 font-medium text-[#111827]">{project.resultOrStatus}</p>
          </section>

          <section className="rounded-2xl border border-black/[0.06] bg-white p-5">
            <h4 className="font-mono text-xs font-semibold text-[#3569F6]">
              05. Technology
            </h4>
            <p className="mt-1.5 font-mono text-xs text-[#111827]">
              {project.technology.join(' · ')}
            </p>
          </section>
        </div>

        {/* Sticky White Footer with Brick Orange Primary CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] bg-white px-6 py-4">
          <span className="text-xs font-medium text-[#5B6675]">Status: {project.status}</span>
          <a
            href={buildTopicMailtoUrl('Fractional / Contract Project', project.title)}
            className="ge-cta-shadow inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#D94E0F] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B83D08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163B5B]"
          >
            <span>Ask About This Workflow</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
