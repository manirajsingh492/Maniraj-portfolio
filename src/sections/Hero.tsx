import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowDown, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';

const titles = [
  'IT Student',
  'Aspiring AI & Machine Learning Engineer',
  'Software Developer',
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect
  useEffect(() => {
    let timer: number;
    const fullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 85;

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause at full text
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Hero Left Content */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-semibold text-primary max-w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Available for Internships & Projects
          </motion.div>

          <div className="space-y-3">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-muted text-lg md:text-xl font-heading font-medium"
            >
              Hi, I'm
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-white leading-none"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                Maniraj Singh
              </span>
            </motion.h1>
            
            {/* Animated Typing Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-8 md:h-10 flex items-center"
            >
              <span className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                {currentText}
              </span>
              <span className="ml-1 w-0.5 h-6 bg-accent animate-ping" />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted text-base md:text-lg max-w-xl font-light leading-relaxed"
          >
            I build intelligent applications, modern web experiences, and continuously learn emerging technologies to solve real-world problems.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300"
            >
              View Projects
            </button>
            <a
              href="#download-resume"
              onClick={(e) => {
                e.preventDefault();
                alert("Resume download is coming soon!");
              }}
              className="px-6 py-3 text-sm font-semibold rounded-xl text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-1.5"
            >
              Download Resume <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 text-sm font-semibold rounded-xl text-muted hover:text-white transition-colors duration-300"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-5 pt-6 text-muted"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors p-2 bg-white/5 rounded-xl border border-white/5 hover:border-white/10"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors p-2 bg-white/5 rounded-xl border border-white/5 hover:border-white/10"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:contact@example.com"
              className="hover:text-white transition-colors p-2 bg-white/5 rounded-xl border border-white/5 hover:border-white/10"
              aria-label="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Hero Right Media (Profile Mockup) */}
        <div className="lg:col-span-5 flex justify-center items-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-72 h-72 md:w-80 md:h-80 rounded-full flex items-center justify-center p-2"
          >
            {/* Glowing Border Rings */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-accent to-secondary animate-[spin_10s_linear_infinite] opacity-50 blur-[2px]" />
            <div className="absolute inset-1 rounded-full bg-[#0B0F19]" />
            
            {/* Ambient Shadow glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary blur-[40px] opacity-30 -z-10" />

            {/* Inner Content Placeholder */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-900 via-slate-800 to-black overflow-hidden flex flex-col justify-center items-center relative border border-white/10">
              {/* Dynamic abstract neural grid lines */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="z-10 text-center p-6 select-none">
                <span className="text-5xl mb-2 block">🤖</span>
                <h3 className="text-white font-bold font-heading text-lg">AI & ML Engineer</h3>
                <p className="text-muted text-xs mt-1">Ready to build the future</p>
              </div>

              {/* Bottom tag */}
              <div className="absolute bottom-6 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-accent font-medium backdrop-blur-sm">
                ms.dev/portfolio
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10 text-muted hover:text-white transition-colors" onClick={() => scrollToSection('about')}>
        <span className="text-xs tracking-widest font-medium uppercase opacity-60">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-primary" />
        </motion.div>
      </div>
    </section>
  );
}
