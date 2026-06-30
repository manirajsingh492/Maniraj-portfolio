import { motion } from 'framer-motion';
import { Cpu, Code, Brain, Flame, GraduationCap } from 'lucide-react';

interface Stat {
  value: string;
  label: string;
  desc: string;
}

const stats: Stat[] = [
  { value: '15+', label: 'Projects Completed', desc: 'Web & ML apps' },
  { value: '12+', label: 'Techs Mastering', desc: 'Python, React, etc.' },
  { value: '250+', label: 'GitHub Contributions', desc: 'Active commits' },
  { value: '3+', label: 'Years Learning', desc: 'Code & Mathematics' },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Designing Intelligent Systems
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Biography */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="text-2xl font-heading font-semibold text-white">
              Who is Maniraj Singh?
            </h3>
            
            <p className="text-muted leading-relaxed font-light">
              I am an Information Technology student with a profound passion for <strong className="text-white font-medium">Artificial Intelligence</strong>, <strong className="text-white font-medium">Machine Learning</strong>, and modern <strong className="text-white font-medium">Software Development</strong>. I specialize in bridging the gap between raw data algorithms and responsive front-end user experiences.
            </p>
            
            <p className="text-muted leading-relaxed font-light">
              My drive comes from solving complex, real-world problems. Whether building predicting engines, data pipelines, or sleek web interfaces, I dedicate my focus to clean layouts, high performance, and robust logic.
            </p>

            {/* Specialties Badges/List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-semibold">AI & Machine Learning</h4>
                  <p className="text-xs text-muted">Neural Nets & Data Science</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                <div className="p-2 bg-accent/10 rounded-lg text-accent">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-semibold">Full Stack Development</h4>
                  <p className="text-xs text-muted">React, Node, Databases</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-semibold">Problem Solving</h4>
                  <p className="text-xs text-muted">Data structures & Optimization</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-semibold">Continuous Learning</h4>
                  <p className="text-xs text-muted">Evolving with the AI landscape</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 w-full">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/10 rounded-2xl text-left transition-all duration-300 group"
              >
                <h4 className="text-3xl md:text-4xl font-bold font-heading bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block">
                  {stat.value}
                </h4>
                <p className="text-white text-sm font-semibold mt-2">{stat.label}</p>
                <p className="text-xs text-muted mt-1">{stat.desc}</p>
              </motion.div>
            ))}

            {/* University Tag */}
            <div className="col-span-2 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20 rounded-2xl flex items-center gap-3 text-left">
              <GraduationCap className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <span className="text-xs text-primary font-bold">CURRENT EDUCATION</span>
                <p className="text-white text-xs font-semibold">Bachelor of Information Technology</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
