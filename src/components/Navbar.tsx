import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavItem {
  label: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  // Monitor scroll height to add bg fill to Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section active detection
      const sections = navItems.map((item) => document.getElementById(item.id));
      let currentSection = 'home';

      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          // If section is close to top
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F19]/70 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="text-lg md:text-xl font-heading font-bold tracking-tight text-white hover:text-primary transition-colors flex items-center gap-1.5 focus:outline-none"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-primary to-accent animate-pulse" />
          Maniraj Singh
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.05] p-1.5 rounded-full backdrop-blur-sm relative">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                onMouseEnter={() => setHoveredTab(item.id)}
                onMouseLeave={() => setHoveredTab(null)}
                className={`relative px-4 py-1.5 text-xs font-medium transition-colors duration-300 rounded-full focus:outline-none ${
                  isActive ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {/* Vercel-style hovering indicator */}
                {hoveredTab === item.id && (
                  <motion.span
                    layoutId="navbarHover"
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {/* Active indicator bar/dot under the active item */}
                {isActive && (
                  <motion.span
                    layoutId="navbarActive"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Resume & CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault();
              alert("Resume download is coming soon!");
            }}
            className="flex items-center gap-1 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 hover:border-primary rounded-full hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300"
          >
            Resume <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-muted hover:text-white transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0B0F19]/95 backdrop-blur-lg border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-sm py-2 font-medium border-b border-white/[0.02] transition-colors ${
                      isActive ? 'text-primary' : 'text-muted hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <a
                href="#resume"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Resume download is coming soon!");
                }}
                className="flex items-center justify-center gap-1.5 mt-4 py-3 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary/80 transition-colors"
              >
                Resume <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
