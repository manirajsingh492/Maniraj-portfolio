import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from '../components/Icons';

interface Project {
  title: string;
  description: string;
  category: 'AI/ML' | 'Web App' | 'Utility';
  tags: string[];
  github: string;
  demo: string;
  gradient: string; // fallback visual representation
  emoji: string;
}

const projects: Project[] = [
  {
    title: 'Anemia Prediction using Machine Learning',
    description: 'An intelligent predictive diagnostics tool analyzing clinical datasets to forecast anemia risk levels.',
    category: 'AI/ML',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-purple-600 to-indigo-900',
    emoji: '🩸',
  },
  {
    title: 'AI Resume Analyzer',
    description: 'NLP engine evaluating resumes against job descriptions, grading ATS scores, and suggesting optimizations.',
    category: 'AI/ML',
    tags: ['Python', 'NLTK', 'TensorFlow', 'React', 'Tailwind'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-blue-600 to-cyan-900',
    emoji: '📄',
  },
  {
    title: 'Movie Recommendation System',
    description: 'Collaborative filtering model matching user tastes with content profiles using cosine similarity metrics.',
    category: 'AI/ML',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-red-600 to-amber-900',
    emoji: '🎬',
  },
  {
    title: 'Hospital Management System',
    description: 'Enterprise healthcare portal managing records, staff duties, billing cycles, and secure doctor-patient communications.',
    category: 'Web App',
    tags: ['React', 'Node.js', 'Express', 'SQL', 'Bootstrap'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-emerald-600 to-teal-900',
    emoji: '🏥',
  },
  {
    title: 'Personal Portfolio',
    description: 'A world-class developer showcase designed with highly polished animations, dark mode theme, and responsiveness.',
    category: 'Web App',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-indigo-600 to-pink-900',
    emoji: '✨',
  },
  {
    title: 'Expense Tracker',
    description: 'Finance ledger tracker providing categorical breakdowns, transaction logging, and interactive balance sheets.',
    category: 'Web App',
    tags: ['React', 'CSS', 'Localstorage', 'Charts'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-cyan-600 to-emerald-950',
    emoji: '💰',
  },
  {
    title: 'Weather App',
    description: 'Real-time global weather dashboard mapping live temperature parameters, storm forecasts, and UV indicators.',
    category: 'Utility',
    tags: ['JavaScript', 'WeatherAPI', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-sky-500 to-indigo-950',
    emoji: '🌤️',
  },
  {
    title: 'To-Do Application',
    description: 'Highly responsive state-managed scheduler featuring category sorting, drag and drop, and persistent tasks.',
    category: 'Utility',
    tags: ['React', 'Context API', 'Localstorage'],
    github: 'https://github.com',
    demo: 'https://github.com',
    gradient: 'from-pink-600 to-purple-950',
    emoji: '✅',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<'All' | 'AI/ML' | 'Web App' | 'Utility'>('All');

  const filteredProjects = projects.filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-widest text-secondary uppercase bg-secondary/10 px-3 py-1 rounded-full">
            Creations
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Recent Work
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
          <p className="text-muted text-sm md:text-base max-w-lg mt-2">
            A showcase of application software, machine learning research, and front-end design prototypes.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {(['All', 'AI/ML', 'Web App', 'Utility'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-300 ${
                filter === cat
                  ? 'bg-primary text-white border-primary shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                  : 'bg-white/5 text-muted border-white/5 hover:text-white hover:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-[#111827] border border-white/5 hover:border-primary/30 rounded-2xl overflow-hidden flex flex-col justify-between text-left transition-all duration-300 hover:shadow-[0_10px_30px_-15px_rgba(59,130,246,0.2)]"
              >
                {/* Visual Header Graphic */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-center justify-center p-6 border-b border-white/5`}>
                  {/* Decorative mesh */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]" />
                  {/* Floating glow blob */}
                  <div className="absolute w-24 h-24 bg-white/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
                  
                  {/* Project Emoji Logo */}
                  <span className="text-6xl relative z-10 filter drop-shadow-md select-none group-hover:scale-110 transition-transform duration-300">
                    {project.emoji}
                  </span>

                  {/* Category Pill */}
                  <span className="absolute top-4 right-4 px-2.5 py-1 bg-black/40 border border-white/10 text-[10px] font-bold text-white rounded-full uppercase tracking-wider backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-lg font-heading font-semibold text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-white/[0.03] border border-white/[0.05] text-[10px] text-slate-400 rounded-md font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg bg-white/5 text-muted hover:text-white hover:bg-white/10 transition-all border border-white/5 hover:border-white/10"
                      >
                        <Github className="w-3.5 h-3.5" /> Source
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg bg-primary/10 text-primary hover:bg-primary/20 hover:text-white transition-all border border-primary/20 hover:border-primary/40"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
