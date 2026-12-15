import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertCircle, Layers, TrendingUp, Cpu } from 'lucide-react';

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

const classifications = [
  {
    label: 'Benign',
    color: 'text-emerald-400',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/5',
    description:
      'Non-cancerous bone tumours such as giant cell tumours, enchondromas, and osteochondromas. Generally localized, slow-growing, and less life-threatening, though they may still require clinical management.',
  },
  {
    label: 'Malignant',
    color: 'text-red-400',
    border: 'border-red-500/30',
    bg: 'bg-red-500/5',
    description:
      'Aggressive primary or secondary bone cancers including osteosarcoma, Ewing sarcoma, and chondrosarcoma. Early detection is critical — delayed diagnosis significantly worsens patient outcomes.',
  },
  {
    label: 'Normal',
    color: 'text-blue-400',
    border: 'border-blue-500/30',
    bg: 'bg-blue-500/5',
    description:
      'Radiographs without detectable tumour pathology. Accurate identification of normal cases is essential to avoid unnecessary interventions and reduce clinical workload.',
  },
];

const motivations = [
  {
    icon: <Layers size={18} className="text-electric-400" />,
    title: 'Why Radiomics?',
    body: 'Deep learning requires massive labelled datasets and significant compute. Radiomic feature extraction encodes medically meaningful image properties — texture, frequency response, structural patterns — using domain-informed, handcrafted pipelines that work with smaller datasets and remain interpretable.',
  },
  {
    icon: <TrendingUp size={18} className="text-electric-400" />,
    title: 'Why Ensemble Learning?',
    body: 'No single classifier captures all discriminative patterns. SVM excels at high-dimensional margins, Random Forest provides diversity through bagging, and XGBoost captures complex non-linear interactions. Combining their probability outputs through soft voting produces more stable and generalisable predictions.',
  },
  {
    icon: <Cpu size={18} className="text-electric-400" />,
    title: 'The Central Challenge',
    body: 'Bone tumour radiographs are visually subtle. Radiologists require years of specialised training to interpret cortical destruction, periosteal reactions, and matrix characteristics. The class imbalance — only 9.1% malignant samples — makes automated classification particularly hard.',
  },
  {
    icon: <AlertCircle size={18} className="text-amber-400" />,
    title: 'Experimental Scope',
    body: 'OrthoRad is an academic research prototype. The system has not been validated in a clinical setting and must not be interpreted as a diagnostic decision-support tool. Results reflect performance on a held-out test partition of the BTXRD dataset only.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 section-sep" style={{ background: 'var(--bg-surface)' }}>
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="section-label">01 — About</span>
            <h2 className="mt-3 text-4xl font-bold text-white">
              What is <span className="gradient-text">OrthoRad</span>?
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
              OrthoRad is an experimental machine learning system designed to classify plain bone
              X-ray radiographs into three categories: Benign, Malignant, and Normal. It combines a
              handcrafted radiomic feature extraction pipeline with an equal-weight soft-voting
              ensemble of three distinct classifiers.
            </p>
          </div>
        </FadeIn>

        {/* Classification types */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {classifications.map((c) => (
              <div key={c.label} className={`rounded-xl border ${c.border} ${c.bg} p-6 transition-all hover:-translate-y-1 hover:shadow-lg`}>
                <div className={`text-lg font-bold ${c.color} mb-2 tracking-wide`}>{c.label}</div>
                <p className="text-slate-400 text-sm leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Motivation cards */}
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {motivations.map((m) => (
              <div key={m.title} className="metric-card">
                <div className="flex items-center gap-3 mb-3">
                  {m.icon}
                  <h3 className="font-semibold text-white text-sm">{m.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{m.body}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Full title */}
        <FadeIn delay={0.3}>
          <div className="mt-14 glass rounded-2xl p-8">
            <div className="section-label mb-3">Full Research Title</div>
            <p className="text-white font-medium text-lg leading-snug">
              Multi-Class Bone Tumour Classification in Plain Radiographs Using Radiomic Feature
              Fusion and Equal-Weight Soft-Voting Ensemble Learning
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
              <span>Manav Rachna University</span>
              <span className="text-slate-600">·</span>
              <span>Department of Computer Science and Engineering</span>
              <span className="text-slate-600">·</span>
              <span>BTXRD Dataset</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
