import { Icon } from './Icon';
import { stats } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { profile } from '../data';

export function About() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="py-section-gap" id="about">
      <div
        ref={ref}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid md:grid-cols-2 gap-16 items-center"
      >
        <div className={`transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
          <span className="font-code-label text-code-label text-primary-fixed tracking-widest uppercase mb-4 block text-center md:text-left">
            Background
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-6 text-center md:text-left">About Me</h2>
          <p className="text-on-surface-variant mb-6 leading-relaxed">
            I'm a Full Stack Developer specializing in React, TypeScript, and AI-integrated web applications.
            Currently pursuing my Bachelor's in Information Technology, I combine academic rigor with hands-on
            industry experience to build products that are both performant and user-friendly.
          </p>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            From engineering reusable component libraries to deploying containerized microservices, I focus on
            clean architecture and measurable impact — reducing boilerplate by 30% and API latency by 20% in my
            most recent role.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-on-surface font-medium hover:text-primary-fixed transition-colors"
            >
              <Icon name="code" /> {profile.githubLabel}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-on-surface font-medium hover:text-primary-fixed transition-colors"
            >
              <Icon name="groups" /> {profile.linkedinLabel}
            </a>
          </div>
        </div>
        <div className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-8 bg-surface-container rounded-xl border border-outline-variant/30 flex flex-col justify-center text-center transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <span className="text-4xl font-display-lg text-primary-fixed mb-2">{stat.value}</span>
              <span className="text-on-surface-variant font-code-label uppercase">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
