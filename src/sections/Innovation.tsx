import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ShieldAlert, Binary } from 'lucide-react';

interface LabItem {
  id: string;
  title: string;
  tagline: string;
  icon: any;
  tech: string[];
  snippet: string;
  description: string;
  flowSteps: string[];
}

const labsData: LabItem[] = [
  {
    id: 'jni',
    title: 'JNI Native Bridges',
    tagline: 'Direct C++ interfaces bypassing JVM overhead',
    icon: Binary,
    tech: ['JNI / C++', 'Native Memory Buffers', 'Bitmap Buffers', 'OpenCV'],
    description: 'Bypassing Java Virtual Machine overhead by processing camera frames directly in native memory space. Essential for latency-critical gesture recognition or custom camera pipelines.',
    snippet: `// Native C++ Image Processing Bridge
JNIEXPORT void JNICALL
Java_com_avatar_dsi_NativeBridge_processFrame(
    JNIEnv* env, jobject clazz, 
    jobject byteBuffer, jint width, jint height) {
  
  // Bind direct byte buffer pointers without copying memory
  void* pixelAddress = env->GetDirectBufferAddress(byteBuffer);
  if (!pixelAddress) return;

  cv::Mat frame(height, width, CV_8UC4, pixelAddress);
  
  // Invoke native OpenCV pipeline
  detectFacialExpressions(frame);
}`,
    flowSteps: [
      'Java Camera2 API intercepts frames',
      'Zero-copy pointer bound to DirectByteBuffer',
      'JNI bridge invokes native OpenCV library',
      'Facial expression vector classification returns'
    ]
  },
  {
    id: 'tflite',
    title: 'On-Device AI/ML Inference',
    tagline: 'Embedded TensorFlow Lite & ML Kit structures',
    icon: Eye,
    tech: ['TensorFlow Lite', 'ML Kit', 'GpuDelegate', 'Custom Quantized Models'],
    description: 'Compressing and deploying face detection/recognition models onto edge devices. Integrated directly with Android hardware delegates for optimized GPU inference.',
    snippet: `// Initialize TensorFlow Lite Interpreter on GPU
val options = Interpreter.Options().apply {
  val gpuDelegate = GpuDelegate()
  addDelegate(gpuDelegate)
  setNumThreads(4)
}

val tflite = Interpreter(loadModelFile(context, "face_rec.tflite"), options)
val inputBuffer = ByteBuffer.allocateDirect(1 * 224 * 224 * 3 * 4) // FP32
tflite.run(inputBuffer, outputBuffer)`,
    flowSteps: [
      'ML Kit returns face bounding contours',
      'Cropped sub-bitmap converted to float array buffer',
      'TensorFlow Lite executes local model execution',
      'Unlock vehicle triggers via similarity metric check'
    ]
  },
  {
    id: 'aosp',
    title: 'AOSP Security Hardening',
    tagline: 'Custom SELinux policy debugging and custom OS builds',
    icon: ShieldAlert,
    tech: ['AOSP', 'SELinux / AVC Audits', 'Native Daemons', 'System Server'],
    description: 'Configuring custom system builds to interact with custom peripherals. Solved system-level blocks by rewriting device-specific security rule sets.',
    snippet: `# Custom SELinux policy (te file) for custom NFC scanner daemon
type nfc_scanner_daemon, domain;
type nfc_scanner_daemon_exec, exec_type, file_type, system_file_type;

init_daemon_domain(nfc_scanner_daemon)

# Grant access to system hardware node
allow nfc_scanner_daemon nfc_device:chr_file rw_file_perms;
allow nfc_scanner_daemon binder_device:chr_file { read write ioctl };`,
    flowSteps: [
      'Audit log captures SELinux AVC warnings',
      'Identify missing permission rules on node',
      'Draft custom security policies (.te policies)',
      'Recompile boot image for custom target build'
    ]
  }
];

export default function Innovation() {
  const [activeTab, setActiveTab] = useState('jni');

  const activeItem = labsData.find((item) => item.id === activeTab)!;
  const Icon = activeItem.icon;

  return (
    <section id="innovation" className="py-24 px-4 max-w-6xl mx-auto relative">
      <div className="glow-spot bg-blue-500/5 top-1/3 right-1/4 w-[600px] h-[600px] blur-[150px] pointer-events-none absolute" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2"
        >
          Engineering Sandbox
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-heading font-bold"
        >
          Innovation Labs
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          className="text-neutral-400 max-w-xl mx-auto mt-4 font-light text-sm md:text-base"
        >
          Deep system audits, native pipelines, and hardware interface programming.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left selector sidebar */}
        <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 no-print">
          {labsData.map((item) => {
            const ItemIcon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer min-w-[240px] flex-shrink-0 lg:min-w-0 flex items-center gap-4 ${
                  isActive
                    ? 'bg-neutral-900 text-white border-neutral-700/80 shadow-xl'
                    : 'bg-neutral-950/30 text-neutral-400 border-neutral-900/60 hover:text-neutral-200 hover:bg-neutral-900/20'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${isActive ? 'bg-blue-500/10 text-blue-400' : 'bg-neutral-900 text-neutral-500'} transition-colors`}>
                  <ItemIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm md:text-base leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-neutral-500 font-mono mt-0.5">
                    {item.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right dashboard details */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-6 md:p-8 rounded-3xl h-full flex flex-col justify-between"
          >
            <div>
              {/* Header inside details */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-neutral-100">
                    {activeItem.title}
                  </h3>
                  <span className="text-xs text-neutral-500 font-mono">{activeItem.tagline}</span>
                </div>
              </div>

              <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-light mb-6">
                {activeItem.description}
              </p>

              {/* Grid with Flowchart Steps and Code Snippet */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Code snippet block */}
                <div className="relative rounded-2xl overflow-hidden border border-neutral-900 bg-[#0c0c0e] p-4 text-[10px] md:text-[11px] font-mono leading-normal text-neutral-300 no-print">
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-neutral-900 text-[8px] text-neutral-500 border border-neutral-800">
                    CODE_LOG
                  </div>
                  <pre className="overflow-x-auto select-none mt-2">
                    <code>{activeItem.snippet}</code>
                  </pre>
                </div>

                {/* Workflow logic */}
                <div className="space-y-4">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-500 font-mono">
                    Runtime Execution flow
                  </h4>
                  <div className="relative border-l border-neutral-900 pl-4 space-y-4 ml-1.5 mt-2">
                    {activeItem.flowSteps.map((step, i) => (
                      <div key={i} className="relative text-xs">
                        {/* Bullet count */}
                        <span className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-neutral-900 border border-neutral-800 text-[9px] font-bold font-mono text-blue-400 flex items-center justify-center">
                          {i + 1}
                        </span>
                        <p className="text-neutral-300 font-light leading-relaxed">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Badges footer */}
            <div className="mt-8 pt-5 border-t border-neutral-950 flex flex-wrap gap-1.5">
              {activeItem.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 bg-neutral-950 border border-neutral-900 text-[10px] font-mono text-neutral-500 rounded-md"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
