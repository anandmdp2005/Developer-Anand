import {useEffect, useState} from 'react';
import {ArrowUpRight, ExternalLink, Layers, X} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import {buildWhatsAppUrl} from '../utils/whatsapp';

/**
 * Custom styled browser mockup preview used for sample slots beyond the
 * generated screenshot assets so zero broken or low-quality images appear.
 */
function SampleBrowserPreview({variant}: {variant: 'landing-saas' | 'business-consult'}) {
  if (variant === 'landing-saas') {
    return (
      <div className="flex h-full w-full flex-col bg-[#080D1A] p-4 sm:p-5 select-none">
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0B1221]">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-3.5 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <div className="h-2 w-24 rounded-full bg-white/10" />
            <div className="h-4 w-12 rounded bg-[#1769FF]/80" />
          </div>
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-5 text-center bg-gradient-to-b from-[#1769FF]/12 to-transparent">
            <div className="h-2 w-20 rounded-full bg-[#338BFF]/40 mb-3" />
            <div className="h-4 w-48 max-w-full rounded bg-white/85 mb-2" />
            <div className="h-3 w-36 max-w-full rounded bg-[#338BFF] mb-3" />
            <div className="h-2 w-56 max-w-full rounded bg-white/20 mb-5" />
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-24 rounded-md bg-[#1769FF]" />
              <div className="h-7 w-24 rounded-md border border-white/20 bg-white/5" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-white/[0.08] p-3">
            <div className="h-10 rounded-md bg-white/[0.05] border border-white/[0.06]" />
            <div className="h-10 rounded-md bg-white/[0.05] border border-white/[0.06]" />
            <div className="h-10 rounded-md bg-white/[0.05] border border-white/[0.06]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#070B14] p-4 sm:p-5 select-none">
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0D1322]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-3.5 py-2.5">
          <div className="h-2.5 w-20 rounded bg-white/75" />
          <div className="flex items-center gap-2">
            <div className="h-2 w-8 rounded bg-white/20" />
            <div className="h-2 w-8 rounded bg-white/20" />
            <div className="h-2 w-8 rounded bg-white/20" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-12 gap-3 p-4 items-center">
          <div className="col-span-7 space-y-2.5">
            <div className="h-3.5 w-full rounded bg-white/85" />
            <div className="h-3.5 w-4/5 rounded bg-[#338BFF]" />
            <div className="h-2 w-full rounded bg-white/20" />
            <div className="h-2 w-3/4 rounded bg-white/20" />
            <div className="pt-1.5 flex gap-2">
              <div className="h-6 w-20 rounded bg-[#1769FF]" />
              <div className="h-6 w-16 rounded border border-white/15" />
            </div>
          </div>
          <div className="col-span-5 h-full min-h-[100px] rounded-lg border border-[#338BFF]/25 bg-gradient-to-br from-[#1769FF]/25 via-[#101522] to-[#050609] flex flex-col justify-end p-2.5">
            <div className="h-2 w-12 rounded bg-white/60 mb-1" />
            <div className="h-1.5 w-16 rounded bg-[#338BFF]/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const markBroken = (id: string) => {
    setBrokenImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="projects"
      className="relative bg-[#050609] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] section-subtle-glow"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 reveal-item">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white">
              My Recent Projects
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#A7AAB4]">
              Some of the digital experiences I&apos;ve created.
            </p>
            <p className="mt-2 text-xs text-[#A7AAB4]/80">
              Showing replaceable sample design concepts. Contact me to discuss a custom site for
              your business.
            </p>
          </div>

          {/* Interactive Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF] ${
                    isSelected
                      ? 'bg-[#1769FF] text-white shadow-[0_6px_18px_-6px_rgba(23,105,255,0.65)]'
                      : 'border border-white/10 bg-[#0B0F1A] text-[#A7AAB4] hover:text-white hover:border-white/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const hasValidImage = project.image && !brokenImages[project.id];
            return (
              <article
                key={project.id}
                style={{transitionDelay: `${(idx % 3) * 50}ms`}}
                className="reveal-item is-visible group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0F1A] transition-all duration-200 hover:-translate-y-1 hover:border-[#1769FF]/55"
              >
                {/* Preview Media */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Preview ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#080C15] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#338BFF]"
                >
                  {hasValidImage ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      referrerPolicy="no-referrer"
                      onError={() => markBroken(project.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : project.previewVariant ? (
                    <SampleBrowserPreview variant={project.previewVariant} />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101522] to-[#050609] p-6 text-center">
                      <Layers className="h-8 w-8 text-[#338BFF] mb-2" aria-hidden="true" />
                      <span className="text-sm font-medium text-white">{project.title}</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050609]/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
                  />
                </button>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A7AAB4]">
                      <span className="text-[#338BFF] font-medium">{project.category}</span>
                      {project.isSamplePreview && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Sample Concept</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-[#338BFF] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#A7AAB4]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#338BFF] transition-colors"
                      >
                        <span>View Website</span>
                        <ExternalLink className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#338BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF] rounded"
                      >
                        <span>View Website</span>
                        <ArrowUpRight className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                      </button>
                    )}

                    <a
                      href={buildWhatsAppUrl(
                        `Hello Anand, I liked the "${project.title}" (${project.category}) sample on your portfolio. I want something similar for my business.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#A7AAB4] hover:text-white transition-colors"
                    >
                      Request similar
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Project Preview */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F1A] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#050609]/85 border border-white/15 text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#080C15] overflow-hidden">
              {selectedProject.image && !brokenImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : selectedProject.previewVariant ? (
                <SampleBrowserPreview variant={selectedProject.previewVariant} />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#101522] text-white">
                  {selectedProject.title}
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#A7AAB4]">
                  <span className="text-[#338BFF] font-medium">{selectedProject.category}</span>
                  {selectedProject.isSamplePreview && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Sample Portfolio Placeholder</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#A7AAB4] leading-relaxed">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90 border-t border-white/[0.08] pt-4">
                {selectedProject.highlights.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#338BFF]" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="text-xs text-[#A7AAB4]">
                  {selectedProject.liveUrl
                    ? 'Live website available.'
                    : 'Sample concept layout — live client links can be added anytime in portfolio data.'}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Anand, I would like a website similar to "${selectedProject.title}" (${selectedProject.category}). Please share pricing and timeline.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1769FF] hover:bg-[#338BFF] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors btn-electric-glow"
                >
                  <span>Order Similar Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
