import { Icon } from './Icon';
import { skillCategories } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Skills() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="py-section-gap bg-surface-container-low" id="skills">
      <div ref={ref} className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="text-center mb-16">
          <span className="font-code-label text-code-label text-primary-fixed tracking-widest uppercase mb-4 block">
            Capabilities
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Technical Skills</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              className={`transition-all duration-700 ${
                visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <h3 className="font-bold flex items-center gap-2 text-primary-fixed mb-6">
                <Icon name={category.icon} filled /> {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-card glass-panel p-4 rounded-lg flex flex-col items-center gap-3 transition-all cursor-default"
                  >
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-8 h-8"
                    />
                    <span className="text-sm font-medium text-on-surface text-center">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
