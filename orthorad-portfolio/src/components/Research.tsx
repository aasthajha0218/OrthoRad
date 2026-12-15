import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Users, FlaskConical, AlertCircle, FileText } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

export default function Research() {
  return (
    <section id="research" className="relative py-24 bg-navy-950 section-sep">
      <div className="absolute inset-0 bg-grid" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">13 — Research Publication</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              IEEE <span className="gradient-text">Manuscript</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              A research manuscript documenting the OrthoRad methodology was prepared in IEEE format.
              The manuscript reflects the experimental work described throughout this portfolio.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main paper card */}
          <FadeIn delay={0.1} >
            <div className="lg:col-span-2">
              <div className="glass rounded-2xl p-8 h-full">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-electric-500/10 border border-electric-500/20 flex items-center justify-center shrink-0">
                    <BookOpen size={20} className="text-electric-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Research Manuscript</div>
                    <h3 className="font-bold text-white text-lg leading-snug">
                      OrthoRad-Ensemble: Radiomic Feature Fusion with Equal-Weight Soft Voting for Three-Class Bone Tumour Radiograph Classification
                    </h3>
                  </div>
                </div>

                {/* Authors */}
                <div className="flex items-center gap-2 mb-2 text-sm">
                  <Users size={14} className="text-electric-400 shrink-0" />
                  <span className="text-slate-300 font-medium">Sidhant Gautam</span>
                  <span className="text-slate-600">and</span>
                  <span className="text-slate-300 font-medium">Shivam Aditya Singh</span>
                </div>
                <div className="text-xs text-slate-500 mb-6">Manav Rachna University</div>

                {/* Abstract summary */}
                <div className="mb-6">
                  <div className="section-label mb-3 text-xs">Abstract Summary</div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    The manuscript presents OrthoRad-Ensemble, an experimental framework for
                    three-class bone tumour classification in plain radiographs. It proposes a
                    handcrafted radiomic feature extraction pipeline combining HOG, GLCM, LBP,
                    intensity statistics, FFT radial bands, and Gabor filter responses to generate
                    a 26,357-dimensional feature vector per image. After SelectFromModel feature
                    selection (top-50 features) and SMOTETomek balancing, an equal-weight
                    soft-voting ensemble of RBF-SVM, Random Forest, and XGBoost is trained on the
                    BTXRD dataset. The ensemble achieves 68.67% accuracy on the held-out test set,
                    outperforming each individual model on the accuracy metric. The manuscript
                    acknowledges the ensemble's low malignant recall (21.74%) as a primary limitation.
                  </p>
                </div>

                {/* Key contributions */}
                <div className="mb-6">
                  <div className="section-label mb-3 text-xs">Main Contributions</div>
                  <ul className="space-y-2">
                    {[
                      'Handcrafted six-family radiomic feature pipeline yielding 26,357 features per radiograph',
                      'Equal-weight soft-voting ensemble combining SVM, Random Forest, and XGBoost',
                      'Systematic comparison of four classifiers on the BTXRD three-class problem',
                      'Analysis of class imbalance effects on malignant detection performance',
                    ].map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-electric-400 mt-1 text-xs shrink-0">▸</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key findings */}
                <div className="mb-6">
                  <div className="section-label mb-3 text-xs">Key Experimental Findings</div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Ensemble Accuracy', val: '68.67%', note: 'Highest among all models' },
                      { label: 'Best Macro-F1', val: '0.5759', note: 'XGBoost (ensemble: 0.5727)' },
                      { label: 'Malignant Recall', val: '21.74%', note: '15 of 69 detected', warn: true },
                      { label: 'Feature Dimensions', val: '26,357', note: 'Reduced to 50 via selection' },
                    ].map((f) => (
                      <div key={f.label} className={`rounded-lg p-3 border ${f.warn ? 'border-red-500/20 bg-red-500/5' : 'border-white/5 bg-navy-800/40'}`}>
                        <div className={`font-mono font-bold text-lg ${f.warn ? 'text-red-400' : 'text-electric-400'}`}>{f.val}</div>
                        <div className="text-xs text-slate-400">{f.label}</div>
                        <div className="text-xs text-slate-600 mt-0.5">{f.note}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="flex items-start gap-2 text-xs text-slate-500 border-t border-white/5 pt-4">
                  <AlertCircle size={12} className="mt-0.5 shrink-0 text-amber-500/60" />
                  <span>
                    This manuscript was prepared for academic submission and formatted in IEEE style. It has not been confirmed as published, indexed, or accepted by any IEEE conference or journal as of the date of this portfolio.
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right sidebar */}
          <FadeIn delay={0.2}>
            <div className="space-y-5">
              {/* Methodology */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FlaskConical size={14} className="text-electric-400" />
                  <h4 className="font-semibold text-white text-sm">Methodology Overview</h4>
                </div>
                <ol className="space-y-2.5">
                  {[
                    'BTXRD dataset ingestion and manifest audit',
                    'Stratified 70/10/20 split',
                    'CLAHE image preprocessing',
                    'Six-family radiomic feature extraction',
                    'StandardScaler + SelectFromModel (top-50)',
                    'SMOTETomek class balancing',
                    'Train SVM, RF, XGBoost, LR',
                    'Equal-weight soft-voting ensemble',
                    'Held-out test evaluation',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="text-electric-500/50 w-4 shrink-0 font-mono">{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Limitations cited */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle size={14} className="text-amber-400" />
                  <h4 className="font-semibold text-white text-sm">Limitations Cited in Manuscript</h4>
                </div>
                <ul className="space-y-2">
                  {[
                    'Low malignant recall (21.74%)',
                    'Class imbalance in BTXRD',
                    'Image-level rather than patient-level split',
                    'No external dataset validation',
                    'No clinical validation performed',
                  ].map((l) => (
                    <li key={l} className="flex items-start gap-2 text-xs text-slate-500">
                      <span className="text-amber-500/50 mt-0.5">•</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Document note */}
              <div className="glass rounded-2xl p-6 border-l-2 border-electric-500/40">
                <div className="flex items-center gap-2 mb-3">
                  <FileText size={14} className="text-electric-400" />
                  <h4 className="font-semibold text-white text-sm">Document Access</h4>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  The full IEEE-format manuscript (OrthoRad_Full_Revised_IEEE_Paper.pdf) is included
                  in the project documentation set provided alongside this portfolio. It contains the
                  complete methodology, results, discussion, and references.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
