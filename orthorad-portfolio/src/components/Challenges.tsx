import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Bug, ChevronDown, ChevronUp, Wrench, AlertTriangle } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const challenges = [
  {
    id: 1,
    title: 'Computationally Expensive Feature Extraction',
    category: 'Performance',
    severity: 'high',
    icon: '⏱️',
    what: 'Extracting a 26,357-dimensional radiomic feature vector from each image was computationally intensive. Running feature extraction for 3,746 images repeatedly during development made iteration very slow.',
    why: 'Six feature families (HOG, GLCM, LBP, Intensity, FFT, Gabor) each require non-trivial computation per image, and no extraction cache existed in the initial design.',
    approach: 'Extracted features once and saved the resulting NumPy arrays as .npy cache files. Subsequent pipeline runs loaded the cache directly, reducing iteration time from hours to seconds.',
    learned: 'Separating expensive preprocessing from downstream model training is essential for iterative ML development. Cache invalidation strategy (by split version) must be built in from the start.',
  },
  {
    id: 2,
    title: 'Logistic Regression ConvergenceWarning',
    category: 'Numerical',
    severity: 'medium',
    icon: '⚠️',
    what: "scikit-learn raised ConvergenceWarning: 'lbfgs failed to converge (status=1); STOP: TOTAL NO. of ITERATIONS REACHED LIMIT' during Logistic Regression training.",
    why: 'The default max_iter of 100 was insufficient for the solver to converge on the multi-class 50-dimensional problem. The lbfgs solver requires more iterations when feature scaling is not perfect or when classes are hard to separate.',
    approach: 'Increased max_iter to 1,000. Investigated whether the warning indicated a true optimisation failure or a soft stopping criterion. Documented the warning in the error log for transparency.',
    learned: 'ConvergenceWarnings should not be silently suppressed. The final Logistic Regression result is usable but its optimality is not guaranteed under these conditions.',
  },
  {
    id: 3,
    title: 'Shell Wildcard Issues During Artifact Verification',
    category: 'Environment',
    severity: 'low',
    icon: '🐚',
    what: 'Shell wildcard expansion (e.g., ls models/*.pkl) behaved differently across team members\' environments (Windows PowerShell vs. bash), causing artifact verification scripts to fail silently.',
    why: "PowerShell does not expand glob patterns the same way bash does. Scripts written assuming POSIX shell semantics failed on Windows because *.pkl was passed as a literal string rather than being expanded.",
    approach: "Replaced wildcard-based verification with Python-based glob (glob.glob) calls within verification scripts, making them portable across both environments. Documented the discrepancy.",
    learned: "Cross-platform team projects must use language-level file operations rather than shell wildcards for portability. PowerShell and bash are not interchangeable for scripting purposes.",
  },
  {
    id: 4,
    title: 'Scikit-learn Deprecation Warnings',
    category: 'Compatibility',
    severity: 'low',
    icon: '🔧',
    what: 'Multiple scikit-learn DeprecationWarnings appeared regarding parameter names and API changes between versions (e.g., n_features_in_ behaviour, SelectFromModel API).',
    why: 'The project used scikit-learn 1.6.1, which introduced breaking changes compared to older tutorial code referenced during initial development.',
    approach: 'Updated all affected code to use the current 1.6.1 API. Pinned library versions in requirements.txt to prevent silent upgrades from introducing new incompatibilities.',
    learned: "Always pin dependency versions. DeprecationWarnings are early warnings of future breaking changes and should be addressed proactively rather than suppressed.",
  },
  {
    id: 5,
    title: 'Label Encoding Mismatch',
    category: 'Data',
    severity: 'high',
    icon: '🏷️',
    what: "The manifest CSV stored class labels as strings ('Normal', 'Benign', 'Malignant'). LabelEncoder applied during model training produced a numeric mapping (0, 1, 2) that did not match the assumed alphabetical order across all pipeline stages.",
    why: "LabelEncoder sorts labels alphabetically by default: Benign→0, Malignant→1, Normal→2. Some pipeline stages assumed Normal=0, which caused confusion matrix rows and columns to be mis-labelled.",
    approach: 'Explicitly specified the label order in LabelEncoder.fit() and saved the fitted encoder as a .pkl artifact alongside models to ensure consistent label mapping across training and evaluation.',
    learned: "Never assume label encoder order. Always persist the fitted encoder and use it for all decode operations throughout the pipeline lifecycle.",
  },
  {
    id: 6,
    title: 'Ensemble Artifact Assembly',
    category: 'Integration',
    severity: 'medium',
    icon: '🔗',
    what: 'Assembling the soft-voting ensemble required all three independently trained model artifacts (svm.pkl, rf.pkl, xgb.pkl) plus the fitted scaler and selector to be loaded consistently at inference time.',
    why: "Each model was trained by a different team member using their local environment. Ensuring all artifacts were serialised with compatible scikit-learn and pickle versions required explicit coordination.",
    approach: 'Established a shared artifacts/ directory convention, documented the expected pickle format in the project guide, and added a pre-inference artifact integrity check in the ensemble loader.',
    learned: "In multi-contributor ML projects, model artifact versioning and serialisation compatibility must be treated as a first-class concern, not an afterthought.",
  },
];

const severityColors: Record<string, string> = {
  high: 'text-red-400 border-red-500/30 bg-red-500/5',
  medium: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
  low: 'text-blue-400 border-blue-500/30 bg-blue-500/5',
};

export default function Challenges() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section id="challenges" className="relative py-24 section-sep" style={{ background: 'var(--bg-base)' }}>
      <div className="absolute inset-0 bg-grid" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">11 — Engineering Challenges</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              Challenges &amp; <span className="gradient-text">Learnings</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              Real issues encountered during development, drawn from the OrthoRad Development,
              Troubleshooting and Error Log. Each entry explains what happened, why, and what was done.
            </p>
          </div>
        </FadeIn>

        <div className="space-y-3">
          {challenges.map((c, i) => (
            <FadeIn key={c.id} delay={i * 0.06}>
              <button
                onClick={() => setOpenId(openId === c.id ? null : c.id)}
                className="w-full text-left"
              >
                <div
                  className={`rounded-xl border p-5 transition-all hover:-translate-y-0.5 ${openId === c.id ? 'border-electric-500/30' : 'border-white/5'}`}
                  style={{ background: openId === c.id ? 'rgba(14,165,233,0.04)' : 'var(--bg-surface)' }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="text-xl shrink-0">{c.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-white text-sm">{c.title}</h3>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border ${severityColors[c.severity]}`}>
                            {c.severity}
                          </span>
                          <span className="tag text-xs">{c.category}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-slate-500 shrink-0">
                      {openId === c.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>

                  <AnimatePresence>
                    {openId === c.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 pt-5 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div>
                            <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-2">What Happened</div>
                            <p className="text-slate-400 text-sm leading-relaxed">{c.what}</p>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-2">Why It Happened</div>
                            <p className="text-slate-400 text-sm leading-relaxed">{c.why}</p>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-2">Approach Taken</div>
                            <p className="text-slate-400 text-sm leading-relaxed">{c.approach}</p>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-2">What Was Learned</div>
                            <p className="text-slate-400 text-sm leading-relaxed">{c.learned}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
