import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  grade: string;
}

const certificates: Certificate[] = [
  {
    title: 'Python for Data Science and Machine Learning',
    issuer: 'Udemy / Coursera',
    date: 'Dec 2025',
    credentialUrl: 'https://coursera.org',
    grade: 'Grade A+',
  },
  {
    title: 'Neural Networks and Deep Learning',
    issuer: 'DeepLearning.AI',
    date: 'Feb 2026',
    credentialUrl: 'https://coursera.org',
    grade: 'Verified Badge',
  },
  {
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Stanford Online / EdX',
    date: 'April 2026',
    credentialUrl: 'https://edx.org',
    grade: 'Honor Code Certificate',
  },
  {
    title: 'Frontend Web Development with React',
    issuer: 'FreeCodeCamp',
    date: 'June 2026',
    credentialUrl: 'https://freecodecamp.org',
    grade: 'Completed',
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 relative overflow-hidden px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full">
            Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Certifications
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-secondary rounded-full" />
          <p className="text-muted text-sm md:text-base max-w-lg mt-2">
            Verified qualifications demonstrating dedication to self-learning and technical expertise.
          </p>
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 bg-[#111827] border border-white/5 hover:border-accent/30 rounded-2xl text-left flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_25px_-15px_rgba(6,182,212,0.2)]"
            >
              <div className="space-y-4">
                {/* Header Icon */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 bg-accent/10 rounded-xl text-accent">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-muted font-bold uppercase tracking-wider">
                    {cert.date}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-1.5">
                  <h3 className="text-sm font-heading font-semibold text-white group-hover:text-accent transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-muted text-[11px]">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" /> {cert.grade}
                </div>
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 bg-white/5 hover:bg-accent/10 rounded-lg text-muted hover:text-accent transition-all"
                  aria-label="View Credential"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
