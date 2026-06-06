import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, ArrowUp, Send, CheckCircle, AlertCircle } from 'lucide-react';
import Magnetic from '../components/Magnetic';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    setStatus('sending');
    // Simulate API request submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-24 px-4 max-w-5xl mx-auto relative">
      <div className="glow-spot bg-purple-600/5 bottom-10 right-10 w-[500px] h-[500px] blur-[150px] pointer-events-none absolute" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2"
        >
          Connection
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-heading font-bold"
        >
          Let's Collaborate
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          className="text-neutral-400 max-w-xl mx-auto mt-4 font-light text-sm md:text-base"
        >
          Interested in a new project or role? Reach out directly via the form or links below.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Contact info links */}
        <div className="md:col-span-5 space-y-6">
          <div className="glass-card p-6 rounded-2xl space-y-6">
            <h3 className="font-heading font-bold text-lg text-neutral-100 mb-4">Direct Telemetry</h3>
            
            {/* Email link */}
            <a
              href="mailto:adityagsr531@gmail.com"
              className="flex items-center gap-4 text-neutral-400 hover:text-neutral-200 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-neutral-500 font-mono block">Email</span>
                <span className="text-sm md:text-base font-medium">adityagsr531@gmail.com</span>
              </div>
            </a>

            {/* Phone link */}
            <a
              href="tel:+917032343379"
              className="flex items-center gap-4 text-neutral-400 hover:text-neutral-200 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-neutral-500 font-mono block">Phone</span>
                <span className="text-sm md:text-base font-medium">+91 7032343379</span>
              </div>
            </a>
          </div>

          <div className="glass-card p-6 rounded-2xl flex justify-around items-center">
            {/* GitHub */}
            <Magnetic>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neutral-200 hover:border-neutral-700 transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            </Magnetic>

            {/* LinkedIn */}
            <Magnetic>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neutral-200 hover:border-neutral-700 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Contact form inputs */}
        <div className="md:col-span-7 no-print">
          <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-mono font-bold text-neutral-500 uppercase mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-neutral-200 focus:outline-none focus:border-blue-500/80 focus:bg-neutral-900/90 transition-colors text-sm"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-mono font-bold text-neutral-500 uppercase mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full px-4 py-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-neutral-200 focus:outline-none focus:border-blue-500/80 focus:bg-neutral-900/90 transition-colors text-sm"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono font-bold text-neutral-500 uppercase mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your details..."
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-neutral-200 focus:outline-none focus:border-blue-500/80 focus:bg-neutral-900/90 transition-colors text-sm resize-none"
              />
            </div>

            {/* Submission triggers & status updates */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium text-xs md:text-sm flex items-center gap-2 hover:bg-blue-500 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 cursor-pointer"
              >
                <span>{status === 'sending' ? 'Transmitting...' : 'Send Message'}</span>
                <Send className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold font-mono"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>TRANSMISSION SUCCESSFUL</span>
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-rose-400 text-xs font-semibold font-mono"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>FILL ALL METRICS</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <div className="mt-20 flex justify-center no-print">
        <Magnetic>
          <button
            onClick={handleScrollTop}
            className="p-3.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </Magnetic>
      </div>

      {/* Footer credits */}
      <footer className="mt-16 text-center text-[10px] text-neutral-600 font-mono no-print">
        <p>© 2026 GSR ADITYA. BUILT WITH REACT + TAILWIND V4 + FRAMER MOTION.</p>
        <p className="mt-1">SYS_STATUS: PRODUCTION // PORT: 5173</p>
      </footer>
    </section>
  );
}
