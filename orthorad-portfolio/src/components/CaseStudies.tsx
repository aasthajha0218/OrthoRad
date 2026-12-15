import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

const cases = [
  {
    id: 'IMG000926.jpeg',
    panel: 'A',
    actualClass: 'Benign',
    predictedClass: 'Benign',
    correct: true,
    image: '/images/xray_benign.png',
    probabilities: { Normal: 0.03, Benign: 0.9576, Malignant: 0.01 },
    probLabel: 'P(Benign) = 0.9576',
    note: 'High-confidence correct prediction. The ensemble probability mass is strongly concentrated on Benign (0.9576). Long bone with no aggressive periosteal reaction visible.',
    classColor: 'text-emerald-500',
    borderColor: 'border-emerald-500/30',
    bgColor: 'bg-emerald-500/5',
    barColors: { Normal: '#38bdf8', Benign: '#34d399', Malignant: '#f87171' },
  },
  {
    id: 'IMG000114.jpeg',
    panel: 'B',
    actualClass: 'Malignant',
    predictedClass: 'Malignant',
    correct: true,
    image: '/images/xray_malignant.png',
    probabilities: { Normal: 0.05, Benign: 0.05, Malignant: 0.9005 },
    probLabel: 'P(Malignant) = 0.9005',
    note: 'One of the relatively rare correct malignant detections. The pelvic radiograph shows features the ensemble correctly attributed to malignancy with high confidence (0.9005).',
    classColor: 'text-red-500',
    borderColor: 'border-red-500/30',
    bgColor: 'bg-red-500/5',
    barColors: { Normal: '#38bdf8', Benign: '#34d399', Malignant: '#f87171' },
  },
  {
    id: 'IMG002087.jpeg',
    panel: 'C',
    actualClass: 'Normal',
    predictedClass: 'Normal',
    correct: true,
    image: '/images/xray_normal.png',
    probabilities: { Normal: 0.8980, Benign: 0.07, Malignant: 0.03 },
    probLabel: 'P(Normal) = 0.8980',
    note: 'High-confidence normal prediction. The ensemble correctly identified the absence of tumour pathology in this lower-leg radiograph with probability 0.8980.',
    classColor: 'text-blue-500',
    borderColor: 'border-blue-500/30',
    bgColor: 'bg-blue-500/5',
    barColors: { Normal: '#38bdf8', Benign: '#34d399', Malignant: '#f87171' },
  },
  {
    id: 'IMG001761.jpeg',
    panel: 'D',
    actualClass: 'Malignant',
    predictedClass: 'Benign',
    correct: false,
    image: '/images/xray_fn.png',
    probabilities: { Normal: 0.09, Benign: 0.50, Malignant: 0.4116 },
    probLabel: 'P(Malignant) = 0.4116',
    note: 'False Negative — the highest clinical risk error type. A malignant knee radiograph was predicted as Benign. The malignant probability (0.4116) was insufficient to exceed the argmax threshold.',
    classColor: 'text-red-500',
    borderColor: 'border-red-500/40',
    bgColor: 'bg-red-500/5',
    barColors: { Normal: '#38bdf8', Benign: '#34d399', Malignant: '#f87171' },
  },
];

export default function CaseStudies() {
  return (
    <section id="cases" className="relative py-24 section-sep" style={{ background: 'var(--bg-surface)' }}>
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">07 — Case Studies</span>
            <h2 className="mt-3 text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Traceable <span className="gradient-text">Prediction Examples</span>
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Four documented predictions from the held-out test set, drawn directly from the
              OrthoRad IEEE manuscript figure. These are the actual BTXRD radiographs used in the
              paper with their confirmed probability values.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {cases.map((c, i) => (
            <FadeIn key={c.id} delay={i * 0.1}>
              <div
                className={`rounded-2xl border p-5 h-full flex flex-col transition-all hover:-translate-y-1 ${c.borderColor} ${c.bgColor}`}
              >
                {/* Actual X-ray image */}
                <div
                  className="w-full aspect-square rounded-xl overflow-hidden mb-4 flex items-center justify-center"
                  style={{ background: '#000' }}
                >
                  <img
                    src={c.image}
                    alt={`${c.panel} — ${c.actualClass} radiograph`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Panel label + ID */}
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-xs font-bold font-mono px-1.5 py-0.5 rounded"
                    style={{ background: 'var(--tag-bg)', color: 'var(--accent)' }}
                  >
                    {c.panel}
                  </span>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{c.id}</span>
                </div>

                {/* Result badge */}
                <div className="flex items-center gap-2 mb-3">
                  {c.correct
                    ? <CheckCircle size={14} className="text-emerald-500" />
                    : <XCircle size={14} className="text-red-500" />
                  }
                  <span className={`text-xs font-semibold ${c.correct ? 'text-emerald-500' : 'text-red-500'}`}>
                    {c.correct ? 'Correct Prediction' : 'False Negative ⚠'}
                  </span>
                </div>

                {/* Class info */}
                <div className="flex gap-3 mb-4">
                  <div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Actual</div>
                    <div className={`text-sm font-semibold ${c.classColor}`}>{c.actualClass}</div>
                  </div>
                  <div style={{ color: 'var(--text-muted)' }}>→</div>
                  <div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Predicted</div>
                    <div className={`text-sm font-semibold ${c.correct ? c.classColor : 'text-amber-500'}`}>
                      {c.predictedClass}
                    </div>
                  </div>
                </div>

                {/* Probability bars */}
                <div className="mb-4 space-y-1.5">
                  <div className="text-xs mb-2 font-medium" style={{ color: 'var(--text-muted)' }}>
                    Ensemble Probabilities
                  </div>
                  {Object.entries(c.probabilities).map(([cls, prob]) => (
                    <div key={cls} className="flex items-center gap-2">
                      <span className="text-xs w-16" style={{ color: 'var(--text-secondary)' }}>{cls}</span>
                      <div
                        className="flex-1 rounded-full h-1.5 overflow-hidden"
                        style={{ background: 'var(--bg-raised)' }}
                      >
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${prob * 100}%`,
                            background: c.barColors[cls as keyof typeof c.barColors],
                          }}
                        />
                      </div>
                      <span className="text-xs font-mono w-10 text-right" style={{ color: 'var(--text-secondary)' }}>
                        {prob.toFixed(4)}
                      </span>
                    </div>
                  ))}
                  <div className="text-xs font-mono mt-1" style={{ color: 'var(--accent)' }}>
                    {c.probLabel}
                  </div>
                </div>

                {/* Note */}
                <p className="text-xs leading-relaxed mt-auto" style={{ color: 'var(--text-muted)' }}>
                  {c.note}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Source note */}
        <FadeIn delay={0.4}>
          <p className="mt-8 text-xs text-center" style={{ color: 'var(--text-muted)' }}>
            Source: OrthoRad IEEE manuscript Figure 1 — actual BTXRD radiographs reproduced from the project documentation.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
