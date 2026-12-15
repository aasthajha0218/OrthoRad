import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Database, FlaskConical, BarChart3 } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const members = [
  {
    name: 'Sidhant Gautam',
    part: 'Part 1',
    role: 'System Architecture & Ensemble',
    icon: <Code2 size={20} className="text-violet-400" />,
    color: 'border-violet-500/30 bg-violet-500/5',
    accent: 'text-violet-400',
    initials: 'SG',
    initialsColor: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    responsibilities: [
      'Overall system architecture and configuration',
      'XGBoost classifier implementation and tuning',
      'Equal-weight soft-voting ensemble integration',
      'Streamlit demonstration application development',
      'Pipeline orchestration and artifact management',
    ],
    files: ['src/models/xgboost_model.py', 'src/ensemble.py', 'app/streamlit_app.py'],
  },
  {
    name: 'Aastha Jha',
    part: 'Part 2',
    role: 'Data Engineering & Preprocessing',
    icon: <Database size={20} className="text-electric-400" />,
    color: 'border-electric-500/30 bg-electric-500/5',
    accent: 'text-electric-400',
    initials: 'AJ',
    initialsColor: 'bg-electric-500/15 text-electric-400 border-electric-500/30',
    highlight: true,
    responsibilities: [
      'BTXRD dataset ingestion and manifest audit',
      'Image-path validation and corrupt file detection',
      'Stratified 70/10/20 dataset split (outputs/manifest.csv)',
      'Image preprocessing pipeline — grayscale, padding, 224×224 resize',
      'CLAHE contrast enhancement implementation',
      'Logistic Regression baseline training and evaluation',
      'Reproducibility utilities and fixed random seed management',
    ],
    files: ['src/data_loader.py', 'src/preprocessor.py', 'src/utils.py', 'outputs/manifest.csv'],
  },
  {
    name: 'Shivam Aditya Singh',
    part: 'Part 3',
    role: 'Radiomic Features & SVM',
    icon: <FlaskConical size={20} className="text-cyan-400" />,
    color: 'border-cyan-500/30 bg-cyan-500/5',
    accent: 'text-cyan-400',
    initials: 'SS',
    initialsColor: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    responsibilities: [
      'Complete radiomic feature extraction pipeline',
      '26,357-dimensional feature vector design and implementation',
      'HOG, GLCM, LBP, Intensity Statistics, FFT Radial, Gabor features',
      'SelectFromModel feature selection (top-50 features)',
      'SMOTETomek class imbalance handling integration',
      'RBF-SVM implementation with probability calibration',
      'Feature cache (NumPy .npy) for computational efficiency',
    ],
    files: ['src/feature_extractor.py', 'src/models/svm_model.py', 'outputs/features_*.npy'],
  },
  {
    name: 'Sakshi Singh',
    part: 'Part 4',
    role: 'Evaluation & Testing',
    icon: <BarChart3 size={20} className="text-emerald-400" />,
    color: 'border-emerald-500/30 bg-emerald-500/5',
    accent: 'text-emerald-400',
    initials: 'SS2',
    initialsColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    responsibilities: [
      'Held-out test set model evaluation across all models',
      'Binary malignant threshold sensitivity experiments',
      'Centre-wise evaluation (Random Forest only)',
      'Leave-One-Centre-Out (LOCO) evaluation (Random Forest only)',
      'Unit testing for pipeline components',
      'Random Forest classifier implementation',
      'Confusion matrix, ROC-AUC, and reporting',
    ],
    files: ['src/models/rf_model.py', 'src/evaluator.py', 'tests/unit_tests.py', 'outputs/evaluation_*.json'],
  },
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 section-sep" style={{ background: 'var(--bg-surface)' }}>
      <div className="absolute inset-0 bg-grid" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">08 — Team</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              Project <span className="gradient-text">Contributors</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              OrthoRad was developed as a four-part collaborative project. Each member owned a
              distinct phase of the pipeline, with clearly defined responsibilities.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {members.map((m, i) => (
            <FadeIn key={m.name} delay={i * 0.1}>
              <div className={`rounded-2xl border p-6 h-full flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg ${m.color} ${m.highlight ? 'ring-1 ring-electric-500/20' : ''}`}>
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center font-bold text-sm shrink-0 ${m.initialsColor}`}>
                    {m.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-white text-base">{m.name}</h3>
                      {m.highlight && <span className="tag text-xs">Portfolio Author</span>}
                    </div>
                    <div className={`text-sm font-medium ${m.accent} mt-0.5`}>{m.role}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{m.part}</div>
                  </div>
                  <div className="ml-auto">{m.icon}</div>
                </div>

                {/* Responsibilities */}
                <div className="mb-5 flex-1">
                  <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-3">Responsibilities</div>
                  <ul className="space-y-2">
                    {m.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className={`${m.accent} mt-1 text-xs shrink-0`}>▸</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Files */}
                <div className="pt-4 border-t border-white/5">
                  <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-2">Key Files</div>
                  <div className="flex flex-wrap gap-1.5">
                    {m.files.map((f) => (
                      <span key={f} className="font-mono text-xs bg-navy-950/60 border border-white/5 text-slate-400 px-2 py-1 rounded">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
