import { profile } from '../data';

const links = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Portfolio', href: profile.portfolio },
  { label: 'Email', href: `mailto:${profile.email}` },
];

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest py-12 w-full border-t border-outline-variant/10">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter gap-unit">
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <span className="text-headline-md font-headline-md text-primary-fixed block mb-2">Pavan</span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © 2025 {profile.name}. Built with structural integrity.
          </p>
        </div>
        <div className="flex gap-8 items-center">
          {links.map((link) => (
            <a
              key={link.label}
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary-fixed transition-colors"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
