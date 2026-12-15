import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUp, AlertTriangle } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Dataset', id: 'dataset' },
  { label: 'Pipeline', id: 'pipeline' },
  { label: 'Models', id: 'models' },
  { label: 'Results', id: 'results' },
  { label: 'Case Studies', id: 'cases' },
  { label: 'Team', id: 'team' },
  { label: 'My Contribution', id: 'my-contribution' },
  { label: 'Tech Stack', id: 'tech' },
  { label: 'Challenges', id: 'challenges' },
  { label: 'Limitations', id: 'limitations' },
];

export default function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer id="conclusion" className="relative section-sep pt-20 pb-10" style={{ background: 'var(--bg-base)' }}>
      <div className="absolute inset-0 bg-grid" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Closing statement */}
        <FadeIn>
          <div className="text-center mb-16">
            <div className="text-5xl mb-6">🦴</div>
            <blockquote className="text-2xl sm:text-3xl font-light text-white max-w-3xl mx-auto leading-snug mb-6">
              "Turning radiographic images into structured insights through{' '}
              <span className="gradient-text font-semibold">handcrafted features</span>,{' '}
              machine learning, and ensemble intelligence."
            </blockquote>
            <p className="text-slate-500 text-sm">— OrthoRad Project, 2024</p>
          </div>
        </FadeIn>

        {/* Project info */}
        <FadeIn delay={0.1}>
          <div className="glass rounded-2xl p-8 mb-10 text-center">
            <div className="text-3xl font-black tracking-tight mb-2">
              <span className="text-white">Ortho</span>
              <span className="gradient-text">Rad</span>
            </div>
            <p className="text-slate-400 text-sm mb-6 max-w-xl mx-auto">
              Multi-Class Bone Tumour Classification in Plain Radiographs Using Radiomic Feature Fusion and Equal-Weight Soft-Voting Ensemble Learning
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-500 mb-6">
              <span>Manav Rachna University</span>
              <span className="text-slate-700">·</span>
              <span>Department of Computer Science and Engineering</span>
              <span className="text-slate-700">·</span>
              <span>Academic Research Project</span>
            </div>
            {/* Team */}
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {['Sidhant Gautam', 'Aastha Jha', 'Shivam Aditya Singh', 'Sakshi Singh'].map((m) => (
                <span key={m} className="tag">{m}</span>
              ))}
            </div>
            {/* Disclaimer */}
            <div className="flex items-start gap-3 text-xs text-amber-400/80 max-w-2xl mx-auto text-left border border-amber-500/15 bg-amber-500/5 rounded-xl p-4">
              <AlertTriangle size={14} className="shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">Research Prototype Disclaimer:</strong>{' '}
                OrthoRad is an experimental academic system developed for research exploration at Manav Rachna University.
                It has not been validated in any clinical environment and must not be used for medical diagnosis, clinical decision support, or patient care under any circumstances.
                Results reflect performance on a specific academic dataset partition only.
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Navigation */}
        <FadeIn delay={0.2}>
          <div className="mb-10">
            <div className="text-xs text-slate-600 mb-4 text-center">Navigate</div>
            <div className="flex flex-wrap justify-center gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="nav-link text-xs hover:text-electric-400"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Bottom bar */}
        <FadeIn delay={0.3}>
          <div className="flex items-center justify-between pt-6 border-t border-white/5">
            <div className="text-xs text-slate-600">
              © 2024 OrthoRad Research Project · Manav Rachna University
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-electric-400 transition-colors"
            >
              <ArrowUp size={12} />
              Back to top
            </button>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
