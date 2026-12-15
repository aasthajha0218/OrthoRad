import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const stages = [
  {
    id: 1,
    label: 'Data Ingestion',
    shortLabel: 'Ingest',
    icon: '📥',
    color: 'border-blue-500/40 bg-blue-500/5',
    activeColor: 'border-blue-400 bg-blue-500/10',
    dotColor: 'bg-blue-400',
    details: {
      title: 'Data Ingestion & Split',
      items: [
        { key: 'Dataset', val: 'BTXRD — Bone Tumor X-ray Radiograph Dataset' },
        { key: 'Validation', val: 'Image-path existence checks, corrupt file removal' },
        { key: 'Labels', val: 'Benign / Malignant / Normal from directory structure' },
        { key: 'Manifest', val: 'outputs/manifest.csv — audited 3,746 valid entries' },
        { key: 'Split Strategy', val: 'Stratified 70 / 10 / 20 (Train / Val / Test)' },
        { key: 'Counts', val: 'Train: 2,621 · Validation: 375 · Test: 750' },
        { key: 'Reproducibility', val: 'Fixed random seed throughout pipeline' },
      ],
      code: `# src/data_loader.py
manifest = build_manifest(BTXRD_ROOT)
train, val, test = stratified_split(
    manifest, test_size=0.20, val_size=0.10, seed=42
)`,
    },
  },
  {
    id: 2,
    label: 'Image Preprocessing',
    shortLabel: 'Preprocess',
    icon: '🖼️',
    color: 'border-indigo-500/40 bg-indigo-500/5',
    activeColor: 'border-indigo-400 bg-indigo-500/10',
    dotColor: 'bg-indigo-400',
    details: {
      title: 'Image Preprocessing',
      items: [
        { key: 'Grayscale', val: 'All images converted to single-channel grayscale' },
        { key: 'Padding', val: 'Aspect-ratio-preserving square padding with zero fill' },
        { key: 'Resize', val: '224 × 224 pixels (standardised input)' },
        { key: 'CLAHE', val: 'Contrast Limited Adaptive Histogram Equalization — enhances local contrast for subtle radiographic features' },
        { key: 'Normalisation', val: 'Pixel values scaled to [0, 1] range' },
      ],
      code: `# src/preprocessor.py
img = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
img = pad_to_square(img)
img = cv2.resize(img, (224, 224))
clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8,8))
img = clahe.apply(img) / 255.0`,
    },
  },
  {
    id: 3,
    label: 'Radiomic Feature Extraction',
    shortLabel: 'Features',
    icon: '🔬',
    color: 'border-violet-500/40 bg-violet-500/5',
    activeColor: 'border-violet-400 bg-violet-500/10',
    dotColor: 'bg-violet-400',
    details: {
      title: 'Radiomic Feature Extraction — 26,357 Dimensions',
      items: [
        { key: 'HOG', val: 'Histogram of Oriented Gradients — edge and shape structure' },
        { key: 'GLCM', val: 'Grey-Level Co-occurrence Matrix — texture co-occurrence statistics (contrast, dissimilarity, homogeneity, energy, correlation)' },
        { key: 'LBP', val: 'Local Binary Patterns — micro-texture and local structural patterns' },
        { key: 'Intensity Statistics', val: 'Mean, std, skewness, kurtosis, percentiles — global intensity profile' },
        { key: 'FFT Radial Bands', val: 'Frequency-domain radial band energies — periodic structural patterns' },
        { key: 'Gabor Filters', val: 'Multi-scale, multi-orientation Gabor filter responses — frequency and orientation selectivity' },
        { key: 'Output', val: '26,357-dimensional feature vector per image' },
        { key: 'Cache', val: 'Extracted features saved as .npy matrices to avoid re-computation' },
      ],
      code: `# 26,357-dim vector per image
features = np.concatenate([
    hog_features(img),        # structural edges
    glcm_features(img),       # texture statistics
    lbp_features(img),        # local patterns
    intensity_stats(img),     # global intensity
    fft_radial_bands(img),    # frequency bands
    gabor_responses(img),     # filter bank
])`,
    },
  },
  {
    id: 4,
    label: 'Feature Selection & Balancing',
    shortLabel: 'Selection',
    icon: '⚖️',
    color: 'border-cyan-500/40 bg-cyan-500/5',
    activeColor: 'border-cyan-400 bg-cyan-500/10',
    dotColor: 'bg-cyan-400',
    details: {
      title: 'Feature Selection & Class Balancing',
      items: [
        { key: 'StandardScaler', val: 'Zero-mean, unit-variance normalisation of the 26,357-dim vector' },
        { key: 'SelectFromModel', val: 'scikit-learn feature selector using Random Forest importance scores' },
        { key: 'Top Features', val: '50 most discriminative features retained' },
        { key: 'SMOTETomek', val: 'Combined oversampling (SMOTE) + Tomek link cleaning to address the 9.1% malignant class imbalance' },
        { key: 'Result', val: 'Balanced training set used for all three ensemble classifiers' },
      ],
      code: `scaler = StandardScaler().fit(X_train)
X_scaled = scaler.transform(X_train)

selector = SelectFromModel(
    RandomForestClassifier(n_estimators=100, random_state=42)
).fit(X_scaled, y_train)
X_selected = selector.transform(X_scaled)  # top-50

X_res, y_res = SMOTETomek(random_state=42).fit_resample(
    X_selected, y_train
)`,
    },
  },
  {
    id: 5,
    label: 'Model Training',
    shortLabel: 'Train',
    icon: '🧠',
    color: 'border-teal-500/40 bg-teal-500/5',
    activeColor: 'border-teal-400 bg-teal-500/10',
    dotColor: 'bg-teal-400',
    details: {
      title: 'Model Training',
      items: [
        { key: 'Baseline', val: 'Logistic Regression — trained independently as reference model' },
        { key: 'SVM', val: 'Support Vector Machine with RBF kernel — probability calibration enabled' },
        { key: 'Random Forest', val: '200 trees, Gini criterion, random_state=42' },
        { key: 'XGBoost', val: 'Gradient boosted trees — XGBoost 2.1.4' },
        { key: 'Validation', val: 'Hyperparameter selection validated on the 375-image validation partition' },
        { key: 'Persistence', val: 'All trained models saved as .pkl artifacts' },
      ],
      code: `# Three ensemble classifiers
svm  = SVC(kernel='rbf', probability=True).fit(X_res, y_res)
rf   = RandomForestClassifier(n_estimators=200,
           criterion='gini', random_state=42).fit(X_res, y_res)
xgb  = XGBClassifier(random_state=42).fit(X_res, y_res)

# Baseline
lr   = LogisticRegression(max_iter=1000).fit(X_res, y_res)`,
    },
  },
  {
    id: 6,
    label: 'Soft-Voting Ensemble',
    shortLabel: 'Ensemble',
    icon: '🗳️',
    color: 'border-electric-500/40 bg-electric-500/5',
    activeColor: 'border-electric-400 bg-electric-500/10',
    dotColor: 'bg-electric-400',
    details: {
      title: 'Equal-Weight Soft-Voting Ensemble',
      items: [
        { key: 'Method', val: 'Each model outputs class probabilities P(c|x) for all three classes' },
        { key: 'Averaging', val: 'Probabilities averaged equally across SVM, RF, and XGBoost' },
        { key: 'Decision', val: 'argmax over averaged probabilities → final class label' },
        { key: 'Rationale', val: 'Equal weights avoid privileging any single model without empirical justification' },
      ],
      formula: 'P_ensemble(c|x) = [P_SVM(c|x) + P_RF(c|x) + P_XGBoost(c|x)] / 3',
      code: `proba_ensemble = (
    svm.predict_proba(X_test) +
    rf.predict_proba(X_test) +
    xgb.predict_proba(X_test)
) / 3.0

y_pred = np.argmax(proba_ensemble, axis=1)`,
    },
  },
  {
    id: 7,
    label: 'Evaluation',
    shortLabel: 'Evaluate',
    icon: '📊',
    color: 'border-green-500/40 bg-green-500/5',
    activeColor: 'border-green-400 bg-green-500/10',
    dotColor: 'bg-green-400',
    details: {
      title: 'Evaluation & Reporting',
      items: [
        { key: 'Accuracy', val: 'Overall correct predictions / total predictions' },
        { key: 'Macro-F1', val: 'Unweighted average F1 across all three classes' },
        { key: 'Balanced Accuracy', val: 'Average per-class recall — accounts for class imbalance' },
        { key: 'Malignant Recall', val: 'Critical metric — proportion of malignant cases correctly identified' },
        { key: 'Confusion Matrix', val: 'Full 3×3 matrix for all class pair interactions' },
        { key: 'ROC-AUC', val: 'Per-class one-vs-rest ROC curves and AUC scores' },
        { key: 'Threshold Experiments', val: 'Binary malignant-vs-rest sensitivity threshold analysis' },
      ],
      code: `from sklearn.metrics import (
    accuracy_score, f1_score,
    balanced_accuracy_score,
    confusion_matrix, roc_auc_score
)
# All metrics computed on the held-out 750-image test set`,
    },
  },
];

function StageCard({ stage, index, isActive, onClick }: {
  stage: typeof stages[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <button
        onClick={onClick}
        className={`w-full text-left rounded-xl border p-5 transition-all duration-300 ${isActive ? stage.activeColor : stage.color} hover:-translate-y-0.5`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-6 h-6 rounded-full ${stage.dotColor} flex items-center justify-center text-xs font-bold text-navy-950`}>
              {index + 1}
            </div>
            <span className="font-semibold text-white text-sm">{stage.label}</span>
          </div>
          <div className="text-slate-500">
            {isActive ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>

        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-5 pt-5 border-t border-white/5">
                <h4 className="text-white font-semibold text-sm mb-4">{stage.details.title}</h4>
                <div className="space-y-2 mb-5">
                  {stage.details.items.map((item) => (
                    <div key={item.key} className="flex gap-2 text-sm">
                      <span className="text-electric-400 font-medium min-w-[120px] shrink-0">{item.key}</span>
                      <span className="text-slate-400">{item.val}</span>
                    </div>
                  ))}
                </div>
                {stage.details.formula && (
                  <div className="code-block mb-4 text-center">
                    <span className="text-amber-300 font-mono font-semibold">{stage.details.formula}</span>
                  </div>
                )}
                {stage.details.code && (
                  <div className="code-block">
                    <pre className="whitespace-pre-wrap text-xs">{stage.details.code}</pre>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}

export default function Pipeline() {
  const [activeStage, setActiveStage] = useState<number | null>(null);

  const toggle = (id: number) => setActiveStage(activeStage === id ? null : id);

  return (
    <section id="pipeline" className="relative py-24 section-sep" style={{ background: 'var(--bg-surface)' }}>
      <div className="absolute inset-0 bg-grid" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">04 — Technical Workflow</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              End-to-End <span className="gradient-text">Pipeline</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              A complete view of how a raw radiograph travels from the BTXRD dataset through
              preprocessing, feature extraction, feature selection, model training, ensemble voting,
              and final evaluation. Click any stage to expand its technical details.
            </p>
          </div>
        </FadeIn>

        {/* Flow visualisation */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10 items-center">
            {stages.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <button
                  onClick={() => toggle(s.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${activeStage === s.id
                    ? 'border-electric-400/60 bg-electric-500/10 text-electric-300'
                    : 'border-white/10 text-slate-400 hover:border-electric-500/30 hover:text-electric-300'
                    }`}
                >
                  <span>{s.icon}</span>
                  <span>{s.shortLabel}</span>
                </button>
                {i < stages.length - 1 && (
                  <svg width="20" height="12" viewBox="0 0 20 12" className="text-electric-500/30">
                    <path d="M0 6 L14 6 M10 2 L18 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Expandable stages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {stages.map((stage, i) => (
            <StageCard
              key={stage.id}
              stage={stage}
              index={i}
              isActive={activeStage === stage.id}
              onClick={() => toggle(stage.id)}
            />
          ))}
        </div>

        {/* Actual pipeline diagram from document */}
        <FadeIn delay={0.25}>
          <div className="mt-10 glass rounded-2xl overflow-hidden">
            <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Pipeline Overview — Actual Project Documentation Diagram
              </h3>
            </div>
            <div className="p-4 flex justify-center" style={{ background: 'var(--bg-surface)' }}>
              <img
                src="/images/pipeline_diagram.png"
                alt="OrthoRad four-stage pipeline diagram from project documentation"
                className="w-full max-w-4xl rounded-lg"
                loading="lazy"
              />
            </div>
          </div>
        </FadeIn>

        {/* Ensemble formula highlight */}
        <FadeIn delay={0.3}>
          <div className="mt-6 glass rounded-2xl p-8 text-center">
            <div className="section-label mb-4">Core Mathematical Formulation</div>
            <div className="text-xl font-mono text-white font-semibold">
              P<sub className="text-electric-400">ensemble</sub>(c|x) ={' '}
              <span className="text-electric-300">
                [P<sub>SVM</sub>(c|x) + P<sub>RF</sub>(c|x) + P<sub>XGB</sub>(c|x)] / 3
              </span>
            </div>
            <p className="mt-4 text-slate-400 text-sm max-w-xl mx-auto">
              Each model contributes equally weighted probability estimates across all three classes.
              The final prediction is the class with the highest average probability.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
