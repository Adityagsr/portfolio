import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import Magnetic from '../components/Magnetic';

export default function Hero() {
  const nameLetters = "GSR ADITYA".split("");
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
  };

  const letterVariants = {
    hidden: { y: 80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, damping: 15, stiffness: 100 }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden py-24"
    >
      {/* Background Ambient Glows */}
      <div 
        className="glow-spot bg-blue-600 top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 animate-glow" 
        style={{ animationDelay: '0s' }}
      />
      <div 
        className="glow-spot bg-purple-600 bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 animate-glow" 
        style={{ animationDelay: '3s' }}
      />
      
      {/* Scroll indicator line */}
      <div className="absolute left-1/2 bottom-10 -translate-x-1/2 flex flex-col items-center gap-2 no-print">
        <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-medium">Scroll to explore</span>
        <motion.div 
          className="w-[1.5px] h-12 bg-gradient-to-b from-neutral-500 to-transparent"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        />
      </div>

      <div className="z-10 max-w-5xl flex flex-col items-center">
        {/* Modern Micro-Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-8 px-4 py-1.5 rounded-full glass flex items-center gap-2 text-xs font-semibold text-blue-400 border border-blue-500/20 no-print"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Available for Senior Mobile Roles</span>
        </motion.div>

        {/* Big Apple-Style Title */}
        <motion.h1 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-heading font-extrabold tracking-tight leading-none text-neutral-100 flex justify-center flex-wrap select-none"
        >
          {nameLetters.map((char, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className={`inline-block ${char === " " ? "w-4 sm:w-8" : ""}`}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, type: 'spring' as const, damping: 20 }}
          className="mt-6 text-xl sm:text-2xl md:text-3xl font-heading font-medium tracking-tight max-w-3xl text-neutral-300"
        >
          Engineering Mobile Systems at the Intersection of{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 font-semibold">
            Connectivity, Hardware, and AI
          </span>
        </motion.h2>

        {/* Introduction Summary */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-6 text-sm sm:text-base md:text-lg max-w-2xl text-neutral-400 leading-relaxed font-light px-4"
        >
          I am a <strong>Senior Mobile Engineer</strong> with 5+ years of experience building production-scale Android ecosystems. 
          I specialize in BLE telemetry, real-time sensor processing, offline synchronization, ML-based features, and native JNI stability.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 no-print"
        >
          <Magnetic>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-full bg-blue-600 text-white font-medium text-sm flex items-center gap-2 hover:bg-blue-500 shadow-lg shadow-blue-600/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Magnetic>

          <Magnetic>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-full glass text-neutral-200 font-medium text-sm hover:text-white hover:bg-neutral-800/40 active:scale-95 transition-all cursor-pointer"
            >
              <span>Contact Me</span>
            </button>
          </Magnetic>

          <Magnetic>
            <button
              onClick={handlePrint}
              className="px-6 py-3.5 rounded-full bg-neutral-800 hover:bg-neutral-700/80 text-neutral-300 hover:text-white border border-neutral-700/50 font-medium text-sm flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
              title="Prints standard black & white resume style directly"
            >
              <Download className="w-4 h-4" />
              <span>Print/Save Resume</span>
            </button>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
