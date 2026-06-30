import { motion } from 'framer-motion';
import { Calendar, Award, Target, BookOpen } from 'lucide-react';

interface Milestone {
  period: string;
  title: string;
  institution: string;
  description: string;
  status: 'completed' | 'current' | 'future';
  icon: any;
}

const milestones: Milestone[] = [
  {
    period: '2025 - Present',
    title: 'Bachelor of Information Technology (BIT)',
    institution: 'Tribhuvan University / Affiliated College',
    description: 'Currently studying fundamental concepts in Software Engineering, Calculus, Programming Foundations, and Computer Architecture.',
    status: 'current',
    icon: BookOpen,
  },
  {
    period: 'Semester I - II',
    title: 'First Year Core & Practical Coding Lab',
    institution: 'Academic Milestone',
    description: 'Deep diving into structured programming in C/C++, database normalizations with SQL, and responsive web technologies.',
    status: 'current',
    icon: Award,
  },
  {
    period: 'Semester III - IV (Upcoming)',
    title: 'Data Structures, Algorithms & OOP',
    institution: 'Future Milestone',
    description: 'Transitioning to advanced algorithmic design, object-oriented paradigms in Python, and mathematical foundations for Machine Learning.',
    status: 'future',
    icon: Target,
  },
  {
    period: 'Semester V - VIII (Future Roadmap)',
    title: 'Specialization: Machine Learning & AI Capstone',
    institution: 'Future Milestone',
    description: 'Final year research project specializing in neural networks, natural language processing models, and computer vision application deployments.',
    status: 'future',
    icon: Target,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-black/10 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
            Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Education & Roadmap
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
          <p className="text-muted text-sm md:text-base max-w-lg mt-2">
            My academic timeline and future milestones in computer science and artificial intelligence.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12">
          {milestones.map((milestone, idx) => {
            const Icon = milestone.icon;
            const isCurrent = milestone.status === 'current';
            const isFuture = milestone.status === 'future';

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline node dot/icon */}
                <span className={`absolute left-0 -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full border ${
                  isCurrent 
                    ? 'bg-[#111827] border-primary text-primary shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                    : isFuture
                    ? 'bg-[#0B0F19] border-white/10 text-muted'
                    : 'bg-primary text-white border-primary'
                }`}>
                  <Icon className="w-4 h-4" />
                </span>

                {/* Left Side Period Label (for Desktop view) */}
                <div className="absolute left-[-150px] top-1.5 w-[120px] text-right hidden md:block">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isCurrent ? 'text-primary' : 'text-muted'}`}>
                    {milestone.period}
                  </span>
                </div>

                {/* Card Container */}
                <div className={`p-6 rounded-2xl bg-[#111827] border transition-all duration-300 ${
                  isCurrent 
                    ? 'border-primary/20 hover:border-primary/40 hover:shadow-[0_4px_20px_rgba(59,130,246,0.05)]' 
                    : 'border-white/5 hover:border-white/15'
                }`}>
                  {/* Period label for mobile view */}
                  <div className="flex items-center gap-1 text-muted text-xs font-bold uppercase tracking-wider mb-2 md:hidden">
                    <Calendar className="w-3.5 h-3.5 text-primary" /> {milestone.period}
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-3">
                    <h3 className="text-lg font-heading font-semibold text-white">
                      {milestone.title}
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit ${
                      isCurrent 
                        ? 'bg-primary/10 text-primary border border-primary/20' 
                        : 'bg-white/5 text-muted border border-white/5'
                    }`}>
                      {milestone.status}
                    </span>
                  </div>

                  <p className="text-accent text-xs font-medium mb-3">
                    {milestone.institution}
                  </p>
                  
                  <p className="text-muted text-xs md:text-sm font-light leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
