import { motion } from 'framer-motion';
import { Briefcase, Calendar, Star } from 'lucide-react';

interface TimelineItem {
  id: number;
  period: string;
  title: string;
  company: string;
  achievements: string[];
  skills: string[];
}

const experienceData: TimelineItem[] = [
  {
    id: 1,
    period: 'Aug 2022 – Present',
    title: 'Senior Mobile Engineer (Android Developer)',
    company: 'Innominds Software (CGM, E-Bike, Satellite & IoT)',
    achievements: [
      'Developed healthcare CGM BLE system supporting real-time background sensor syncing, device pairing, and critical patient alerts.',
      'Optimized BLE telemetry streams on an E-Bike dashboard project, boosting data throughput performance by 30%.',
      'Engineered location tracking and message synchronization algorithms for BULLITT Satellite Messenger over low-connectivity networks.',
      'Designed clean modular architectures using Riverpod and Jetpack Compose to support multi-device interfaces with minimal code duplication.',
    ],
    skills: ['Kotlin', 'Jetpack Compose', 'BLE GATT', 'TomTom SDK', 'Riverpod', 'TensorFlow Lite', 'WorkManager'],
  },
  {
    id: 2,
    period: 'Apr 2022 – Aug 2022',
    title: 'Secure Systems & NFC Developer',
    company: 'PFU-ID Secure Scanner Project',
    achievements: [
      'Designed and programmed a secure Android platform for NFC document scanning and identity verification.',
      'Created native driver integrations and secure encryption checks for offline and online sync states.',
      'Integrated Azure Cloud APIs to sync encrypted user data safely, conforming to strict security protocols.',
    ],
    skills: ['Android SDK', 'NFC Hardware APIs', 'Azure Cloud Services', 'Cryptographic Security'],
  },
  {
    id: 3,
    period: 'Dec 2021 – Apr 2022',
    title: 'Native Android & AOSP Specialist',
    company: 'DSI-Avatar Solution',
    achievements: [
      'Built custom Android camera pipelines for facial gesture recognition models.',
      'Coded performance-critical C++ logic utilizing JNI to speed up image rendering.',
      'Resolved AOSP-level crashes, SELinux policies (AVC warnings), and system service stability.',
    ],
    skills: ['AOSP', 'JNI / C++', 'SELinux Debugging', 'Camera2 API', 'Native Image Processing'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 max-w-4xl mx-auto relative">
      <div className="glow-spot bg-purple-500/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[150px] pointer-events-none absolute" />

      {/* Header */}
      <div className="text-center mb-20">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2"
        >
          History
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-heading font-bold"
        >
          Professional Timeline
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          className="text-neutral-400 max-w-xl mx-auto mt-4 font-light text-sm md:text-base"
        >
          Over 5 years of scaling mobile systems and launching critical IoT interfaces.
        </motion.p>
      </div>

      {/* Timeline track */}
      <div className="relative border-l border-neutral-800 ml-4 md:ml-32 pl-6 md:pl-10 space-y-16">
        {experienceData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative"
          >
            {/* Timeline bullet icon */}
            <span className="absolute -left-[39px] md:-left-[55px] top-1.5 w-6 h-6 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-blue-400 shadow-lg no-print">
              <Briefcase className="w-3.5 h-3.5" />
            </span>

            {/* Time period floating label on desktop */}
            <div className="hidden md:block absolute -left-[160px] top-2 text-right w-[110px]">
              <span className="text-xs font-semibold text-neutral-500 font-mono flex items-center justify-end gap-1.5">
                <Calendar className="w-3 h-3" /> {item.period.replace(' – ', '-')}
              </span>
            </div>

            {/* Experience Card */}
            <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-4">
                <div>
                  {/* Period label for mobile */}
                  <span className="md:hidden text-xs font-semibold text-neutral-500 font-mono flex items-center gap-1.5 mb-2">
                    <Calendar className="w-3 h-3" /> {item.period}
                  </span>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-neutral-100 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-blue-400 font-mono mt-1">
                    {item.company}
                  </p>
                </div>
              </div>

              {/* Achievements Bullet List */}
              <ul className="space-y-3 mt-6">
                {item.achievements.map((ach, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-neutral-300 font-light leading-relaxed">
                    <Star className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies summary */}
              <div className="mt-8 border-t border-neutral-900 pt-5 flex flex-wrap gap-1.5">
                {item.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400 rounded-md"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Print Resume Experience Layout */}
      <div className="print-only mt-8 border-t border-neutral-300 pt-6">
        <h3 className="font-bold text-neutral-800 text-sm mb-4">Professional Experience</h3>
        <div className="space-y-6">
          {experienceData.map((item) => (
            <div key={item.id} className="text-xs text-neutral-600">
              <div className="flex justify-between font-semibold text-neutral-800">
                <span>{item.title} — {item.company}</span>
                <span>{item.period}</span>
              </div>
              <ul className="list-disc pl-4 mt-2 space-y-1">
                {item.achievements.map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
