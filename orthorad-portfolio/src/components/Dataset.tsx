import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { AlertTriangle, Database } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const classData = [
  { name: 'Normal', value: 1879, pct: 50.2, color: '#38bdf8' },
  { name: 'Benign', value: 1525, pct: 40.7, color: '#34d399' },
  { name: 'Malignant', value: 342, pct: 9.1, color: '#f87171' },
];

const splitData = [
  { name: 'Train', images: 2621, color: '#0ea5e9' },
  { name: 'Validation', images: 375, color: '#38bdf8' },
  { name: 'Test', images: 750, color: '#7dd3fc' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="glass-strong rounded-lg px-4 py-3 text-sm">
        <div className="font-semibold text-white">{d.name}</div>
        <div className="text-electric-400">{d.value?.toLocaleString()} images</div>
        {d.pct && <div className="text-slate-400">{d.pct}%</div>}
      </div>
    );
  }
  return null;
};

const SplitTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-lg px-4 py-3 text-sm">
        <div className="font-semibold text-white">{payload[0].payload.name}</div>
        <div className="text-electric-400">{payload[0].value?.toLocaleString()} images</div>
      </div>
    );
  }
  return null;
};

export default function Dataset() {
  return (
    <section id="dataset" className="relative py-24 section-sep" style={{ background: 'var(--bg-base)' }}>
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">02 — Dataset</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              BTXRD <span className="gradient-text">Dataset Overview</span>
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              The Bone Tumor X-ray Radiograph Dataset (BTXRD) provides plain radiographs from
              multiple imaging centres. OrthoRad used an audited subset of{' '}
              <span className="text-electric-400 font-semibold">3,746 images</span> after manifest
              validation and path verification.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Donut chart */}
          <FadeIn delay={0.1}>
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-1">Class Distribution</h3>
              <p className="text-slate-500 text-xs mb-6">Proportion of each class in the full dataset</p>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={classData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {classData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    formatter={(value) => <span className="text-slate-300 text-xs">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Centre label */}
              <div className="text-center -mt-4">
                <div className="text-2xl font-black text-electric-400 font-mono">3,746</div>
                <div className="text-xs text-slate-500">total radiographs</div>
              </div>
            </div>
          </FadeIn>

          {/* Split chart */}
          <FadeIn delay={0.15}>
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-1">Train / Validation / Test Split</h3>
              <p className="text-slate-500 text-xs mb-6">Stratified 70 / 10 / 20 split preserving class proportions</p>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={splitData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(14,165,233,0.08)" />
                  <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<SplitTooltip />} />
                  <Bar dataKey="images" radius={[6, 6, 0, 0]}>
                    {splitData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </FadeIn>
        </div>

        {/* Stats grid */}
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {[
              { label: 'Total', value: '3,746', color: 'text-white' },
              { label: 'Normal', value: '1,879', sub: '50.2%', color: 'text-blue-400' },
              { label: 'Benign', value: '1,525', sub: '40.7%', color: 'text-emerald-400' },
              { label: 'Malignant', value: '342', sub: '9.1%', color: 'text-red-400' },
              { label: 'Train', value: '2,621', sub: '70%', color: 'text-electric-400' },
              { label: 'Test', value: '750', sub: '20%', color: 'text-electric-300' },
            ].map((s) => (
              <div key={s.label} className="metric-card text-center">
                <div className={`text-xl font-black font-mono ${s.color}`}>{s.value}</div>
                {s.sub && <div className="text-xs text-slate-500">{s.sub}</div>}
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Class imbalance warning */}
        <FadeIn delay={0.25}>
          <div className="flex items-start gap-4 glass rounded-2xl p-6 border-l-4 border-amber-500/50">
            <AlertTriangle size={18} className="text-amber-400 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold text-amber-300 mb-1">Class Imbalance Note</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Malignant cases represent only <span className="text-red-400 font-semibold">9.1%</span> of the dataset (342 out of 3,746 images).
                This severe imbalance makes malignant detection particularly challenging and directly impacts the ensemble's low malignant recall (21.74%).
                OrthoRad addresses this using SMOTETomek oversampling during training, but the imbalance remains a core limitation of the current system.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Dataset source note */}
        <FadeIn delay={0.3}>
          <div className="mt-6 flex items-start gap-3 text-sm text-slate-500">
            <Database size={14} className="mt-0.5 shrink-0 text-electric-500/60" />
            <span>
              All figures reflect the audited manifest after image-path validation. The original BTXRD dataset was obtained for academic research purposes. No patient-level identifiers were used in this study.
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
