import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/10 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <span className="text-xs font-bold tracking-widest text-secondary uppercase bg-secondary/10 px-3 py-1 rounded-full">
            History
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Professional Experience
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
        </div>

        {/* Coming Soon Graphic Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-8 md:p-12 rounded-3xl bg-[#111827] border border-white/5 overflow-hidden text-center max-w-2xl mx-auto group"
        >
          {/* Subtle backgrounds */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

          {/* Glowing element */}
          <div className="w-16 h-16 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-6 border border-secondary/20 shadow-[0_0_20px_rgba(139,92,246,0.15)] group-hover:scale-110 transition-transform duration-300">
            <Briefcase className="w-7 h-7" />
          </div>

          <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3">
            Industry Roles & Internships
          </h3>
          
          <p className="text-muted text-xs md:text-sm font-light leading-relaxed max-w-md mx-auto mb-6">
            Currently focusing on academic coursework and developing foundational artificial intelligence and web applications.
          </p>

          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-[10px] font-bold text-primary rounded-full uppercase tracking-wider animate-pulse">
            Coming Soon
          </span>
        </motion.div>
      </div>
    </section>
  );
}
