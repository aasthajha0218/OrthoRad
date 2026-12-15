import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FolderOpen, FileCode, FileText, Wrench } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const timeline = [
  {
    step: '01',
    title: 'Dataset Audit & Path Validation',
    description: 'Inspected the BTXRD directory structure, verified every image path, checked for corrupt or unreadable files, and catalogued the final 3,746 valid radiographs. Confirmed class labels derived from folder names.',
    output: 'Cleaned manifest with 3,746 entries',
    color: 'border-blue-500/40 bg-blue-500/5',
    dot: 'bg-blue-400',
  },
  {
    step: '02',
    title: 'Stratified Dataset Split',
    description: 'Implemented the 70/10/20 stratified split preserving the class proportions (Normal: 50.2%, Benign: 40.7%, Malignant: 9.1%) across all three partitions. Used sklearn\'s train_test_split with stratify parameter and random_state=42.',
    output: 'Train: 2,621 · Val: 375 · Test: 750',
    color: 'border-indigo-500/40 bg-indigo-500/5',
    dot: 'bg-indigo-400',
  },
  {
    step: '03',
    title: 'Manifest Construction',
    description: 'Created outputs/manifest.csv mapping each image file path to its class label and split assignment. This manifest became the single source of truth for all downstream pipeline stages.',
    output: 'outputs/manifest.csv',
    color: 'border-violet-500/40 bg-violet-500/5',
    dot: 'bg-violet-400',
  },
  {
    step: '04',
    title: 'Image Preprocessing Pipeline',
    description: 'Built src/preprocessor.py implementing the full preprocessing chain: RGB-to-grayscale conversion, aspect-ratio-preserving square padding with zero-fill, resize to 224×224, CLAHE contrast enhancement, and normalisation to [0,1].',
    output: 'Standardised 224×224 float arrays',
    color: 'border-cyan-500/40 bg-cyan-500/5',
    dot: 'bg-cyan-400',
  },
  {
    step: '05',
    title: 'CLAHE Contrast Enhancement',
    description: 'Configured and applied Contrast Limited Adaptive Histogram Equalization (clipLimit=2.0, tileGridSize=8×8). CLAHE enhances local contrast in the bone structure and periosteal regions, making subtle radiomic features more discriminable.',
    output: 'Enhanced local tissue contrast',
    color: 'border-teal-500/40 bg-teal-500/5',
    dot: 'bg-teal-400',
  },
  {
    step: '06',
    title: 'Utility Functions & Reproducibility',
    description: 'Implemented src/utils.py with shared helper functions, global random seed management (seed=42 for NumPy, Python random, and scikit-learn), and reusable path-handling utilities used across all project modules.',
    output: 'src/utils.py — shared utilities',
    color: 'border-electric-500/40 bg-electric-500/5',
    dot: 'bg-electric-400',
  },
  {
    step: '07',
    title: 'Logistic Regression Baseline',
    description: 'Trained and evaluated Logistic Regression on the balanced, selected 50-feature input. Investigated numerical convergence warnings, documented the ConvergenceWarning related to max_iter, and evaluated performance across all standard metrics.',
    output: 'Baseline: 51.60% accuracy · 55.10% malignant recall',
    color: 'border-green-500/40 bg-green-500/5',
    dot: 'bg-green-400',
  },
];

const files = [
  {
    name: 'src/data_loader.py',
    icon: <FileCode size={14} className="text-electric-400" />,
    desc: 'BTXRD ingestion, manifest construction, path validation, stratified split',
  },
  {
    name: 'src/preprocessor.py',
    icon: <Wrench size={14} className="text-electric-400" />,
    desc: 'Grayscale conversion, square padding, resize, CLAHE, normalisation',
  },
  {
    name: 'src/utils.py',
    icon: <FileCode size={14} className="text-electric-400" />,
    desc: 'Shared utilities, random seed management, path helpers',
  },
  {
    name: 'outputs/manifest.csv',
    icon: <FileText size={14} className="text-electric-400" />,
    desc: 'Audited dataset manifest — image paths, labels, split assignments',
  },
];

export default function MyContribution() {
  return (
    <section id="my-contribution" className="relative py-24 section-sep" style={{ background: 'var(--bg-base)' }}>
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">09 — Individual Contribution</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              Aastha Jha — <span className="gradient-text">Part 2</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              Data Engineering, Image Preprocessing, and Baseline Modelling. My role was to transform
              raw BTXRD radiographs into clean, standardised, model-ready input — the foundation that
              every other pipeline stage depended on.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <FadeIn delay={0.05}>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <FolderOpen size={16} className="text-electric-400" />
                Development Journey
              </h3>
            </FadeIn>
            <div className="space-y-4">
              {timeline.map((step, i) => (
                <FadeIn key={step.step} delay={0.1 + i * 0.07}>
                  <div className={`rounded-xl border p-5 ${step.color} transition-all hover:-translate-y-0.5`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-8 h-8 rounded-lg ${step.dot} flex items-center justify-center text-xs font-black text-navy-950 shrink-0`}>
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white text-sm mb-1">{step.title}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed mb-2">{step.description}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-electric-500 text-xs">▸</span>
                          <span className="text-electric-300 text-xs font-mono">{step.output}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Files */}
            <FadeIn delay={0.1}>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-sm">Authored Files</h3>
                <div className="space-y-3">
                  {files.map((f) => (
                    <div key={f.name} className="flex items-start gap-3">
                      {f.icon}
                      <div>
                        <div className="font-mono text-xs text-electric-300">{f.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{f.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Preprocessing visual */}
            <FadeIn delay={0.2}>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-sm">Preprocessing Chain</h3>
                <div className="space-y-2">
                  {[
                    { step: 'Raw BTXRD image', note: 'Variable sizes, RGB' },
                    { step: 'Grayscale', note: 'Single channel' },
                    { step: 'Square padding', note: 'Aspect ratio preserved' },
                    { step: '224 × 224 resize', note: 'Standardised spatial input' },
                    { step: 'CLAHE', note: 'Enhanced local contrast' },
                    { step: 'Normalise [0,1]', note: 'Float32 pixel range' },
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-electric-500/10 border border-electric-500/30 flex items-center justify-center text-xs font-mono text-electric-400 shrink-0">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <span className="text-white text-xs font-medium">{p.step}</span>
                        <span className="text-slate-500 text-xs ml-2">— {p.note}</span>
                      </div>
                      {i < 5 && <div className="text-electric-500/30 text-xs">↓</div>}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Baseline results */}
            <FadeIn delay={0.3}>
              <div className="glass rounded-2xl p-6 border-l-2 border-electric-500">
                <h3 className="text-white font-semibold mb-4 text-sm">Baseline Results (Logistic Regression)</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Accuracy', val: '51.60%' },
                    { label: 'Macro-F1', val: '0.4710' },
                    { label: 'Balanced Acc.', val: '0.5260' },
                    { label: 'Malignant Recall', val: '55.10%', highlight: true },
                  ].map((r) => (
                    <div key={r.label} className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">{r.label}</span>
                      <span className={`font-mono text-sm font-semibold ${r.highlight ? 'text-emerald-400' : 'text-electric-300'}`}>{r.val}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                  Logistic Regression achieved the highest malignant recall (55.10%) despite the lowest overall accuracy, confirming the precision-recall trade-off.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
