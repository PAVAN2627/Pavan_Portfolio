import { experiences } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Experience() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="py-section-gap" id="experience">
      <div ref={ref} className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="mb-12 text-center">
          <span className="font-code-label text-code-label text-primary-fixed tracking-widest uppercase mb-4 block">
            Professional Path
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Experience</h2>
        </div>
        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.role}
              className={`experience-card bg-surface-container-low border-l-4 border-primary-fixed/40 p-8 rounded-r-2xl transition-all duration-700 ${
                visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-on-surface">{exp.role}</h3>
                  <p className="text-primary-fixed font-medium">
                    {exp.company} | {exp.location}
                  </p>
                  <p className="text-on-surface-variant text-sm mt-1">{exp.stack}</p>
                </div>
                <div className="text-left md:text-right">
                  <span className="font-code-label text-sm text-outline uppercase tracking-wider bg-surface-container px-3 py-1 rounded">
                    {exp.period}
                  </span>
                </div>
              </div>
              <ul className="space-y-3 text-on-surface-variant list-disc pl-5 mt-4">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
