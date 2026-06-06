import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Navigation, Radio, Scan } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  impact: string;
  tech: string[];
  features: string[];
  mockupType: 'cgm' | 'bike' | 'satellite' | 'scanner';
}

const projects: Project[] = [
  {
    id: 'cgm',
    title: 'Continuous Glucose Monitor (CGM)',
    subtitle: 'Life-critical Healthcare BLE Dashboard',
    problem: 'Process, structure, and display real-time sensor metrics safely in background/foreground transitions with persistent BLE connectivity.',
    impact: 'Engineered stable reconnect handlers and modular Jetpack Compose feature graphs, ensuring 100% reliable patient alert notifications.',
    tech: ['Kotlin', 'Jetpack Compose', 'BLE GATT', 'WorkManager', 'Lifecycle Flow', 'Unit Testing'],
    features: [
      'GATT pairing & secure background reconnection',
      'High-priority medical alarm notifications',
      'Lifecycle-aware stream optimization to prevent memory overhead',
    ],
    mockupType: 'cgm',
  },
  {
    id: 'bike',
    title: 'Electric Bike Companion',
    subtitle: 'Smart Vehicle Telematics & Anti-Theft Navigation',
    problem: 'Build real-time hardware telemetry dashboard, integrate offline map engines, and verify owner identity via facial recognition.',
    impact: 'Optimized BLE connection performance by 30% and introduced offline routing with face lock triggers.',
    tech: ['Kotlin', 'Jetpack Compose', 'TomTom SDK', 'ML Kit', 'TensorFlow Lite', 'BLE Telemetry'],
    features: [
      'Real-time speed & battery level synchronization',
      'Turn-by-turn map navigation powered by TomTom SDK',
      'On-device biometric unlocking via ML Kit face recognition',
    ],
    mockupType: 'bike',
  },
  {
    id: 'satellite',
    title: 'BULLITT Satellite Messenger',
    subtitle: 'Critical SatCom Message Sync Client',
    problem: 'Enable direct message synchronization in low-connectivity/zero-cellular satellite conditions.',
    impact: 'Integrated robust WorkManager sync routines, ensuring stable safety telemetry and delivery under strict bandwidth limitations.',
    tech: ['Kotlin', 'PubNub', 'Firebase FCM', 'Android Services', 'WorkManager', 'Crashlytics'],
    features: [
      'Queue-based message sync for extreme offline scenarios',
      'Background satellite state handshakes and token refreshing',
      'Media/location payload compression and transmission',
    ],
    mockupType: 'satellite',
  },
  {
    id: 'scanner',
    title: 'Secure NFC Scanner & DSI-Avatar',
    subtitle: 'Native Hardware Security & Computer Vision',
    problem: 'Perform NFC-based verification and facial feature scanning with native-layer performance.',
    impact: 'Resolved SELinux system blocks on AOSP layer and optimized native rendering pipelines via JNI.',
    tech: ['AOSP AVD', 'JNI / C++', 'NFC Reader APIs', 'SELinux/AVC Debug', 'Azure Storage'],
    features: [
      'Native image handling bridges for head gesture models',
      'AOSP system permission and SELinux AVC audit repairs',
      'Secure cryptographic ID validation matching Azure Cloud Sync',
    ],
    mockupType: 'scanner',
  },
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState(projects[0].id);

  const activeProject = projects.find((p) => p.id === activeTab)!;

  // Renders beautiful, fully customized CSS/SVG mockups representing actual screenshots
  const renderMockup = (type: string) => {
    switch (type) {
      case 'cgm':
        return (
          <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-5 relative overflow-hidden">
            {/* Status bar */}
            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
              <span>CGM_DEVICE: ONLINE</span>
              <span>100% Sync</span>
            </div>
            
            {/* Blood Glucose Circle */}
            <div className="flex flex-col items-center justify-center my-auto relative z-10">
              <div className="w-36 h-36 rounded-full border-4 border-emerald-500/30 border-t-emerald-400 flex flex-col items-center justify-center bg-emerald-950/20 shadow-2xl shadow-emerald-500/20">
                <span className="text-4xl font-heading font-extrabold text-emerald-400">114</span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 mt-1">mg/dL</span>
              </div>
              <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Normal Range</span>
              </div>
            </div>

            {/* Sparkline Graph */}
            <div className="h-20 w-full bg-neutral-900/50 rounded-xl border border-neutral-800/80 p-3 relative flex flex-col justify-between">
              <div className="text-[10px] text-neutral-400 font-mono flex justify-between">
                <span>SENSOR STABILIZATION</span>
                <span>8h History</span>
              </div>
              <svg className="w-full h-8" viewBox="0 0 100 20">
                <path
                  d="M0 15 Q 20 8, 40 12 T 80 5 T 100 8"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="8" r="3" fill="#10b981" />
              </svg>
            </div>
          </div>
        );
      case 'bike':
        return (
          <div className="w-full h-full bg-neutral-950 flex flex-col justify-between p-5 relative overflow-hidden">
            {/* Status bar */}
            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
              <span>E-BIKE_LINK: STABLE</span>
              <span>RSSI: 94%</span>
            </div>

            {/* Telemetry info */}
            <div className="my-auto grid grid-cols-2 gap-3 relative z-10">
              <div className="p-3 bg-neutral-900/60 rounded-xl border border-neutral-800 flex flex-col justify-center">
                <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Speed</span>
                <div className="flex items-baseline mt-1">
                  <span className="text-3xl font-heading font-extrabold text-neutral-100">32</span>
                  <span className="text-xs text-neutral-400 ml-1">km/h</span>
                </div>
              </div>
              <div className="p-3 bg-neutral-900/60 rounded-xl border border-neutral-800 flex flex-col justify-center">
                <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Battery</span>
                <div className="flex items-baseline mt-1">
                  <span className="text-3xl font-heading font-extrabold text-blue-400">82</span>
                  <span className="text-xs text-neutral-400 ml-1">%</span>
                </div>
              </div>
              <div className="col-span-2 p-3 bg-neutral-900/60 rounded-xl border border-neutral-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Navigation className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-neutral-300">Downtown Route</span>
                </div>
                <span className="text-xs font-semibold text-neutral-400">12 mins left</span>
              </div>
            </div>

            {/* Weather / Bottom panel */}
            <div className="p-2.5 bg-neutral-900/40 rounded-xl border border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400 font-mono">
              <span>TEMP: 24°C</span>
              <span>ANTI-THEFT: LOCKED</span>
            </div>
          </div>
        );
      case 'satellite':
        return (
          <div className="w-full h-full bg-sky-950/20 flex flex-col justify-between p-5 relative overflow-hidden">
            {/* Status bar */}
            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
              <span>BANDWIDTH: SAT_CON</span>
              <span className="text-sky-400 flex items-center gap-1">
                <Radio className="w-3 h-3 animate-pulse" /> Connected
              </span>
            </div>

            {/* Chat Bubble Simulation */}
            <div className="my-auto flex flex-col gap-3 relative z-10">
              <div className="self-start max-w-[80%] p-3 rounded-2xl bg-neutral-900 text-xs text-neutral-300 border border-neutral-800">
                Tracking team location. Standby.
              </div>
              <div className="self-end max-w-[80%] p-3 rounded-2xl bg-sky-600 text-xs text-white shadow-lg">
                Position logged: Lat 17.68° N, Long 83.21° E. Send SOS?
              </div>
              <div className="self-start max-w-[80%] p-3 rounded-2xl bg-neutral-900 text-xs text-neutral-300 border border-neutral-800">
                Stand down. Routine sync OK.
              </div>
            </div>

            {/* Satellite details */}
            <div className="p-2.5 bg-neutral-900/80 rounded-xl border border-neutral-800 flex items-center justify-between text-[9px] text-neutral-500 font-mono">
              <span>WORKMANAGER_QUEUE: 0</span>
              <span>BATTERY_SAVER: ACTIVE</span>
            </div>
          </div>
        );
      case 'scanner':
        return (
          <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-5 relative overflow-hidden">
            {/* Status bar */}
            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
              <span>NFC_CHIP: ENGAGED</span>
              <span>AOSP_SELINUX: SECURE</span>
            </div>

            {/* Scan animation */}
            <div className="my-auto flex flex-col items-center justify-center relative z-10">
              <div className="w-24 h-24 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center relative overflow-hidden group">
                <Scan className="w-10 h-10 text-indigo-400 animate-pulse" />
                {/* Simulated scan line */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-indigo-400 shadow-md shadow-indigo-500 animate-[bounce_2s_infinite]" />
              </div>
              <span className="text-xs font-semibold text-neutral-300 mt-4">Place ID near sensor</span>
            </div>

            {/* Security log */}
            <div className="p-2 bg-neutral-900/50 rounded-lg border border-neutral-800 flex justify-between items-center text-[9px] text-neutral-400 font-mono">
              <span>JNI_BRIDGE: SUCCESS</span>
              <span className="text-emerald-500 font-semibold">AZURE_SYNC: OK</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 px-4 max-w-6xl mx-auto relative">
      <div className="glow-spot bg-blue-500/5 bottom-1/4 left-1/4 w-[600px] h-[600px] blur-[180px] pointer-events-none absolute" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2"
        >
          Product Showcase
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-heading font-bold"
        >
          Keynote Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          className="text-neutral-400 max-w-xl mx-auto mt-4 font-light text-sm md:text-base"
        >
          A selection of production-scale applications resolving integration, connectivity, and reliability challenges.
        </motion.p>
      </div>

      {/* Grid Layout containing selector tabs and project display card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Selector Panel */}
        <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 no-print">
          {projects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setActiveTab(proj.id)}
              className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer min-w-[240px] flex-shrink-0 lg:min-w-0 ${
                activeTab === proj.id
                  ? 'bg-neutral-900 text-white border-neutral-700/80 shadow-xl'
                  : 'bg-neutral-950/30 text-neutral-400 border-neutral-900/60 hover:text-neutral-200 hover:bg-neutral-900/20'
              }`}
            >
              <h3 className="font-heading font-bold text-sm md:text-base leading-tight">
                {proj.title}
              </h3>
              <p className="text-[11px] text-neutral-500 font-mono mt-1">
                {proj.subtitle}
              </p>
            </button>
          ))}
        </div>

        {/* Detailed Showcase Card */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-6 md:p-8 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* Telemetry Mockup */}
              <div className="md:col-span-5 flex justify-center no-print">
                <div className="w-60 h-[480px] rounded-[36px] bg-neutral-900 p-2.5 border-[6px] border-neutral-800 shadow-2xl relative flex-shrink-0">
                  {/* Speaker Notch */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 bg-neutral-900 rounded-full z-20 flex items-center justify-center">
                    <div className="w-8 h-1 bg-neutral-800 rounded-full" />
                  </div>
                  {/* Screen Content Container */}
                  <div className="w-full h-full rounded-[26px] overflow-hidden border border-neutral-800 bg-black">
                    {renderMockup(activeProject.mockupType)}
                  </div>
                </div>
              </div>

              {/* Text Description Content */}
              <div className="md:col-span-7 flex flex-col justify-between h-full py-2">
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-neutral-100">
                    {activeProject.title}
                  </h3>
                  <span className="text-xs text-blue-400 font-mono block mt-1">
                    {activeProject.subtitle}
                  </span>
                  
                  {/* Problem & Impact */}
                  <div className="mt-5 space-y-4">
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-500 font-mono">The Challenge</h4>
                      <p className="text-neutral-300 font-light text-xs md:text-sm mt-1 leading-relaxed">
                        {activeProject.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-500 font-mono">Core Impact</h4>
                      <p className="text-emerald-400 font-medium text-xs md:text-sm mt-1 leading-relaxed">
                        {activeProject.impact}
                      </p>
                    </div>
                  </div>

                  {/* Tech stack badges */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key features */}
                <div className="mt-6 border-t border-neutral-900 pt-5">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-500 font-mono mb-2">Key Accomplishments</h4>
                  <ul className="space-y-1.5">
                    {activeProject.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-neutral-400 leading-normal">
                        <CheckCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Print Resume Projects Layout */}
      <div className="print-only mt-8 border-t border-neutral-300 pt-6">
        <h3 className="font-bold text-neutral-800 text-sm mb-4">Key Projects Details</h3>
        <div className="space-y-4">
          {projects.map((proj) => (
            <div key={proj.id} className="text-xs text-neutral-600">
              <span className="font-semibold text-neutral-800">{proj.title}</span> — {proj.subtitle}
              <p className="mt-1"><strong className="text-neutral-700">Tech Stack:</strong> {proj.tech.join(', ')}</p>
              <p className="mt-1"><strong className="text-neutral-700">Problem:</strong> {proj.problem}</p>
              <p className="mt-0.5"><strong className="text-neutral-700">Impact:</strong> {proj.impact}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
