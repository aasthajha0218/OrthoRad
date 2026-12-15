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

const models = [
  {
    name: 'Logistic Regression',
    role: 'Baseline Model',
    color: 'border-slate-500/40',
    accent: 'text-slate-400',
    badge: 'bg-slate-500/10 border-slate-500/20 text-slate-400',
    icon: '📏',
    params: [
      { key: 'max_iter', val: '1,000' },
      { key: 'solver', val: 'lbfgs / saga' },
      { key: 'multi_class', val: 'multinomial' },
    ],
    description:
      'Establishes a linear decision boundary in the reduced 50-dimensional feature space. Serves as a sanity-check baseline — if the ensemble does not comfortably outperform logistic regression, the more complex models are not adding meaningful signal.',
    contribution:
      'Not included in the ensemble. Its performance (51.60% accuracy) confirms that the problem cannot be solved with a linear classifier and justifies the ensemble approach.',
  },
  {
    name: 'RBF-SVM',
    role: 'Ensemble Member',
    color: 'border-purple-500/40',
    accent: 'text-purple-400',
    badge: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    icon: '⚡',
    params: [
      { key: 'kernel', val: 'RBF (Radial Basis Function)' },
      { key: 'probability', val: 'True (Platt scaling)' },
      { key: 'C', val: 'default / tuned' },
    ],
    description:
      'Maps the 50-dimensional feature vectors into a high-dimensional kernel space and finds the maximum-margin hyperplane separating the three classes. The RBF kernel captures non-linear relationships that a linear SVM would miss.',
    contribution:
      'Provides margin-based probability estimates. Strong in high-dimensional spaces with relatively few samples. Contributes stable probability outputs to the ensemble average.',
  },
  {
    name: 'Random Forest',
    role: 'Ensemble Member',
    color: 'border-emerald-500/40',
    accent: 'text-emerald-400',
    badge: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    icon: '🌲',
    params: [
      { key: 'n_estimators', val: '200 trees' },
      { key: 'criterion', val: 'Gini impurity' },
      { key: 'random_state', val: '42' },
    ],
    description:
      'Trains 200 decision trees on random feature subsets of the balanced training data. Aggregates votes to reduce variance. Also used for feature importance scoring during the SelectFromModel step.',
    contribution:
      'Provides bagging-based diversity. Used independently for the centre-wise and LOCO evaluation experiments. Its feature importances drive the top-50 feature selection step.',
  },
  {
    name: 'XGBoost',
    role: 'Ensemble Member',
    color: 'border-orange-500/40',
    accent: 'text-orange-400',
    badge: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
    icon: '🚀',
    params: [
      { key: 'library', val: 'XGBoost 2.1.4' },
      { key: 'booster', val: 'gbtree' },
      { key: 'random_state', val: '42' },
    ],
    description:
      'Gradient boosting framework that sequentially builds trees, each correcting residual errors of the previous. Captures complex non-linear interactions in the radiomic feature space.',
    contribution:
      'Highest individual Macro-F1 (0.5759) among all models. Introduces sequential boosting diversity into the ensemble, complementing SVM and Random Forest.',
  },
  {
    name: 'OrthoRad Ensemble',
    role: 'Proposed Method',
    color: 'border-electric-500/50',
    accent: 'text-electric-400',
    badge: 'bg-electric-500/10 border-electric-500/30 text-electric-400',
    icon: '🗳️',
    params: [
      { key: 'Members', val: 'SVM + Random Forest + XGBoost' },
      { key: 'Strategy', val: 'Equal-weight soft voting' },
      { key: 'Weights', val: '1/3 : 1/3 : 1/3' },
    ],
    description:
      'Averages the class probability outputs of all three base classifiers. The final prediction is the class with the highest mean probability. Equal weighting is deliberate — no empirical evidence supported favouring one model.',
    contribution:
      'Achieves the highest accuracy (68.67%) among all tested configurations. The ensemble reduces variance and exploits the complementary strengths of its three members.',
    highlight: true,
  },
];

export default function Models() {
  return (
    <section id="models" className="relative py-24 section-sep" style={{ background: 'var(--bg-base)' }}>
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">05 — Model Architecture</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              Classifiers &amp; <span className="gradient-text">Ensemble</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              OrthoRad trains four models on the same preprocessed, balanced 50-feature input.
              Three of them (SVM, RF, XGBoost) form the ensemble. Logistic Regression is evaluated
              independently as a linear baseline.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {models.map((m, i) => (
            <FadeIn key={m.name} delay={i * 0.08}>
              <div
                className={`rounded-2xl border p-6 h-full flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg ${m.color}`}
                style={{ background: m.highlight ? 'rgba(14,165,233,0.04)' : 'var(--bg-surface)' }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-2xl mb-2">{m.icon}</div>
                    <h3 className={`font-bold text-lg ${m.accent}`}>{m.name}</h3>
                  </div>
                  <span className={`tag text-xs px-2 py-1 border ${m.badge}`}>{m.role}</span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{m.description}</p>

                {/* Params */}
                <div className="space-y-1.5 mb-4">
                  {m.params.map((p) => (
                    <div key={p.key} className="flex gap-2 text-xs">
                      <span className={`${m.accent} font-medium min-w-[80px]`}>{p.key}</span>
                      <span className="text-slate-400">{p.val}</span>
                    </div>
                  ))}
                </div>

                {/* Contribution */}
                <div className="pt-4 border-t border-white/5">
                  <div className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wide">Role in OrthoRad</div>
                  <p className="text-slate-400 text-xs leading-relaxed">{m.contribution}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Ensemble diagram */}
        <FadeIn delay={0.4}>
          <div className="mt-14 glass rounded-2xl p-8">
            <h3 className="font-semibold text-white text-lg mb-6 text-center">Ensemble Voting Flow</h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Three models */}
              <div className="flex flex-col gap-3">
                {['RBF-SVM', 'Random Forest', 'XGBoost'].map((m) => (
                  <div key={m} className="glass rounded-lg px-4 py-2 text-sm text-electric-300 font-medium text-center min-w-[140px]">
                    {m}
                    <div className="text-xs text-slate-500 font-normal mt-0.5">P(c|x)</div>
                  </div>
                ))}
              </div>
              {/* Arrow */}
              <div className="flex flex-col items-center gap-1 text-electric-500/50">
                <svg width="60" height="40" viewBox="0 0 60 40" className="hidden sm:block">
                  <path d="M0 5 L50 5" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" />
                  <path d="M0 20 L50 20" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" />
                  <path d="M0 35 L50 35" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" />
                  <path d="M50 5 L50 35 L60 20" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
                <div className="sm:hidden text-2xl">↓</div>
                <span className="text-xs text-slate-500">average</span>
              </div>
              {/* Ensemble box */}
              <div className="border border-electric-500/40 bg-electric-500/5 rounded-xl px-6 py-4 text-center min-w-[160px]">
                <div className="text-electric-400 font-bold">Soft Vote</div>
                <div className="text-xs text-slate-400 mt-1">Mean probability</div>
                <div className="mt-2 font-mono text-xs text-slate-500">÷ 3</div>
              </div>
              {/* Arrow */}
              <div className="text-electric-500/50 text-2xl">→</div>
              {/* Output */}
              <div className="border border-green-500/40 bg-green-500/5 rounded-xl px-6 py-4 text-center min-w-[160px]">
                <div className="text-green-400 font-bold">Prediction</div>
                <div className="text-xs text-slate-400 mt-1">argmax(P_ensemble)</div>
                <div className="mt-2 flex justify-center gap-1">
                  <span className="tag text-xs border-emerald-500/30 text-emerald-400 bg-emerald-500/5">Benign</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
