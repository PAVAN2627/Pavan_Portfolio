import { Icon } from './Icon';
import { useTheme } from '../contexts/ThemeContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Awards', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 h-20">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter h-full">
        <a className="text-headline-md font-headline-md text-primary-fixed tracking-tight" href="#">
          Pavan
        </a>
        <div className="hidden lg:flex gap-gutter items-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="text-on-surface font-medium hover:text-primary-fixed transition-colors duration-300"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-surface-container hover:bg-surface-variant transition-colors border border-outline-variant/20 flex items-center justify-center"
            aria-label="Toggle theme"
          >
            <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} className="text-primary-fixed text-[20px]" />
          </button>
          <a
            className="hidden sm:inline-flex items-center gap-2 text-on-surface font-medium hover:text-primary-fixed transition-colors"
            href="#contact"
          >
            <Icon name="description" /> Resume
          </a>
          <a
            href="#contact"
            className="bg-primary-fixed text-on-primary-fixed px-6 py-2.5 rounded-full font-bold transition-all duration-200 active:scale-95 hover:shadow-[0_0_20px_rgba(91,255,161,0.3)]"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
