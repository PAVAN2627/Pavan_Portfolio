import { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { certificates } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';

type SelectedCert = (typeof certificates)[number] | null;

export function Achievements() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const [selected, setSelected] = useState<SelectedCert>(null);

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
    <section className="py-section-gap" id="achievements">
      <div ref={ref} className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="text-center mb-16">
          <span className="font-code-label text-code-label text-primary-fixed tracking-widest uppercase mb-4 block">
            Recognition
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Achievements &amp; Certifications</h2>
          <p className="text-on-surface-variant mt-4 max-w-2xl mx-auto">
            Recognition and milestones from hackathons, open source contributions, and professional certifications.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <button
              key={cert.title + cert.org}
              onClick={() => setSelected(cert)}
              className={`group text-left bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 transition-all duration-700 hover:border-primary-fixed/50 hover:translate-y-[-4px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="h-48 overflow-hidden relative">
                {'pdfUrl' in cert && cert.pdfUrl ? (
                  <div className="w-full h-full bg-surface-container-high flex flex-col items-center justify-center gap-2">
                    <Icon name="picture_as_pdf" className="text-primary-fixed text-5xl" />
                    <span className="text-on-surface-variant text-xs">PDF Certificate</span>
                  </div>
                ) : (
                  <img
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={cert.image}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-primary-fixed/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Icon name="open_in_new" className="text-on-primary-fixed text-lg" />
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed/10 flex items-center justify-center shrink-0">
                    <Icon name={cert.icon} className="text-primary-fixed text-xl" filled />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-on-surface leading-tight">{cert.title}</h3>
                    <p className="text-primary-fixed text-xs font-medium">{cert.org}</p>
                  </div>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">{cert.detail}</p>
                <span className="inline-flex items-center gap-1 text-primary-fixed text-xs font-bold mt-4 group-hover:gap-2 transition-all">
                  View Certificate <Icon name="arrow_forward" className="text-sm" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-[fadeIn_0.2s_ease]"></div>
          <div
            className="relative bg-surface-container rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-outline-variant/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-variant flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <Icon name="close" className="text-on-surface text-xl" />
            </button>
            <div className="relative">
              {'pdfUrl' in selected && selected.pdfUrl ? (
                <iframe
                  src={selected.pdfUrl}
                  title={selected.title}
                  className="w-full h-64 md:h-80 border-0"
                />
              ) : (
                <img
                  alt={selected.title}
                  className="w-full h-64 md:h-80 object-contain bg-black"
                  src={selected.image}
                />
              )}
            </div>
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-primary-fixed/10 flex items-center justify-center shrink-0">
                  <Icon name={selected.icon} className="text-primary-fixed text-2xl" filled />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-surface">{selected.title}</h3>
                  <p className="text-primary-fixed text-sm font-medium">{selected.org}</p>
                </div>
              </div>
              <p className="text-on-surface-variant leading-relaxed">{selected.detail}</p>
              {'pdfUrl' in selected && selected.pdfUrl && (
                <a
                  href={selected.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-primary-fixed text-sm font-bold hover:underline"
                >
                  Open PDF <Icon name="open_in_new" className="text-sm" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
