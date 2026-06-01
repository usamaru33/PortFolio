'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function useScrollReveal(margin = '-80px') {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: margin as Parameters<typeof useInView>[1]['margin'] });
  return { ref, inView };
}

interface Skill {
  name: string;
  level: number;
  color: string;
  glow: string;
  icon: string;
}

const skills: { category: string; icon: string; color: string; glow: string; items: Skill[] }[] = [
  {
    category: 'Web Development',
    icon: '🌐',
    color: 'rgba(0,212,255,0.15)',
    glow: 'rgba(0,212,255,0.3)',
    items: [
      { name: 'React', level: 88, color: '#00D4FF', glow: 'rgba(0,212,255,0.5)', icon: '⚛️' },
      { name: 'Next.js', level: 82, color: '#B478FF', glow: 'rgba(180,120,255,0.5)', icon: '▲' },
      { name: 'TypeScript', level: 78, color: '#00D4FF', glow: 'rgba(0,212,255,0.4)', icon: '📘' },
    ],
  },
  {
    category: 'XR / 3D',
    icon: '🥽',
    color: 'rgba(255,107,53,0.12)',
    glow: 'rgba(255,107,53,0.3)',
    items: [
      { name: 'Unity (URP / HDRP)', level: 85, color: '#FF6B35', glow: 'rgba(255,107,53,0.5)', icon: '🎮' },
      { name: 'Meta XR SDK', level: 80, color: '#FFD700', glow: 'rgba(255,215,0,0.5)', icon: '🥽' },
    ],
  },
];

function SkillBar({ skill, delay, inView }: { skill: Skill; delay: number; inView: boolean }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{skill.icon}</span>
          <span className="font-semibold text-sm" style={{ color: '#2d2d4e' }}>
            {skill.name}
          </span>
        </div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: delay + 0.6, duration: 0.4 }}
          className="text-xs font-bold"
          style={{ color: skill.color }}
        >
          {skill.level}%
        </motion.span>
      </div>

      {/* Track */}
      <div
        className="relative h-2 rounded-full overflow-hidden"
        style={{ background: 'rgba(26,26,46,0.06)' }}
      >
        {/* Fill bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute top-0 left-0 h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${skill.color}, ${skill.glow.replace('0.5', '0.8')})`,
            boxShadow: `0 0 10px ${skill.glow}`,
          }}
        />
        {/* Shimmer */}
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          animate={inView ? { x: `${skill.level * 3}%`, opacity: [0, 0.6, 0] } : {}}
          transition={{ duration: 1.2, delay: delay + 0.1, ease: 'easeInOut' }}
          className="absolute top-0 left-0 h-full w-12 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)',
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="skills" className="relative py-32 px-6" style={{ zIndex: 1 }}>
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
              style={{ color: 'rgba(255,107,53,0.85)' }}
            >
              02 — Skills
            </p>
            <h2
              className="font-black text-gradient-warm"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                letterSpacing: '-0.03em',
              }}
            >
              Technical Stack
            </h2>
          </motion.div>

          {/* Skill categories */}
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((cat, ci) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: ci * 0.2 }}
                className="glass rounded-3xl p-8 transition-all duration-500"
                style={{
                  background: `linear-gradient(135deg, ${cat.color}, rgba(255,255,255,0.55))`,
                  boxShadow: `0 8px 40px ${cat.glow.replace('0.3', '0.06')}`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 0 40px ${cat.glow}, 0 0 80px ${cat.glow.replace('0.3', '0.12')}`;
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 8px 40px ${cat.glow.replace('0.3', '0.06')}`;
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{cat.icon}</span>
                  <h3 className="font-black text-xl" style={{ color: '#1a1a2e' }}>
                    {cat.category}
                  </h3>
                </div>

                {cat.items.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    delay={ci * 0.2 + si * 0.15 + 0.3}
                    inView={inView}
                  />
                ))}
              </motion.div>
            ))}
          </div>

          {/* Bottom badge row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap gap-3 justify-center mt-10"
          >
            {['Git', 'Python', 'C#', 'Figma', 'Blender'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full text-sm font-semibold glass transition-all duration-200 hover:scale-105 cursor-default"
                style={{
                  color: '#2d2d4e',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                }}
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
