import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { getAdditionalProjects, getFeaturedProjects } from '../utils/portfolioLogic';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWorkSection({ onSelectProject }: SelectedWorkSectionProps) {
  const featuredProjects = getFeaturedProjects(PROJECTS);
  const additionalProjects = getAdditionalProjects(PROJECTS);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="border-b border-black/[0.06] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold text-[#3569F6]">Selected Work</p>
          <h2
            id="selected-work-heading"
            className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-4xl"
          >
            GTM workflows, AI systems, and B2B positioning projects.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-[1.7] text-[#4B5563]">
            Every project below clearly distinguishes independently built workflows, founder
            initiatives, client consulting, and prototypes.
          </p>
        </div>

        {/* Two Featured Workflows — Elevated Architectural Cards */}
        <div
          data-testid="featured-projects"
          className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2"
        >
          {featuredProjects.map((project, idx) => {
            const isPrimaryFeatured = idx === 0;
            return (
              <article
                key={project.id}
                className={`ge-card-shadow flex flex-col justify-between rounded-3xl border bg-white p-6 sm:p-8 ${
                  isPrimaryFeatured ? 'border-[#163B5B]' : 'border-black/[0.08]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#5B6675]">
                    <p>
                      <span className="font-mono font-semibold text-[#3569F6] tabular-nums">
                        {project.indexLabel}
                      </span>
                      {' · '}
                      <span className="font-semibold text-[#263747]">{project.category}</span>
                    </p>
                    <span className="font-mono text-[11px] font-medium text-[#0F766E]">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold text-[#111827] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5B6675]">{project.role}</p>

                  <p className="mt-3 text-sm leading-[1.7] text-[#374151] sm:text-base">
                    {project.shortDescription}
                  </p>

                  {/* Soft Blue Interior Box: Key Problem */}
                  <div className="mt-5 rounded-2xl bg-[#F3F6FB] p-4 sm:p-5">
                    <p className="text-xs font-bold text-[#163B5B]">Key Problem</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#263747]">
                      {project.problem}
                    </p>
                  </div>

                  {/* Mint Interior Box: Focus Areas / Outputs */}
                  <div className="mt-3.5 rounded-2xl bg-[#EFF8F7] p-4 sm:p-5">
                    <p className="text-xs font-bold text-[#0F766E]">
                      {project.focusAreas ? 'Core Focus Areas' : 'Connected Inputs & Outputs'}
                    </p>
                    {project.focusAreas ? (
                      <ul className="mt-2 space-y-1.5 text-sm text-[#263747]">
                        {project.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#20B6B0]"
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1.5 text-sm leading-relaxed text-[#263747]">
                        Connects {project.inputs?.slice(0, 4).join(', ')} into customer insight
                        summaries, website messaging suggestions, SEO plans, and social content
                        directions—always under human review.
                      </p>
                    )}
                  </div>
                </div>

                {/* Alabaster Tech Strip + Action */}
                <div className="mt-5 rounded-2xl bg-[#FAF9F6] p-4">
                  <p className="font-mono text-xs text-[#4B5563]">
                    {project.technology.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect project notes for ${project.title}`}
                    className={`mt-4 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6] ${
                      isPrimaryFeatured
                        ? 'ge-cta-shadow bg-[#D94E0F] hover:bg-[#B83D08]'
                        : 'bg-[#163B5B] hover:bg-[#0E2942]'
                    }`}
                  >
                    <span>Inspect Project Notes</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Projects — Clean 3-Column Secondary Grid */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-extrabold text-[#111827] sm:text-xl">
              Additional Projects &amp; Engagements
            </h3>
            <p className="text-xs font-medium text-[#5B6675]">
              Independently built · Founder-led · Client consulting · Prototypes
            </p>
          </div>

          <div
            data-testid="additional-projects"
            className="mt-5 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {additionalProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-[#FAF9F6] p-6 transition-colors hover:border-[#163B5B]/30 hover:bg-white"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#3569F6]">
                    {project.provenance}
                  </p>
                  <h4 className="mt-2 text-base font-bold text-[#111827] sm:text-lg">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                  <span className="truncate font-mono text-[11px] text-[#5B6675]">
                    {project.technology.slice(0, 3).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#163B5B] hover:text-[#D94E0F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3569F6]"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
