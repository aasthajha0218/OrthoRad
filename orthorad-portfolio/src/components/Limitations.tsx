import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertTriangle, Lightbulb } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const limitations = [
  {
    title: 'Low Malignant Recall',
    desc: 'The ensemble correctly identified only 21.74% of malignant test cases (15 out of 69). The other 78.26% were misclassified as Benign or Normal. This is the most significant limitation for any potential clinical use case.',
    severity: 'critical',
  },
  {
    title: 'Severe Class Imbalance',
    desc: 'Malignant samples constitute only 9.1% of the dataset (342 of 3,746). Despite SMOTETomek, this imbalance persists as a structural limitation, biasing models toward the majority Normal and Benign classes.',
    severity: 'high',
  },
  {
    title: 'Image-Level Rather Than Patient-Level Split',
    desc: 'The dataset was split at image level. Without confirmed patient identifiers, images from the same patient may appear in both training and test sets, potentially inflating performance metrics.',
    severity: 'high',
  },
  {
    title: 'No External Clinical Validation',
    desc: 'All evaluation was conducted on a held-out partition of the same BTXRD dataset. Performance on independent clinical datasets or from different scanner manufacturers is unknown.',
    severity: 'high',
  },
  {
    title: 'Centre-wise Distribution Differences',
    desc: 'The LOCO evaluation (Random Forest only) revealed that model performance varies across imaging centres. The system generalises unevenly, suggesting it may underperform in deployment settings that differ from training data.',
    severity: 'medium',
  },
  {
    title: 'No Post-hoc Probability Calibration',
    desc: 'The ensemble produces raw averaged probabilities. No documented calibration (e.g., Platt scaling, isotonic regression) was applied to the final ensemble output, so probability scores may not be well-calibrated.',
    severity: 'medium',
  },
];

const futureWork = [
  {
    title: 'Improving Malignant Sensitivity',
    desc: 'Explore cost-sensitive learning, asymmetric loss functions (focal loss), or threshold optimisation specifically for the malignant class to improve recall without catastrophic precision loss.',
    implemented: false,
  },
  {
    title: 'Better Imbalance-Handling Techniques',
    desc: 'Investigate class-weighted training, more aggressive SMOTE variants, or ensemble diversity methods specifically targeting minority class performance.',
    implemented: false,
  },
  {
    title: 'Patient-Level Validation',
    desc: 'If patient identifiers become available in a de-identified form, restructure the split to ensure no patient appears in both training and evaluation partitions.',
    implemented: false,
  },
  {
    title: 'External Dataset Validation',
    desc: 'Evaluate the trained pipeline on a completely independent bone tumour dataset from a different institution or scanner to assess real-world generalisability.',
    implemented: false,
  },
  {
    title: 'Cross-Centre Generalisation',
    desc: 'Apply domain adaptation techniques or centre-stratified training to reduce the inter-centre performance gap identified in the LOCO experiments.',
    implemented: false,
  },
  {
    title: 'Explainable AI Methods',
    desc: 'Integrate LIME or SHAP to generate image-level explanations, identifying which radiomic features most influenced each prediction and providing radiologist-interpretable outputs.',
    implemented: false,
  },
];

const severityStyle: Record<string, string> = {
  critical: 'border-red-500/40 bg-red-500/5',
  high: 'border-orange-500/40 bg-orange-500/5',
  medium: 'border-amber-500/30 bg-amber-500/5',
};

const severityDot: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-500',
};

export default function Limitations() {
  return (
    <section id="limitations" className="relative py-24 section-sep" style={{ background: 'var(--bg-surface)' }}>
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">12 — Limitations &amp; Future Scope</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              Known Limitations &amp; <span className="gradient-text">Future Directions</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              Honest reporting of what OrthoRad cannot currently do. Future research directions are
              proposed ideas only — none were implemented in the current prototype.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Limitations */}
          <div>
            <FadeIn delay={0.05}>
              <div className="flex items-center gap-2 mb-6">
                <AlertTriangle size={16} className="text-red-400" />
                <h3 className="font-semibold text-white">Current Limitations</h3>
              </div>
            </FadeIn>
            <div className="space-y-3">
              {limitations.map((l, i) => (
                <FadeIn key={l.title} delay={0.1 + i * 0.07}>
                  <div className={`rounded-xl border p-5 ${severityStyle[l.severity]}`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${severityDot[l.severity]}`} />
                      <div>
                        <h4 className="font-semibold text-white text-sm mb-1">{l.title}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed">{l.desc}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Future work */}
          <div>
            <FadeIn delay={0.05}>
              <div className="flex items-center gap-2 mb-6">
                <Lightbulb size={16} className="text-electric-400" />
                <h3 className="font-semibold text-white">Proposed Future Work</h3>
                <span className="tag text-xs ml-1">Not implemented</span>
              </div>
            </FadeIn>
            <div className="space-y-3">
              {futureWork.map((f, i) => (
                <FadeIn key={f.title} delay={0.1 + i * 0.07}>
                  <div className="rounded-xl border border-electric-500/15 bg-electric-500/3 p-5">
                    <div className="flex items-start gap-3">
                      <div className="text-electric-500/40 mt-1 text-xs">◇</div>
                      <div>
                        <h4 className="font-semibold text-slate-300 text-sm mb-1">{f.title}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>

        {/* Summary disclaimer */}
        <FadeIn delay={0.4}>
          <div className="disclaimer flex items-start gap-3">
            <AlertTriangle size={14} className="text-amber-400 mt-0.5 shrink-0" />
            <div>
              <strong>Important Distinction:</strong> The limitations listed above are confirmed characteristics of the current OrthoRad system. The future work items are research proposals only. None of the future directions were implemented, validated, or tested as part of this project.
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
