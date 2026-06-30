import { motion } from 'framer-motion';
import { useState } from 'react';
import { Code2, Settings, Brain, Database, Layout } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: any;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: Code2,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'C++', level: 80 },
      { name: 'JavaScript', level: 85 },
      { name: 'SQL', level: 78 },
      { name: 'HTML5 & CSS3', level: 92 },
    ],
  },
  {
    title: 'Frameworks & Web',
    icon: Layout,
    skills: [
      { name: 'React', level: 85 },
      { name: 'Node.js', level: 80 },
      { name: 'Express', level: 82 },
    ],
  },
  {
    title: 'Machine Learning',
    icon: Brain,
    skills: [
      { name: 'TensorFlow', level: 75 },
      { name: 'Scikit-learn', level: 85 },
      { name: 'Pandas', level: 88 },
      { name: 'NumPy', level: 85 },
    ],
  },
  {
    title: 'Tools & DevOps',
    icon: Settings,
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Docker', level: 70 },
      { name: 'Linux', level: 80 },
      { name: 'VS Code', level: 95 },
      { name: 'XAMPP', level: 85 },
    ],
  },
  {
    title: 'Cloud & Database',
    icon: Database,
    skills: [
      { name: 'AWS', level: 65 },
      { name: 'Firebase', level: 78 },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full">
            Expertise
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            My Tech Stack
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-secondary rounded-full" />
          <p className="text-muted text-sm md:text-base max-w-lg mt-2">
            A comprehensive overview of libraries, frameworks, languages, and developer tools I work with daily.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            const isHovered = activeCategory === idx;
            
            return (
              <motion.div
                key={idx}
                onMouseEnter={() => setActiveCategory(idx)}
                onMouseLeave={() => setActiveCategory(null)}
                className="relative p-6 bg-[#111827] border border-white/5 rounded-2xl transition-all duration-500 overflow-hidden group hover:border-accent/40"
                style={{
                  boxShadow: isHovered 
                    ? '0 10px 30px -10px rgba(6, 182, 212, 0.15), inset 0 0 12px rgba(6, 182, 212, 0.05)' 
                    : 'none',
                }}
              >
                {/* Glowing subtle card backdrop */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Category Header */}
                <div className="flex items-center gap-3.5 mb-6 relative z-10">
                  <div className="p-3 bg-white/5 group-hover:bg-accent/10 rounded-xl text-muted group-hover:text-accent transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4 relative z-10">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5 text-left">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-medium">{skill.name}</span>
                        <span className="text-muted">{skill.level}%</span>
                      </div>
                      {/* Progress Track */}
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: sIdx * 0.05 }}
                          className="h-full bg-gradient-to-r from-accent to-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
