import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#0B0F19] py-12 px-6 md:px-12 mt-12 overflow-hidden">
      {/* Background flare */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50vw] h-[100px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo and signature */}
        <div className="text-center md:text-left space-y-1.5">
          <p className="text-sm font-heading font-bold text-white tracking-tight">
            Maniraj Singh
          </p>
          <p className="text-[11px] text-muted font-light">
            Designed & Developed by Maniraj Singh &copy; {new Date().getFullYear()}
          </p>
        </div>

        {/* Footer Navigation links */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-muted">
          {['home', 'about', 'skills', 'projects', 'education', 'certificates', 'contact'].map((id) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="hover:text-white capitalize transition-colors"
            >
              {id}
            </button>
          ))}
        </nav>

        {/* Social Icons & Back to top */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-muted">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors p-1.5 bg-white/5 rounded-lg border border-white/5"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors p-1.5 bg-white/5 rounded-lg border border-white/5"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:contact@example.com"
              className="hover:text-white transition-colors p-1.5 bg-white/5 rounded-lg border border-white/5"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="w-px h-6 bg-white/10" />

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 hover:border-primary/40 rounded-xl transition-all cursor-pointer"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
