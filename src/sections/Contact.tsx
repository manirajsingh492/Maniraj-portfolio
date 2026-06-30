import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Enter a valid email address';
    }

    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Mock API call for form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
            Inquiries
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
          <p className="text-muted text-sm md:text-base max-w-lg mt-2">
            Have a project in mind, want to collaborate, or just say hello? Drop a line below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info cards (Left) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-2xl font-heading font-semibold text-white mb-6">
              Contact Information
            </h3>

            {/* GitHub Card */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-[#111827] border border-white/5 hover:border-primary/20 rounded-2xl transition-all duration-300 group"
            >
              <div className="p-3 bg-white/5 group-hover:bg-primary/10 rounded-xl text-muted group-hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider">GitHub</h4>
                <p className="text-muted text-sm mt-0.5">github.com/manirajsingh</p>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-[#111827] border border-white/5 hover:border-accent/20 rounded-2xl transition-all duration-300 group"
            >
              <div className="p-3 bg-white/5 group-hover:bg-accent/10 rounded-xl text-muted group-hover:text-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider">LinkedIn</h4>
                <p className="text-muted text-sm mt-0.5">linkedin.com/in/manirajsingh</p>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:contact@example.com"
              className="flex items-center gap-4 p-5 bg-[#111827] border border-white/5 hover:border-secondary/20 rounded-2xl transition-all duration-300 group"
            >
              <div className="p-3 bg-white/5 group-hover:bg-secondary/10 rounded-xl text-muted group-hover:text-secondary transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider">Email</h4>
                <p className="text-muted text-sm mt-0.5">maniraj@example.com</p>
              </div>
            </a>

            {/* Location Card */}
            <div className="flex items-center gap-4 p-5 bg-[#111827] border border-white/5 rounded-2xl">
              <div className="p-3 bg-white/5 rounded-xl text-muted">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider">Location</h4>
                <p className="text-muted text-sm mt-0.5">Kathmandu, Nepal</p>
              </div>
            </div>
          </div>

          {/* Form (Right) */}
          <div className="lg:col-span-7 p-8 bg-[#111827] border border-white/5 rounded-3xl relative">
            <h3 className="text-2xl font-heading font-semibold text-white mb-6 text-left">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-300">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-[#0B0F19] border ${errors.name ? 'border-red-500' : 'border-white/10'} focus:border-primary px-4 py-3 rounded-xl text-white text-sm outline-none transition-all`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-300">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-[#0B0F19] border ${errors.email ? 'border-red-500' : 'border-white/10'} focus:border-primary px-4 py-3 rounded-xl text-white text-sm outline-none transition-all`}
                    placeholder="Enter your email"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-300">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full bg-[#0B0F19] border ${errors.subject ? 'border-red-500' : 'border-white/10'} focus:border-primary px-4 py-3 rounded-xl text-white text-sm outline-none transition-all`}
                  placeholder="What is this about?"
                />
                {errors.subject && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.subject}</p>}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-300">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className={`w-full bg-[#0B0F19] border ${errors.message ? 'border-red-500' : 'border-white/10'} focus:border-primary px-4 py-3 rounded-xl text-white text-sm outline-none transition-all resize-none`}
                  placeholder="Type your message here..."
                />
                {errors.message && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>

            {/* Success / Error Feedbacks */}
            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 bg-[#111827]/98 rounded-3xl flex flex-col items-center justify-center p-6 text-center z-10"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                  <h3 className="text-xl font-heading font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-muted text-sm max-w-sm mb-6">
                    Thank you for reaching out. I'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitStatus(null)}
                    className="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-semibold text-white hover:bg-white/10 transition-all"
                  >
                    Send Another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
