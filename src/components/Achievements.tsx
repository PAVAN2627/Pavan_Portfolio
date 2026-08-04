import { Icon } from './Icon';
import { certificates } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Achievements() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="py-section-gap" id="achievements">
      <div ref={ref} className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">

        <div className="text-center mb-12">
          <span className="font-code-label text-code-label text-primary-fixed tracking-widest uppercase mb-4 block">
            Recognition
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Achievements &amp; Certifications</h2>
        </div>

        <div className="max-w-3xl mx-auto divide-y divide-outline-variant/20">
          {certificates.map((cert, idx) => (
            <div
              key={cert.title + cert.org}
              className={`flex items-center justify-between gap-4 py-4 transition-all duration-600 ${
                visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              {/* Left: icon + title + org */}
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-9 h-9 rounded-full bg-primary-fixed/10 flex items-center justify-center shrink-0">
                  <Icon name={cert.icon} className="text-primary-fixed text-base" filled />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-on-surface truncate">{cert.title}</p>
                  <p className="text-xs text-on-surface-variant truncate">{cert.org}</p>
                </div>
              </div>

              {/* Right: date badge */}
              <span className="shrink-0 text-xs font-code-label text-primary-fixed bg-primary-fixed/10 px-3 py-1 rounded-full">
                {cert.date}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
