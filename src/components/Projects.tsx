import { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { projects } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';

type Project = (typeof projects)[number];

export function Projects() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section className="py-section-gap bg-surface-container-low" id="projects">
      <div ref={ref} className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="font-code-label text-code-label text-primary-fixed tracking-widest uppercase mb-4 block">
              Case Studies
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">Projects</h2>
          </div>
          <p className="text-on-surface-variant max-w-md">
            AI-powered applications engineered for scale, real-time collaboration, and clinical accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <button
              key={project.title}
              onClick={() => setSelected(project)}
              className={`group text-left bg-surface-container rounded-2xl overflow-hidden shadow-sm transition-all duration-700 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:translate-y-[-6px] border border-outline-variant/20 cursor-pointer ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Image */}
              <div className="h-48 overflow-hidden relative">
                <img
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={project.image}
                />
                {/* hover hint */}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-2 bg-primary-fixed text-on-primary-fixed px-4 py-2 rounded-full text-sm font-bold">
                    <Icon name="open_in_new" className="text-base" /> View Details
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-code-label bg-surface-variant px-2 py-1 rounded text-on-surface-variant uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold mb-1 text-on-surface">{project.title}</h3>
                {project.subtitle && (
                  <p className="text-primary-fixed text-xs font-medium mb-2">{project.subtitle}</p>
                )}
                <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <span className="inline-flex items-center gap-1 text-primary-fixed text-xs font-bold mt-4 group-hover:gap-2 transition-all">
                  Details <Icon name="arrow_forward" className="text-sm" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-[fadeIn_0.2s_ease]" />
          <div
            className="relative bg-surface-container rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-outline-variant/30 shadow-2xl animate-[fadeIn_0.25s_ease]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-variant flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <Icon name="close" className="text-on-surface text-xl" />
            </button>

            {/* Hero image */}
            <div className="h-56 md:h-72 overflow-hidden rounded-t-2xl">
              <img
                alt={selected.title}
                className="w-full h-full object-cover"
                src={selected.image}
              />
            </div>

            {/* Content */}
            <div className="p-8 md:p-10">
              <div className="flex flex-wrap gap-2 mb-4">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-code-label bg-primary-fixed/10 text-primary-fixed px-3 py-1 rounded-full uppercase font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-on-surface mb-1">{selected.title}</h3>
              {selected.subtitle && (
                <p className="text-primary-fixed text-sm font-medium mb-4">{selected.subtitle}</p>
              )}
              <p className="text-on-surface-variant leading-relaxed mb-6">{selected.description}</p>

              <div className="bg-surface-container-high rounded-xl p-5 mb-6">
                <p className="text-sm font-bold text-on-surface mb-2 flex items-center gap-2">
                  <Icon name="info" className="text-primary-fixed" /> Technical Highlights
                </p>
                <p className="text-on-surface-variant text-sm leading-relaxed">{selected.overlay}</p>
              </div>

              <a
                href={selected.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-fixed text-on-primary-fixed px-6 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
              >
                View Repository <Icon name="open_in_new" className="text-base" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
