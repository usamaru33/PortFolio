'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Big radial light burst */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(255,215,0,0.18) 0%, rgba(0,212,255,0.12) 40%, rgba(255,0,144,0.08) 70%, transparent 100%)',
        }}
      />

      {/* Lens flare rings */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      >
        {[200, 320, 440, 580, 720].map((size, i) => (
          <div
            key={size}
            className="absolute rounded-full border"
            style={{
              width: size,
              height: size,
              left: -size / 2,
              top: -size / 2,
              borderColor: [
                'rgba(255,215,0,0.35)',
                'rgba(0,212,255,0.25)',
                'rgba(255,0,144,0.18)',
                'rgba(255,107,53,0.15)',
                'rgba(180,120,255,0.12)',
              ][i],
              animation: `flare ${2.5 + i * 0.5}s ease-in-out ${i * 0.3}s infinite alternate`,
              boxShadow: `0 0 ${30 + i * 20}px ${
                ['rgba(255,215,0,0.15)', 'rgba(0,212,255,0.1)', 'rgba(255,0,144,0.08)', 'rgba(255,107,53,0.06)', 'rgba(180,120,255,0.05)'][i]
              }`,
            }}
          />
        ))}
      </div>

      {/* Central burst */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 160,
          height: 160,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,250,220,1) 0%, rgba(255,215,0,0.7) 30%, rgba(255,107,53,0.3) 60%, transparent 80%)',
          boxShadow:
            '0 0 80px rgba(255,215,0,0.6), 0 0 160px rgba(255,107,53,0.3), 0 0 300px rgba(0,212,255,0.15)',
          animation: 'flare 3s ease-in-out infinite alternate',
        }}
        aria-hidden="true"
      />

      {/* Diagonal light streaks */}
      {['-45deg', '45deg', '0deg', '90deg'].map((angle, i) => (
        <div
          key={angle + i}
          className="absolute left-1/2 top-1/2 pointer-events-none"
          style={{
            width: '2px',
            height: `${300 + i * 80}px`,
            background: `linear-gradient(to bottom, transparent, ${
              ['rgba(255,215,0,0.5)', 'rgba(0,212,255,0.4)', 'rgba(255,0,144,0.35)', 'rgba(255,107,53,0.3)'][i]
            }, transparent)`,
            transform: `rotate(${angle}) translateX(-50%)`,
            transformOrigin: 'top center',
            animation: `pulse-slow ${2 + i * 0.4}s ease-in-out ${i * 0.2}s infinite alternate`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Text content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Name */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeUp}
        >
          <p
            className="text-sm font-semibold tracking-[0.4em] uppercase mb-4"
            style={{ color: 'rgba(255,107,53,0.9)' }}
          >
            Portfolio
          </p>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={1}
          variants={fadeUp}
          className="font-black leading-tight mb-6"
          style={{
            fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            letterSpacing: '-0.03em',
          }}
        >
          <span className="text-gradient-warm">Yutaro</span>
          <br />
          <span className="text-gradient-cool">Maeno</span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={2}
          variants={fadeUp}
          className="text-lg md:text-xl font-medium tracking-wide mb-10"
          style={{
            color: 'rgba(26,26,46,0.75)',
            textShadow: '0 0 20px rgba(255,255,255,0.8)',
          }}
        >
          空間と知覚の境界を、エンジニアリングで再定義する。
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={3}
          variants={fadeUp}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a
            href="#about"
            id="hero-cta-about"
            className="glass px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105"
            style={{
              color: '#1a1a2e',
              boxShadow: '0 0 20px rgba(0,212,255,0.25), 0 4px 24px rgba(0,0,0,0.08)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                '0 0 40px rgba(0,212,255,0.5), 0 0 80px rgba(0,212,255,0.2), 0 4px 24px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                '0 0 20px rgba(0,212,255,0.25), 0 4px 24px rgba(0,0,0,0.08)';
            }}
          >
            About Me ↓
          </a>
          <a
            href="#dev"
            id="hero-cta-works"
            className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide text-white transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #FFD700)',
              boxShadow: '0 0 20px rgba(255,107,53,0.4), 0 4px 20px rgba(255,107,53,0.2)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                '0 0 40px rgba(255,107,53,0.7), 0 0 80px rgba(255,215,0,0.3)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                '0 0 20px rgba(255,107,53,0.4), 0 4px 20px rgba(255,107,53,0.2)';
            }}
          >
            Works ↓
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: 'rgba(26,26,46,0.4)' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-12 rounded-full"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,107,53,0.6), transparent)',
            animation: 'pulse-slow 2s ease-in-out infinite',
          }}
        />
      </motion.div>
    </section>
  );
}
