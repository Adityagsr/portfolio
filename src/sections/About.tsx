import { motion } from 'framer-motion';
import { Smartphone, Heart, Zap, Cpu, Award, GraduationCap } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, damping: 20, stiffness: 100 }
    }
  };

  return (
    <section id="about" className="py-24 px-4 max-w-6xl mx-auto relative">
      {/* Background glow */}
      <div className="glow-spot bg-blue-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[150px] pointer-events-none absolute" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2"
        >
          Perspective
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-heading font-bold"
        >
          About GSR Aditya
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          className="text-neutral-400 max-w-xl mx-auto mt-4 font-light text-sm md:text-base"
        >
          Building elegant interfaces that command powerful native systems and physical hardware.
        </motion.p>
      </div>

      {/* Bento Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Large Profile Summary Card */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-2 glass-card p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[300px]"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-heading font-semibold mb-4 text-neutral-100">
              The Mission: Seamless Hardware-Software Harmony
            </h3>
            <p className="text-neutral-400 leading-relaxed font-light text-sm md:text-base">
              I am a results-driven Mobile Engineer who thrives on bridging the gap between high-level user interfaces and raw device hardware. 
              My journey is rooted in developing mission-critical apps: from Continuous Glucose Monitoring (CGM) systems tracking life-saving patient metrics to 
              E-bike companions managing real-time vehicle telemetry over secure BLE protocols.
            </p>
          </div>
          <p className="text-xs text-neutral-500 mt-6 font-mono">
            // modularity • scalability • performance
          </p>
        </motion.div>

        {/* Stats Column */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-rows-3 gap-4"
        >
          {/* Stat 1 */}
          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-neutral-500 text-xs uppercase tracking-wider font-semibold">Experience</p>
              <h4 className="text-2xl md:text-3xl font-heading font-bold text-neutral-100 mt-1">5+ Years</h4>
            </div>
            <Award className="w-6 h-6 text-purple-400" />
          </div>

          {/* Stat 2 */}
          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-neutral-500 text-xs uppercase tracking-wider font-semibold">Core Focus</p>
              <h4 className="text-xl font-heading font-bold text-neutral-100 mt-1">BLE & IoT</h4>
            </div>
            <Cpu className="w-6 h-6 text-blue-400" />
          </div>

          {/* Stat 3 */}
          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-neutral-500 text-xs uppercase tracking-wider font-semibold">Optimization</p>
              <h4 className="text-2xl font-heading font-bold text-green-400 mt-1">30%+ Speedup</h4>
            </div>
            <Zap className="w-6 h-6 text-green-400" />
          </div>
        </motion.div>

        {/* Philosophy Card */}
        <motion.div 
          variants={itemVariants}
          className="glass-card p-8 rounded-3xl flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400 mb-6">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-heading font-semibold mb-3 text-neutral-100">Engineering Ethos</h3>
            <p className="text-neutral-400 leading-relaxed font-light text-sm">
              I believe in clean, modular structures and strict SOLID principles. If an application architecture is solid, scaling features, adding devices, or updating dependencies becomes painless.
            </p>
          </div>
          <span className="text-xs text-purple-400 font-mono mt-4">// clean_architecture.kts</span>
        </motion.div>

        {/* Education Card */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-2 glass-card p-8 rounded-3xl flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400 mb-6">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-heading font-semibold mb-3 text-neutral-100">Academic Background</h3>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-neutral-200 font-medium text-sm md:text-base">B.Tech in Computer Science</h4>
                <p className="text-neutral-400 text-xs mt-1">Pydah College of Engineering and Technology, Visakhapatnam</p>
              </div>
              <span className="px-3 py-1 bg-neutral-800 text-neutral-300 text-xs rounded-full border border-neutral-700/50">
                2016 – 2020
              </span>
            </div>
          </div>
          <p className="text-neutral-500 text-[11px] leading-normal font-light mt-6 sm:mt-0">
            Formative years dedicated to data structures, software engineering patterns, and systems networking, creating the basis for native development.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
