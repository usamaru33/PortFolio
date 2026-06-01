'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return { ref, inView };
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay },
  },
});

export default function AboutSection() {
  const { ref, inView } = useScrollReveal();

  const stats = [
    { label: '専攻', value: 'VR / HCI' },
    { label: '学年', value: '4回生' },
    { label: '大学', value: '立命館大学' },
    { label: '分野', value: '情報理工学部' },
  ];

  return (
    <section id="about" className="relative py-32 px-6" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto">
        <div ref={ref}>
          {/* Section header */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-center mb-16"
          >
            <p
              className="text-sm font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: 'rgba(0,212,255,0.8)' }}
            >
              01 — About Me
            </p>
            <h2
              className="font-black text-4xl md:text-6xl mb-0"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                letterSpacing: '-0.03em',
              }}
            >
              <span className="text-gradient-cool">Who I Am</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Text block */}
            <motion.div
              variants={fadeUp(0.15)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="glass rounded-3xl p-8 md:p-10"
              style={{
                boxShadow: '0 8px 60px rgba(0,212,255,0.08), 0 2px 30px rgba(0,0,0,0.05)',
              }}
            >
              <p
                className="text-lg md:text-xl leading-relaxed font-medium mb-6"
                style={{ color: '#2d2d4e' }}
              >
                立命館大学{' '}
                <span className="text-gradient-warm font-bold">情報理工学部</span>{' '}
                4回生。
              </p>
              <p
                className="text-base md:text-lg leading-relaxed mb-6"
                style={{ color: '#3d3d5e' }}
              >
                <strong style={{ color: '#FF6B35' }}>VR（仮想現実）</strong>および
                <strong style={{ color: '#00D4FF' }}>HCI（ヒューマンコンピュータインタラクション）</strong>
                領域を専攻。
              </p>
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#3d3d5e' }}>
                主な研究テーマは、VR空間における
                <strong className="text-gradient-warm"> 「自己スケール感覚」</strong>
                の形成要因に関する体系的分析です。
              </p>

              <div
                className="mt-8 pt-6"
                style={{ borderTop: '1px solid rgba(0,212,255,0.2)' }}
              >
                <p className="text-sm font-semibold tracking-wide mb-3" style={{ color: 'rgba(26,26,46,0.5)' }}>
                  RESEARCH INTEREST
                </p>
                <div className="flex flex-wrap gap-2">
                  {['VR/XR', 'HCI', '自己スケール感覚', '知覚心理学', 'インタラクション設計'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: 'rgba(0,212,255,0.1)',
                        border: '1px solid rgba(0,212,255,0.3)',
                        color: '#00D4FF',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              variants={fadeUp(0.3)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={fadeUp(0.3 + i * 0.08)}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  className="glass rounded-2xl p-6 text-center transition-all duration-300 cursor-default"
                  style={{
                    boxShadow: '0 4px 30px rgba(255,215,0,0.06)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      '0 0 30px rgba(255,215,0,0.25), 0 0 70px rgba(255,215,0,0.1)';
                    (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.04)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      '0 4px 30px rgba(255,215,0,0.06)';
                    (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)';
                  }}
                >
                  <p
                    className="text-xs font-semibold tracking-widest uppercase mb-2"
                    style={{ color: 'rgba(26,26,46,0.4)' }}
                  >
                    {s.label}
                  </p>
                  <p className="font-black text-lg text-gradient-warm">{s.value}</p>
                </motion.div>
              ))}

              {/* Big decorative card */}
              <motion.div
                variants={fadeUp(0.55)}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="col-span-2 glass rounded-2xl p-6"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,107,53,0.08), rgba(0,212,255,0.08))',
                  border: '1px solid rgba(255,215,0,0.25)',
                  boxShadow: '0 4px 30px rgba(255,107,53,0.08)',
                }}
              >
                <p
                  className="text-xs font-semibold tracking-widest uppercase mb-3"
                  style={{ color: 'rgba(26,26,46,0.4)' }}
                >
                  VISION
                </p>
                <p
                  className="font-bold text-base leading-relaxed"
                  style={{ color: '#2d2d4e' }}
                >
                  「現実とVRの境界が溶ける瞬間」を
                  <br />
                  エンジニアリングで創り出す
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
