import { education } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Education() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="py-section-gap" id="education">
      <div
        ref={ref}
        className={`max-w-container-max mx-auto px-margin-mobile md:px-gutter transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-12 text-center">Education</h2>
          <div className="relative timeline-line pl-10 space-y-12">
            {education.map((edu) => (
              <div key={edu.degree} className="relative">
                <div
                  className={`absolute -left-[37px] top-1 w-4 h-4 rounded-full border-4 border-surface-container ${
                    edu.active
                      ? 'bg-primary-fixed shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                      : 'bg-outline-variant'
                  }`}
                ></div>
                <span
                  className={`font-code-label ${
                    edu.active ? 'text-primary-fixed' : 'text-on-surface-variant'
                  } text-xs mb-1 block`}
                >
                  {edu.period}
                </span>
                <h4 className="text-lg font-bold">{edu.degree}</h4>
                <p className="text-on-surface-variant">{edu.school}</p>
                <p className="text-sm text-outline">{edu.location}</p>
                <p className="text-sm mt-2 text-primary-fixed font-medium">{edu.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
