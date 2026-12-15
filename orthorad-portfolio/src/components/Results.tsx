import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import { AlertTriangle, Info } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const modelResults = [
  { model: 'Logistic Regression', shortName: 'LR', accuracy: 51.60, macroF1: 0.4710, balancedAcc: 0.5260, malignantRecall: 55.10, rocAuc: 72.7, color: '#64748b' },
  { model: 'RBF-SVM', shortName: 'SVM', accuracy: 62.67, macroF1: 0.5222, balancedAcc: 0.5136, malignantRecall: 21.74, rocAuc: 71.8, color: '#a78bfa' },
  { model: 'Random Forest', shortName: 'RF', accuracy: 65.20, macroF1: 0.5670, balancedAcc: 0.5570, malignantRecall: 31.90, rocAuc: 78.3, color: '#34d399' },
  { model: 'XGBoost', shortName: 'XGB', accuracy: 66.93, macroF1: 0.5759, balancedAcc: 0.5627, malignantRecall: 28.99, rocAuc: 77.5, color: '#f59e0b' },
  { model: 'OrthoRad Ensemble', shortName: 'Ensemble', accuracy: 68.67, macroF1: 0.5727, balancedAcc: 0.5560, malignantRecall: 21.74, rocAuc: 78.6, color: '#0ea5e9' },
];

// Actual confusion matrix values from the PDF images
const confMatrices: Record<string, { title: string; data: number[][] }> = {
  LR: {
    title: 'Logistic Regression (Acc=51.6%, MalRec=55.1%)',
    data: [
      [159, 73, 73],
      [17, 38, 14],
      [88, 98, 190],
    ],
  },
  SVM: {
    title: 'SVM RBF (Acc=62.7%, MalRec=21.7%)',
    data: [
      [183, 12, 110],
      [27, 15, 27],
      [87, 17, 272],
    ],
  },
  RF: {
    title: 'Random Forest (Acc=65.2%, MalRec=31.9%)',
    data: [
      [178, 13, 114],
      [24, 22, 23],
      [70, 17, 289],
    ],
  },
  XGB: {
    title: 'XGBoost (Acc=66.9%, MalRec=29.0%)',
    data: [
      [188, 10, 107],
      [25, 20, 24],
      [67, 15, 294],
    ],
  },
};

type MetricKey = 'accuracy' | 'macroF1' | 'balancedAcc' | 'malignantRecall' | 'rocAuc';

const metricConfig: Record<MetricKey, { label: string; note?: string }> = {
  accuracy: { label: 'Accuracy (%)' },
  macroF1: { label: 'Macro-F1' },
  balancedAcc: { label: 'Balanced Accuracy' },
  malignantRecall: { label: 'Malignant Recall (%)', note: 'Critical — proportion of malignant cases correctly identified' },
  rocAuc: { label: 'Macro ROC-AUC (%)' },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-lg px-4 py-3 text-sm shadow-xl">
        <div className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} style={{ color: p.color ?? 'var(--accent)' }}>
            {p.name}: {typeof p.value === 'number' ? p.value.toFixed(2) : p.value}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

function ConfusionTable({ data }: { data: number[][] }) {
  const labels = ['Ben', 'Mal', 'Nor'];
  const diagColors = ['#34d399', '#f87171', '#38bdf8'];
  const max = Math.max(...data.flat());
  return (
    <table className="text-xs mx-auto">
      <thead>
        <tr>
          <th className="px-2 py-1 text-right" style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>True↓ / Pred→</th>
          {labels.map((l, i) => (
            <th key={l} className="px-4 py-1 font-semibold text-center" style={{ color: diagColors[i] }}>{l}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, ri) => (
          <tr key={ri}>
            <td className="px-2 py-2 text-right font-medium" style={{ color: 'var(--text-secondary)', fontSize: '0.7rem' }}>{labels[ri]}</td>
            {row.map((val, ci) => {
              const isDiag = ri === ci;
              const opacity = 0.15 + (val / max) * 0.7;
              return (
                <td
                  key={ci}
                  className="px-4 py-2 text-center font-mono font-bold rounded"
                  style={{
                    color: isDiag ? diagColors[ri] : 'var(--text-muted)',
                    fontSize: isDiag ? '1rem' : '0.8rem',
                    background: isDiag ? `rgba(${ri === 0 ? '52,211,153' : ri === 1 ? '248,113,113' : '56,189,248'},${opacity})` : 'transparent',
                  }}
                >
                  {val}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Results() {
  const [activeMetric, setActiveMetric] = useState<MetricKey>('accuracy');
  const [activeMatrix, setActiveMatrix] = useState<keyof typeof confMatrices>('LR');

  const chartData = modelResults.map(m => ({
    name: m.shortName,
    value: m[activeMetric],
    color: m.color,
    isEnsemble: m.shortName === 'Ensemble',
  }));

  return (
    <section id="results" className="relative py-24 section-sep" style={{ background: 'var(--bg-base)' }}>
      <div className="absolute inset-0 bg-grid" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <FadeIn>
          <div className="mb-14">
            <span className="section-label">06 — Results</span>
            <h2 className="mt-3 text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Model <span className="gradient-text">Performance</span>
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              All metrics on the held-out 750-image test set. Charts below are the actual outputs generated by the OrthoRad evaluation pipeline.
            </p>
          </div>
        </FadeIn>

        {/* KPI strip */}
        <FadeIn delay={0.05}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {[
              { val: '68.67%', label: 'Ensemble Accuracy', sub: '↑ Highest overall', accent: 'var(--accent-light)', border: 'var(--accent)' },
              { val: '0.5759', label: 'Best Macro-F1 (XGB)', sub: 'Ensemble: 0.5727', accent: '#f59e0b', border: '#f59e0b' },
              { val: '21.74%', label: 'Ensemble Malignant Recall', sub: '⚠ 15/69 detected', accent: '#f87171', border: '#ef4444' },
              { val: '78.6%', label: 'Ensemble ROC-AUC', sub: '↑ Highest AUC', accent: '#34d399', border: '#10b981' },
            ].map(k => (
              <div key={k.label} className="glass rounded-xl p-5 text-center"
                style={{ borderLeft: `2px solid ${k.border}` }}>
                <div className="text-2xl font-black font-mono" style={{ color: k.accent }}>{k.val}</div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{k.label}</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{k.sub}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* ── Actual chart image (from PDF) ── */}
        <FadeIn delay={0.08}>
          <div className="glass rounded-2xl overflow-hidden mb-8">
            <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Held-Out Test Set Comparison — Actual Pipeline Output
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                n = 750 · Three-Class Argmax · Generated by the OrthoRad evaluation script
              </p>
            </div>
            <div className="p-4 flex justify-center" style={{ background: 'var(--bg-surface)' }}>
              <img
                src="/images/chart_comparison.png"
                alt="Held-out test set comparison bar chart"
                className="w-full max-w-4xl rounded-lg"
                style={{ objectFit: 'contain' }}
                loading="lazy"
              />
            </div>
          </div>
        </FadeIn>

        {/* ── ROC + PR chart image ── */}
        <FadeIn delay={0.1}>
          <div className="glass rounded-2xl overflow-hidden mb-8">
            <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Soft-Voting Ensemble — ROC Curves &amp; Precision-Recall Curves
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Macro AUC = 0.786 · Benign AUC=0.777, Malignant AUC=0.792, Normal AUC=0.788
              </p>
            </div>
            <div className="p-4 flex justify-center" style={{ background: 'var(--bg-surface)' }}>
              <img
                src="/images/chart_roc_pr.png"
                alt="ROC and Precision-Recall curves for OrthoRad ensemble"
                className="w-full max-w-4xl rounded-lg"
                loading="lazy"
              />
            </div>
          </div>
        </FadeIn>

        {/* ── Interactive metric chart ── */}
        <FadeIn delay={0.12}>
          <div className="glass rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Interactive Comparison
              </h3>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(metricConfig) as MetricKey[]).map(k => (
                  <button
                    key={k}
                    onClick={() => setActiveMetric(k)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background: activeMetric === k ? 'var(--accent)' : 'var(--bg-raised)',
                      color: activeMetric === k ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {metricConfig[k].label}
                  </button>
                ))}
              </div>
            </div>
            {metricConfig[activeMetric].note && (
              <div className="disclaimer mb-4 flex items-center gap-2 text-xs">
                <AlertTriangle size={12} />
                {metricConfig[activeMetric].note}
              </div>
            )}
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name={metricConfig[activeMetric].label} radius={[6, 6, 0, 0]}>
                  {chartData.map(entry => (
                    <Cell key={entry.name} fill={entry.color} opacity={entry.isEnsemble ? 1 : 0.65} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </FadeIn>

        {/* ── Results table ── */}
        <FadeIn delay={0.15}>
          <div className="glass rounded-2xl overflow-hidden mb-8">
            <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Complete Results — Held-Out Test Set (n=750)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    {['Model', 'Accuracy', 'Macro-F1', 'Balanced Acc.', 'Malignant Recall', 'ROC-AUC'].map(h => (
                      <th key={h} className={`py-3 text-xs font-medium ${h === 'Model' ? 'text-left px-6' : 'text-right px-4'}`}
                        style={{ color: 'var(--text-muted)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {modelResults.map(m => (
                    <tr key={m.model} style={{
                      borderBottom: '1px solid var(--border)',
                      background: m.shortName === 'Ensemble' ? 'rgba(14,165,233,0.04)' : undefined,
                    }}>
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full shrink-0" style={{ background: m.color }} />
                          <span className="font-medium" style={{ color: m.shortName === 'Ensemble' ? 'var(--accent-light)' : 'var(--text-primary)' }}>
                            {m.model}
                          </span>
                          {m.shortName === 'Ensemble' && <span className="tag text-xs">Proposed</span>}
                          {m.shortName === 'LR' && (
                            <span className="tag text-xs" style={{ color: 'var(--text-muted)', background: 'var(--bg-raised)', borderColor: 'var(--border)' }}>
                              Baseline
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="text-right px-4 py-3 font-mono font-bold"
                        style={{ color: m.shortName === 'Ensemble' ? 'var(--accent-light)' : 'var(--text-secondary)' }}>
                        {m.accuracy.toFixed(2)}%
                      </td>
                      <td className="text-right px-4 py-3 font-mono"
                        style={{ color: m.shortName === 'XGB' ? '#f59e0b' : 'var(--text-secondary)', fontWeight: m.shortName === 'XGB' ? 700 : 400 }}>
                        {m.macroF1.toFixed(4)}
                      </td>
                      <td className="text-right px-4 py-3 font-mono" style={{ color: 'var(--text-secondary)' }}>
                        {m.balancedAcc.toFixed(4)}
                      </td>
                      <td className="text-right px-4 py-3 font-mono font-bold"
                        style={{ color: m.malignantRecall === 55.10 ? '#34d399' : m.malignantRecall <= 22 ? '#f87171' : 'var(--text-secondary)' }}>
                        {m.malignantRecall.toFixed(2)}%
                      </td>
                      <td className="text-right px-4 py-3 font-mono" style={{ color: 'var(--text-secondary)' }}>
                        {m.rocAuc.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

        {/* ── Confusion matrices from PDF ── */}
        <FadeIn delay={0.18}>
          <div className="glass rounded-2xl overflow-hidden mb-8">
            <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Confusion Matrices — All Models (Actual Pipeline Output)
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Rows: True label · Columns: Predicted label · Test set n=750
              </p>
            </div>
            <div className="p-4 flex justify-center" style={{ background: 'var(--bg-surface)' }}>
              <img
                src="/images/chart_conf_matrix.png"
                alt="Confusion matrices for all four individual models"
                className="w-full max-w-3xl rounded-lg"
                loading="lazy"
              />
            </div>
          </div>
        </FadeIn>

        {/* ── Interactive confusion matrix selector ── */}
        <FadeIn delay={0.2}>
          <div className="glass rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-3 flex-wrap mb-5">
              <h3 className="font-semibold text-sm mr-2" style={{ color: 'var(--text-primary)' }}>
                Interactive Confusion Matrix
              </h3>
              {(Object.keys(confMatrices) as Array<keyof typeof confMatrices>).map(k => (
                <button
                  key={k}
                  onClick={() => setActiveMatrix(k)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: activeMatrix === k ? 'var(--accent)' : 'var(--bg-raised)',
                    color: activeMatrix === k ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  {k}
                </button>
              ))}
            </div>
            <p className="text-xs mb-5 font-medium" style={{ color: 'var(--accent)' }}>
              {confMatrices[activeMatrix].title}
            </p>
            <ConfusionTable data={confMatrices[activeMatrix].data} />
            <p className="mt-4 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              Diagonal = correct · Off-diagonal = misclassifications
            </p>
          </div>
        </FadeIn>

        {/* ── Binary threshold chart ── */}
        <FadeIn delay={0.22}>
          <div className="glass rounded-2xl overflow-hidden mb-8">
            <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Validation-Selected Binary Malignant Thresholds
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Threshold tuning on validation set, applied to held-out test set (n=750)
              </p>
            </div>
            <div className="p-4 flex justify-center" style={{ background: 'var(--bg-surface)' }}>
              <img
                src="/images/chart_threshold.png"
                alt="Binary malignant threshold comparison chart"
                className="w-full max-w-4xl rounded-lg"
                loading="lazy"
              />
            </div>
          </div>
        </FadeIn>

        {/* Critical warning */}
        <FadeIn delay={0.25}>
          <div className="flex items-start gap-4 rounded-2xl p-6 mb-6"
            style={{ border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.04)' }}>
            <AlertTriangle size={18} className="text-red-500 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold mb-2 text-red-500">Critical Limitation: Low Malignant Recall</h3>
              <p className="text-sm leading-relaxed mb-2" style={{ color: 'var(--text-secondary)' }}>
                The OrthoRad Ensemble correctly identified only{' '}
                <span className="text-red-500 font-semibold">15 out of 69 malignant test images</span> (21.74% recall), missing 54.
                In a real clinical context, missing malignant cases carries the highest clinical risk.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Accuracy alone (68.67%) does not capture this. Logistic Regression achieved 55.10% malignant recall at substantially lower accuracy, illustrating the precision-recall trade-off.{' '}
                <strong className="text-amber-500">This system must not be used for diagnostic decisions.</strong>
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.28}>
          <div className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
            <Info size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>
              The centre-wise and Leave-One-Centre-Out (LOCO) evaluation experiments were conducted independently using Random Forest only and are not attributable to the OrthoRad ensemble.
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
