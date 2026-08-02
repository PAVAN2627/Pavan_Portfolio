import { useState, type FormEvent } from 'react';
import { Icon } from './Icon';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { profile } from '../data';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!subject || !message) {
      setStatus('error');
      return;
    }

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(message);
    window.open(`mailto:pavanmali0281@gmail.com?subject=${encodedSubject}&body=${encodedBody}`, '_blank');

    setStatus('success');
    form.reset();
  };

  return (
    <section className="py-section-gap bg-surface-container-low" id="contact">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto glass-panel p-8 md:p-16 rounded-3xl relative overflow-hidden transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed/5 blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10 grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface mb-6">
                Let's build something exceptional.
              </h2>
              <p className="text-on-surface-variant mb-10">
                I'm currently available for freelance projects and full-time opportunities.
              </p>
              <div className="space-y-6">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 hover:text-primary-fixed transition-colors"
                >
                  <Icon name="mail" className="text-primary-fixed" />
                  <span className="font-medium">{profile.email}</span>
                </a>
                <div className="flex items-center gap-4">
                  <Icon name="call" className="text-primary-fixed" />
                  <span className="font-medium">{profile.phone}</span>
                </div>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-primary-fixed transition-colors"
                >
                  <Icon name="code" className="text-primary-fixed" />
                  <span className="font-medium">GitHub / PAVAN2627</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-primary-fixed transition-colors"
                >
                  <Icon name="groups" className="text-primary-fixed" />
                  <span className="font-medium">LinkedIn</span>
                </a>
              </div>
              <div className="flex gap-4 mt-12">
                <a
                  aria-label="GitHub"
                  className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary-fixed hover:text-on-primary-fixed transition-all duration-300"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
                  </svg>
                </a>
                <a
                  aria-label="LinkedIn"
                  className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary-fixed hover:text-on-primary-fixed transition-all duration-300"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                  </svg>
                </a>
              </div>
            </div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block font-code-label text-xs uppercase mb-2 text-outline">Subject</label>
                <input
                  name="subject"
                  className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary-fixed focus:ring-0 transition-colors py-3 px-4 text-on-surface"
                  placeholder="What's this about?"
                  type="text"
                />
              </div>
              <div>
                <label className="block font-code-label text-xs uppercase mb-2 text-outline">Message</label>
                <textarea
                  name="message"
                  className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary-fixed focus:ring-0 transition-colors py-3 px-4 text-on-surface resize-none"
                  placeholder="Tell me about your project..."
                  rows={5}
                />
              </div>
              <button
                className="w-full bg-primary-fixed text-on-primary-fixed py-4 rounded-xl font-bold transition-all hover:shadow-[0_0_20px_rgba(91,255,161,0.2)] active:scale-95"
                type="submit"
              >
                Send Message
              </button>
              {status === 'success' && (
                <p className="text-primary-fixed text-sm font-medium">
                  Thanks for reaching out — your message has been sent.
                </p>
              )}
              {status === 'error' && (
                <p className="text-error text-sm font-medium">
                  Something went wrong. Please try again or email directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
