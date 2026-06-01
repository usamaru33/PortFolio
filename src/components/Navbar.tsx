'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#research', label: 'Research' },
  { href: '#dev', label: 'Works' },
  { href: '#links', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-500"
        style={
          scrolled
            ? {
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                borderBottom: '1px solid rgba(255,255,255,0.8)',
                boxShadow: '0 4px 30px rgba(0,0,0,0.06)',
              }
            : {}
        }
      >
        {/* Logo */}
        <a
          href="#hero"
          className="font-black text-xl tracking-tight"
          style={{ letterSpacing: '-0.04em' }}
        >
          <span className="text-gradient-warm">YM</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-semibold tracking-wide transition-all duration-200"
                style={{ color: 'rgba(26,26,46,0.65)' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#FF6B35';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(26,26,46,0.65)';
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hire me button */}
        <a
          href="#links"
          className="hidden md:inline-flex px-5 py-2 rounded-full text-sm font-bold text-white transition-all duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #FF6B35, #FFD700)',
            boxShadow: '0 0 20px rgba(255,107,53,0.3)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.boxShadow =
              '0 0 35px rgba(255,107,53,0.6), 0 0 70px rgba(255,215,0,0.2)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.boxShadow =
              '0 0 20px rgba(255,107,53,0.3)';
          }}
        >
          Contact ✉
        </a>

        {/* Hamburger */}
        <button
          id="nav-hamburger"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
        >
          <span
            className="block w-6 h-0.5 rounded-full transition-all duration-300"
            style={{
              background: '#1a1a2e',
              transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
            }}
          />
          <span
            className="block w-6 h-0.5 rounded-full transition-all duration-300"
            style={{
              background: '#1a1a2e',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-0.5 rounded-full transition-all duration-300"
            style={{
              background: '#1a1a2e',
              transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
            }}
          />
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-4 right-4 z-40 glass rounded-2xl p-6"
            style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.1)' }}
          >
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block text-lg font-bold py-1"
                    style={{ color: '#2d2d4e' }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
