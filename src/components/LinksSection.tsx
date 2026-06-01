'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' as Parameters<typeof useInView>[1]['margin'] });
  return { ref, inView };
}

interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  accentColor: string;
  glowColor: string;
  description: string;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 5.882zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ZennIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M.264 23.771h4.984c.264 0 .498-.147.645-.352L19.614.874c.176-.293-.029-.645-.381-.645h-4.72c-.235 0-.44.117-.557.323L.03 23.361c-.088.176-.029.41.234.41zM17.445 23.419l6.479-10.408c.205-.323-.029-.733-.41-.733h-4.691c-.176 0-.352.088-.44.235l-6.655 10.643c-.176.264.029.616.352.616h4.779c.176-.001.381-.118.586-.353z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

const links: SocialLink[] = [
  {
    id: 'link-github',
    label: 'GitHub',
    href: 'https://github.com/',
    icon: <GitHubIcon />,
    accentColor: '#1a1a2e',
    glowColor: 'rgba(26,26,46,',
    description: 'コード & リポジトリ',
  },
  {
    id: 'link-twitter',
    label: 'X (Twitter)',
    href: 'https://x.com/',
    icon: <XIcon />,
    accentColor: '#1a1a2e',
    glowColor: 'rgba(26,26,46,',
    description: '日々のつぶやき',
  },
  {
    id: 'link-zenn',
    label: 'Zenn',
    href: 'https://zenn.dev/',
    icon: <ZennIcon />,
    accentColor: '#00D4FF',
    glowColor: 'rgba(0,212,255,',
    description: '技術記事・アウトプット',
  },
  {
    id: 'link-email',
    label: 'Email',
    href: 'mailto:your@email.com',
    icon: <EmailIcon />,
    accentColor: '#FF6B35',
    glowColor: 'rgba(255,107,53,',
    description: 'お問い合わせ',
  },
];

export default function LinksSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="links" className="relative py-32 px-6" style={{ zIndex: 1 }}>
      <div className="max-w-4xl mx-auto text-center">
        <div ref={ref}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p
              className="text-sm font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: 'rgba(255,0,144,0.85)' }}
            >
              05 — Contact & Links
            </p>
            <h2
              className="font-black text-gradient-warm mb-4"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                letterSpacing: '-0.03em',
              }}
            >
              Connect
            </h2>
            <p className="text-lg font-medium" style={{ color: 'rgba(26,26,46,0.6)' }}>
              お気軽にご連絡ください。
            </p>
          </motion.div>

          {/* Link buttons */}
          <div className="flex flex-wrap gap-6 justify-center">
            {links.map((link, i) => (
              <motion.a
                key={link.id}
                id={link.id}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass flex flex-col items-center gap-3 p-6 rounded-3xl w-36 transition-all duration-300"
                style={{
                  color: link.accentColor,
                  boxShadow: `0 4px 24px ${link.glowColor}0.06)`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.boxShadow = `0 0 35px ${link.glowColor}0.45), 0 0 80px ${link.glowColor}0.18)`;
                  el.style.transform = 'translateY(-8px) scale(1.06)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.boxShadow = `0 4px 24px ${link.glowColor}0.06)`;
                  el.style.transform = 'translateY(0) scale(1)';
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${link.glowColor}0.15), rgba(255,255,255,0.6))`,
                    border: `1.5px solid ${link.glowColor}0.3)`,
                    boxShadow: `0 0 15px ${link.glowColor}0.15)`,
                    color: link.accentColor,
                  }}
                >
                  {link.icon}
                </div>
                <span className="font-bold text-sm" style={{ color: '#1a1a2e' }}>
                  {link.label}
                </span>
                <span className="text-xs text-center" style={{ color: 'rgba(26,26,46,0.5)' }}>
                  {link.description}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Footer note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-20 pt-8"
            style={{ borderTop: '1px solid rgba(26,26,46,0.08)' }}
          >
            <p className="text-sm font-medium" style={{ color: 'rgba(26,26,46,0.35)' }}>
              © 2025 Yutaro Maeno. Built with Next.js & Framer Motion.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
