import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const techGroups = [
  {
    category: 'Programming',
    color: 'text-blue-400',
    borderColor: 'border-blue-500/30',
    tech: [
      { name: 'Python 3.9.6', desc: 'Core language', badge: '3.9.6' },
    ],
  },
  {
    category: 'Machine Learning',
    color: 'text-violet-400',
    borderColor: 'border-violet-500/30',
    tech: [
      { name: 'Scikit-learn', desc: 'SVM, RF, LR, preprocessing, evaluation', badge: '1.6.1' },
      { name: 'XGBoost', desc: 'Gradient boosting ensemble member', badge: '2.1.4' },
      { name: 'Imbalanced-learn', desc: 'SMOTETomek class balancing', badge: '' },
      { name: 'NumPy', desc: 'Numerical arrays, feature cache (.npy)', badge: '' },
    ],
  },
  {
    category: 'Image Processing',
    color: 'text-cyan-400',
    borderColor: 'border-cyan-500/30',
    tech: [
      { name: 'OpenCV', desc: 'Grayscale conversion, CLAHE, resizing, padding', badge: '' },
      { name: 'Scikit-image', desc: 'HOG, LBP, GLCM, Gabor feature extraction', badge: '' },
    ],
  },
  {
    category: 'Data Visualisation',
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/30',
    tech: [
      { name: 'Matplotlib', desc: 'Confusion matrix, ROC curves, evaluation plots', badge: '' },
      { name: 'Seaborn', desc: 'Distribution plots and heatmaps', badge: '' },
    ],
  },
  {
    category: 'Application',
    color: 'text-orange-400',
    borderColor: 'border-orange-500/30',
    tech: [
      { name: 'Streamlit', desc: 'Interactive demonstration web application', badge: '' },
      { name: 'SQLite', desc: 'Lightweight logging and result persistence', badge: '' },
    ],
  },
  {
    category: 'Development',
    color: 'text-slate-400',
    borderColor: 'border-slate-500/30',
    tech: [
      { name: 'Git', desc: 'Version control across four team members', badge: '' },
      { name: 'Python venv', desc: 'Isolated virtual environment per contributor', badge: '' },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="relative py-24 section-sep" style={{ background: 'var(--bg-surface)' }}>
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">10 — Technology Stack</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              Tools &amp; <span className="gradient-text">Libraries</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              Only the technologies documented in the OrthoRad project materials are listed here.
              All libraries are verified against the project requirements files and development logs.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techGroups.map((group, gi) => (
            <FadeIn key={group.category} delay={gi * 0.08}>
              <div className={`rounded-2xl border ${group.borderColor} p-6 h-full`}
                style={{ background: 'var(--bg-surface)' }}>
                <h3 className={`font-semibold ${group.color} text-sm mb-4 flex items-center gap-2`}>
                  <span className="w-1.5 h-4 rounded-full" style={{ background: 'currentColor', opacity: 0.6 }} />
                  {group.category}
                </h3>
                <div className="space-y-3">
                  {group.tech.map((t) => (
                    <div key={t.name} className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-white text-sm font-medium flex items-center gap-2">
                          {t.name}
                          {t.badge && (
                            <span className="text-xs font-mono bg-navy-950/60 border border-white/5 text-slate-500 px-1.5 py-0.5 rounded">
                              {t.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{t.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
