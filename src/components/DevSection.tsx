'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' as Parameters<typeof useInView>[1]['margin'] });
  return { ref, inView };
}

interface LinkItem {
  label: string;
  url: string;
  icon: string;
  color: string;
}

interface DevProject {
  title: string;
  description: string;
  achievements: string[];
  links: LinkItem[];
  accentColor: string;
  glowColor: string;
  emoji: string;
  tags: string[];
}

const projects: DevProject[] = [
  {
    title: 'AruCo',
    description:
      '認知症予防を目的としたVRフィットネス＆クイズサービス。コントローラーの動きで前進しながら、記憶力を鍛えるゲームプレイを実現。',
    achievements: [
      '技育博2024 出展',
      '企業賞 DeNA賞 受賞',
      '企業賞 ゆめみ賞 受賞',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/anshibagundan/AruCo', icon: '🐙', color: '#1a1a2e' },
      { label: 'YouTube', url: 'https://youtu.be/7JYdoASC2S0?si=rq7NEVLioKZgVszv', icon: '▶', color: '#FF0000' },
    ],
    accentColor: '#FF6B35',
    glowColor: 'rgba(255,107,53,',
    emoji: '🧠',
    tags: ['Unity', 'VR', 'Healthcare', 'Game'],
  },
  {
    title: 'HubMe',
    description:
      '大学生向けサークル双方向マッチングプラットフォーム。学生が自分の興味・活動を登録するだけで、サークル側からの直接スカウトが可能。',
    achievements: [
      '技育博2024 出展',
      'JPHACKS 優秀賞 受賞',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/ShibeaRlz/HubMe', icon: '🐙', color: '#1a1a2e' },
    ],
    accentColor: '#FF0090',
    glowColor: 'rgba(255,0,144,',
    emoji: '🤝',
    tags: ['Web', 'Matching', 'React', 'Next.js'],
  },
  {
    title: 'HandSnapSwitch',
    description:
      '指パッチン（ハンドスナップ）をトリガーにしてハンズフリーで操作できるソフトウェア。アイトラッキングブラウジングとの併用で究極の非接触UI体験を実現。',
    achievements: [],
    links: [
      { label: 'GitHub', url: 'https://github.com/usamaru33/HandSnapSwitch', icon: '🐙', color: '#1a1a2e' },
    ],
    accentColor: '#FFD700',
    glowColor: 'rgba(255,215,0,',
    emoji: '👌',
    tags: ['HCI', 'Gesture', 'Eye Tracking', 'Accessibility'],
  },
];

function LinkButton({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold glass transition-all duration-300 hover:scale-105"
      style={{
        color: link.color === '#1a1a2e' ? '#2d2d4e' : link.color,
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow =
          `0 0 20px ${link.color === '#1a1a2e' ? 'rgba(26,26,46,0.3)' : link.color.replace(')', ',0.4)').replace('#', 'rgba(').replace(/([0-9A-F]{2})/gi, (m, i) => `${parseInt(m, 16)},`).slice(0, -1) + ')'}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
      }}
    >
      <span>{link.icon}</span>
      <span>{link.label}</span>
    </a>
  );
}

function DevCard({ project, delay, inView }: { project: DevProject; delay: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className="glass rounded-3xl p-7 md:p-8 relative overflow-hidden flex flex-col transition-all duration-500 cursor-default"
      style={{
        boxShadow: `0 8px 40px ${project.glowColor}0.05)`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = `0 0 40px ${project.glowColor}0.35), 0 0 100px ${project.glowColor}0.15)`;
        el.style.transform = 'translateY(-6px) scale(1.01)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = `0 8px 40px ${project.glowColor}0.05)`;
        el.style.transform = 'translateY(0) scale(1)';
      }}
    >
      {/* Corner accent */}
      <div
        className="absolute top-0 left-0 w-32 h-32 rounded-br-[4rem] pointer-events-none"
        style={{
          background: `radial-gradient(circle at top left, ${project.glowColor}0.12), transparent 70%)`,
        }}
      />

      {/* Emoji icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 relative z-10"
        style={{
          background: `linear-gradient(135deg, ${project.glowColor}0.2), rgba(255,255,255,0.5))`,
          border: `1px solid ${project.glowColor}0.4)`,
          boxShadow: `0 0 20px ${project.glowColor}0.2)`,
        }}
      >
        {project.emoji}
      </div>

      {/* Title */}
      <h3
        className="font-black text-2xl mb-3 relative z-10"
        style={{ color: '#1a1a2e', letterSpacing: '-0.02em' }}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed mb-5 flex-grow relative z-10" style={{ color: '#4d4d6e' }}>
        {project.description}
      </p>

      {/* Achievements */}
      {project.achievements.length > 0 && (
        <div className="space-y-2 mb-5 relative z-10">
          {project.achievements.map((a) => (
            <div key={a} className="flex items-center gap-2 text-sm">
              <span style={{ color: project.accentColor, fontWeight: 700, fontSize: '1rem' }}>🏆</span>
              <span style={{ color: '#3d3d5e', fontWeight: 600 }}>{a}</span>
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5 relative z-10">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-full text-xs font-semibold"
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

      {/* Links */}
      <div className="flex flex-wrap gap-2 relative z-10">
        {project.links.map((link) => (
          <LinkButton key={link.label} link={link} />
        ))}
      </div>
    </motion.div>
  );
}

export default function DevSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="dev" className="relative py-32 px-6" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto">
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
              style={{ color: 'rgba(255,215,0,0.9)' }}
            >
              04 — Development
            </p>
            <h2
              className="font-black text-gradient-warm"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                letterSpacing: '-0.03em',
              }}
            >
              Works & Hackathons
            </h2>
          </motion.div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <DevCard key={p.title} project={p} delay={i * 0.15} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
