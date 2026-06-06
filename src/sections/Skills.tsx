import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Cpu, Wrench, Radio } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
  status: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: any;
  skills: Skill[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: Smartphone,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'Kotlin', level: 95, status: 'Production Native' },
      { name: 'Jetpack Compose', level: 90, status: 'Declarative UI' },
      { name: 'Android SDK', level: 92, status: 'Core Framework' },
      { name: 'Flutter & Dart', level: 80, status: 'Cross-Platform' },
      { name: 'Coroutines & Flow', level: 90, status: 'Asynchronous' },
      { name: 'WorkManager & Services', level: 85, status: 'Background Ops' },
    ],
  },
  {
    id: 'connectivity',
    title: 'Connectivity & IoT',
    icon: Radio,
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'BLE Scanning & GATT', level: 95, status: 'High-Throughput' },
      { name: 'BLE Pairing & Connect', level: 95, status: 'Secure Handshake' },
      { name: 'NFC Scanning', level: 85, status: 'Secure Document Scanning' },
      { name: 'MQTT Protocol', level: 80, status: 'Telemetry Queue' },
      { name: 'REST APIs', level: 90, status: 'Endpoint Client' },
    ],
  },
  {
    id: 'systems_ai',
    title: 'AI/ML & Systems',
    icon: Cpu,
    color: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'ML Kit Face / ID Detection', level: 88, status: 'Tensor Processing' },
      { name: 'TensorFlow Lite integration', level: 82, status: 'On-Device Inference' },
      { name: 'JNI & C++ Bridges', level: 85, status: 'Native Image Processing' },
      { name: 'AOSP Debugging', level: 80, status: 'Platform Stability' },
      { name: 'SELinux & AVC Logs', level: 80, status: 'Security Hardening' },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & Tools',
    icon: Wrench,
    color: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'Clean Architecture & SOLID', level: 92, status: 'Standard Practice' },
      { name: 'Modularization', level: 90, status: 'Feature Scoped' },
      { name: 'Dependency Injection (Hilt/Koin)', level: 88, status: 'Modular DI' },
      { name: 'ADB & Logcat profiling', level: 95, status: 'Deep Diagnostic' },
      { name: 'Firebase & Azure Sync', level: 85, status: 'Cloud Cache Sync' },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('mobile');

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 }
    }
  };

  const selectedCategory = skillCategories.find((cat) => cat.id === activeCategory)!;

  return (
    <section id="skills" className="py-24 px-4 max-w-5xl mx-auto relative">
      {/* Dynamic Glow background */}
      <div className="glow-spot bg-purple-500/5 top-1/4 right-1/4 w-[500px] h-[500px] blur-[150px] pointer-events-none absolute" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2"
        >
          Capabilities
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-heading font-bold"
        >
          Skill Telemetry
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          className="text-neutral-400 max-w-xl mx-auto mt-4 font-light text-sm md:text-base"
        >
          An interactive snapshot of my core development tools and technical specializations.
        </motion.p>
      </div>

      {/* Category selector pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-12 no-print">
        {skillCategories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-3 rounded-full text-xs font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
                isActive
                  ? 'bg-neutral-100 text-neutral-900 border-neutral-100 shadow-lg'
                  : 'bg-neutral-900/50 text-neutral-400 border-neutral-800 hover:text-neutral-200 hover:bg-neutral-800/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Skills display grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -10 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {selectedCategory.skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl flex flex-col justify-between group overflow-hidden relative"
            >
              {/* Colored ambient hover glow */}
              <div className={`absolute -right-16 -top-16 w-32 h-32 bg-gradient-to-br ${selectedCategory.color} opacity-0 group-hover:opacity-10 blur-xl transition-all duration-500`} />
              
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-neutral-200 group-hover:text-neutral-100 transition-colors">
                    {skill.name}
                  </h3>
                  <span className="text-xs text-neutral-500 font-mono mt-1 block">
                    {skill.status}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold font-mono text-neutral-300">
                    {skill.level}%
                  </span>
                </div>
              </div>

              {/* Progress telemetric indicator */}
              <div className="mt-6 w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800/40">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${selectedCategory.color}`}
                />
              </div>

              <div className="flex justify-between items-center mt-3 text-[10px] text-neutral-600 font-mono">
                <span>SYS_PROBE: OK</span>
                <span>RSSI: EXCELLENT</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Print Resume Skills Layout */}
      <div className="print-only mt-8 grid grid-cols-2 gap-4 border-t border-neutral-300 pt-6">
        {skillCategories.map((cat) => (
          <div key={cat.id}>
            <h3 className="font-bold text-neutral-800 text-sm mb-2">{cat.title}</h3>
            <p className="text-xs text-neutral-600">
              {cat.skills.map((s) => s.name).join(', ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
