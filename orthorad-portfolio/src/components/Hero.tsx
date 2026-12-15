import { motion } from 'framer-motion';
import { ChevronDown, Microscope, Activity } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const tags = [
  'Machine Learning', 'Medical Imaging', 'Radiomics',
  'Ensemble Learning', 'Bone Tumour Classification',
];

const stats = [
  { value: '3,746', label: 'Radiographs' },
  { value: '3', label: 'Classification Classes' },
  { value: '26,357', label: 'Features per Image' },
  { value: '3-Model', label: 'Ensemble' },
];

function XRayIllustration({ light }: { light: boolean }) {
  const stroke = light ? 'rgba(3,105,161,0.5)' : 'rgba(14,165,233,0.5)';
  const strokeFaint = light ? 'rgba(3,105,161,0.15)' : 'rgba(14,165,233,0.15)';
  const textFill = light ? 'rgba(3,105,161,0.6)' : 'rgba(14,165,233,0.6)';
  const dotFill = light ? 'rgba(2,132,199,0.5)' : 'rgba(56,189,248,0.5)';
  return (
    <svg viewBox="0 0 500 500" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="250" cy="250" rx="140" ry="80" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="4 3" />
      <ellipse cx="250" cy="250" rx="80" ry="45" fill="none" stroke={stroke} strokeWidth="1" opacity="0.6" />
      <ellipse cx="250" cy="250" rx="160" ry="95" fill="none" stroke={stroke} strokeWidth="0.8" opacity="0.4" />
      <ellipse cx="250" cy="250" rx="180" ry="110" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.25" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={`v${i}`} x1={80 + i * 30} y1="80" x2={80 + i * 30} y2="420" stroke={strokeFaint} strokeWidth="0.4" />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={`h${i}`} x1="80" y1={80 + i * 30} x2="420" y2={80 + i * 30} stroke={strokeFaint} strokeWidth="0.4" />
      ))}
      <line x1="250" y1="100" x2="250" y2="400" stroke={stroke} strokeWidth="0.8" strokeDasharray="6 4" />
      <line x1="100" y1="250" x2="400" y2="250" stroke={stroke} strokeWidth="0.8" strokeDasharray="6 4" />
      <path d="M100,100 L120,100 M100,100 L100,120" stroke={stroke} strokeWidth="1.5" />
      <path d="M400,100 L380,100 M400,100 L400,120" stroke={stroke} strokeWidth="1.5" />
      <path d="M100,400 L120,400 M100,400 L100,380" stroke={stroke} strokeWidth="1.5" />
      <path d="M400,400 L380,400 M400,400 L400,380" stroke={stroke} strokeWidth="1.5" />
      <circle cx="250" cy="250" r="4" fill={dotFill} />
      <circle cx="250" cy="250" r="12" fill="none" stroke={stroke} strokeWidth="0.8" opacity="0.4" />
      {[30, 70, 110, 150, 210, 240, 300, 330].map((angle, i) => {
        const r = 120 + (i % 3) * 20;
        const x = 250 + r * Math.cos((angle * Math.PI) / 180);
        const y = 250 + (r * 0.6) * Math.sin((angle * Math.PI) / 180);
        return <circle key={i} cx={x} cy={y} r="2" fill={dotFill} />;
      })}
      <rect x="130" y="430" width="240" height="20" rx="2" fill={light ? 'rgba(3,105,161,0.06)' : 'rgba(14,165,233,0.06)'} stroke={light ? 'rgba(3,105,161,0.2)' : 'rgba(14,165,233,0.2)'} strokeWidth="0.8" />
      <text x="250" y="444" textAnchor="middle" fill={textFill} fontSize="8" fontFamily="monospace">BTXRD 224×224 | CLAHE | HOG+GLCM+LBP</text>
    </svg>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  const light = theme === 'light';

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="absolute inset-0 bg-grid" />
      <div
        className="absolute inset-0"
        style={{
          background: light
            ? 'radial-gradient(ellipse 60% 50% at 60% 50%, rgba(3,105,161,0.07), transparent)'
            : 'radial-gradient(ellipse 60% 50% at 60% 50%, rgba(14,165,233,0.06), transparent)',
        }}
      />
      <div className="scan-line" />

      {/* Illustration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] hidden lg:block"
        style={{ opacity: light ? 0.5 : 0.6 }}>
        <XRayIllustration light={light} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <Microscope size={14} style={{ color: 'var(--accent)' }} />
            <span className="section-label">Academic Research Prototype</span>
            <span className="section-label mx-1" style={{ color: 'var(--text-muted)' }}>·</span>
            <span className="section-label" style={{ color: 'var(--text-muted)' }}>Manav Rachna University</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-4"
          >
            <span style={{ color: 'var(--text-primary)' }}>Ortho</span>
            <span className="gradient-text">Rad</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl font-light mb-4 leading-tight"
            style={{ color: 'var(--accent-pale)' }}
          >
            Radiomic Intelligence for Bone Tumour Classification.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg max-w-2xl mb-8 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            An experimental machine learning research project exploring multi-class bone tumour
            classification through handcrafted radiomic features and ensemble learning.
          </motion.p>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <button
              onClick={() => scrollTo('about')}
              className="px-6 py-3 rounded-lg font-semibold text-sm text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
              style={{ background: 'var(--accent)' }}
            >
              Explore the Research
            </button>
            <button
              onClick={() => scrollTo('results')}
              className="px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{
                border: '1px solid var(--border-strong)',
                color: 'var(--accent-pale)',
                background: 'transparent',
              }}
            >
              Explore Model Performance
            </button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {stats.map(s => (
              <div key={s.label} className="glass rounded-xl px-4 py-3 text-center">
                <div className="text-xl font-black font-mono" style={{ color: 'var(--accent-light)' }}>
                  {s.value}
                </div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6"
      >
        <div className="disclaimer flex items-start gap-3 max-w-3xl">
          <Activity size={14} className="mt-0.5 shrink-0" style={{ color: '#d97706' }} />
          <span>
            <strong>Research Prototype Disclaimer:</strong> OrthoRad is an experimental academic system.
            It is not a clinically validated diagnostic device and must not be used for medical diagnosis.
          </span>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ color: 'var(--text-muted)' }}
      >
        <span className="text-xs">scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
