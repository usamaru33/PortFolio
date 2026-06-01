'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' as Parameters<typeof useInView>[1]['margin'] });
  return { ref, inView };
}

interface Achievement {
  text: string;
  highlight?: boolean;
}

interface ResearchProject {
  title: string;
  subtitle: string;
  description: string;
  achievements: Achievement[];
  accentColor: string;
  glowColor: string;
  tags: string[];
}

const projects: ResearchProject[] = [
  {
    title: 'Wobbly!',
    subtitle: 'VR Windsurfing',
    description:
      'VR空間での床面傾斜錯覚を用いた自己運動感覚の拡張に関する研究。仮想空間において物理的な身体感覚を再現・拡張する新しいアプローチを探求。',
    achievements: [
      { text: 'Augmented Humans (AHs) 2026  ポスター・デモ発表', highlight: false },
      { text: 'ヒューマンインターフェースシンポジウム  優秀プレゼンテーション賞受賞', highlight: true },
    ],
    accentColor: '#00D4FF',
    glowColor: 'rgba(0,212,255,',
    tags: ['VR', 'Locomotion', 'Haptics', 'Unity', 'Perception'],
  },
];

function AchievementBadge({ text, highlight }: Achievement) {
  return (
    <div
      className="flex items-start gap-2 py-2 px-3 rounded-xl text-sm leading-snug"
      style={{
        background: highlight
          ? 'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,107,53,0.1))'
          : 'rgba(255,255,255,0.4)',
        border: highlight
          ? '1px solid rgba(255,215,0,0.4)'
          : '1px solid rgba(255,255,255,0.6)',
      }}
    >
      <span style={{ color: highlight ? '#FFD700' : '#00D4FF', marginTop: 1, flexShrink: 0 }}>
        {highlight ? '🏆' : '📋'}
      </span>
      <span style={{ color: '#2d2d4e', fontWeight: highlight ? 700 : 500 }}>{text}</span>
    </div>
  );
}

function ResearchCard({ project, delay, inView }: { project: ResearchProject; delay: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className="glass rounded-3xl p-8 md:p-10 relative overflow-hidden transition-all duration-500 cursor-default"
      style={{
        boxShadow: `0 8px 50px ${project.glowColor}0.06)`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = `0 0 50px ${project.glowColor}0.35), 0 0 100px ${project.glowColor}0.15)`;
        el.style.transform = 'translateY(-6px)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = `0 8px 50px ${project.glowColor}0.06)`;
        el.style.transform = 'translateY(0)';
      }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${project.glowColor}0.08) 0%, transparent 70%)`,
          transform: 'translate(30%, -30%)',
        }}
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span
            className="text-xs font-bold tracking-widest uppercase mb-2 block"
            style={{ color: `${project.accentColor}` }}
          >
            Research Project
          </span>
          <h3
            className="font-black text-3xl md:text-4xl"
            style={{ color: '#1a1a2e', letterSpacing: '-0.03em' }}
          >
            {project.title}{' '}
            <span style={{ color: project.accentColor }}>{project.subtitle}</span>
          </h3>
        </div>

        {/* Animated icon */}
        <div
          className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
          style={{
            background: `linear-gradient(135deg, ${project.glowColor}0.2), rgba(255,255,255,0.5))`,
            border: `1px solid ${project.glowColor}0.3)`,
            boxShadow: `0 0 20px ${project.glowColor}0.2)`,
          }}
        >
          🌊
        </div>
      </div>

      {/* Description */}
      <p className="text-base leading-relaxed mb-6" style={{ color: '#3d3d5e' }}>
        {project.description}
      </p>

      {/* Achievements */}
      <div className="space-y-3 mb-6">
        {project.achievements.map((a, i) => (
          <AchievementBadge key={i} {...a} />
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: `${project.glowColor}0.1)`,
              border: `1px solid ${project.glowColor}0.3)`,
              color: project.accentColor,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function ResearchSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="research" className="relative py-32 px-6" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto">
        <div ref={ref}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p
              className="text-sm font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: 'rgba(180,120,255,0.9)' }}
            >
              03 — Research
            </p>
            <h2
              className="font-black text-gradient-cool"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                letterSpacing: '-0.03em',
              }}
            >
              研究実績
            </h2>
          </motion.div>

          {/* Cards */}
          <div className="space-y-8">
            {projects.map((project, i) => (
              <ResearchCard key={project.title} project={project} delay={i * 0.2} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
