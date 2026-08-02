import { Icon } from './Icon';
import { profile } from '../data';

export function Hero() {
  return (
    <section className="relative pt-40 pb-24 md:pt-60 md:pb-32 overflow-hidden hero-gradient">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter text-center">
        <div className="relative inline-block mb-8 group">
          <div className="absolute -inset-1 bg-primary-fixed rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <img
            alt={`${profile.name} Portrait`}
            className="relative w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-surface-container-high mx-auto"
            src={profile.portraitUrl}
          />
        </div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary-fixed mb-4">
          Hi, I'm {profile.name}
        </h1>
        <p className="font-headline-md text-headline-md text-on-surface-variant max-w-2xl mx-auto mb-10">
          {profile.title} crafting AI-powered, scalable web applications.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            className="bg-primary-fixed text-on-primary-fixed px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:translate-y-[-2px]"
            href="#projects"
          >
            View Projects <Icon name="arrow_downward" />
          </a>
          <a
            className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-outline-variant/30 transition-all hover:bg-surface-variant"
            href="#contact"
          >
            Get in Touch <Icon name="mail" />
          </a>
          <a
            className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-outline-variant/30 transition-all hover:bg-surface-variant"
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume <Icon name="description" />
          </a>
        </div>
      </div>
    </section>
  );
}
