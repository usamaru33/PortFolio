'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  alpha: number;
  alphaDir: number;
  alphaSpeed: number;
}

const PALETTE = [
  '0,212,255',   // cyan
  '255,0,144',   // magenta
  '255,215,0',   // gold
  '255,107,53',  // orange
  '180,120,255', // purple
];

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let W = window.innerWidth;
    let H = window.innerHeight;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 160;
    const particles: Particle[] = Array.from({ length: COUNT }, () => {
      const r = Math.random() * 3 + 0.5;
      const colorIdx = Math.floor(Math.random() * PALETTE.length);
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.08,
        radius: r,
        baseRadius: r,
        color: PALETTE[colorIdx],
        alpha: Math.random(),
        alphaDir: Math.random() > 0.5 ? 1 : -1,
        alphaSpeed: Math.random() * 0.007 + 0.003,
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, W, H);

      // Soft ambient background gradient
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.5, W * 0.9);
      bg.addColorStop(0, 'rgba(255,248,250,0.4)');
      bg.addColorStop(0.4, 'rgba(240,252,255,0.35)');
      bg.addColorStop(0.7, 'rgba(255,252,240,0.3)');
      bg.addColorStop(1, 'rgba(250,240,255,0.3)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      for (const p of particles) {
        // Update alpha (twinkle)
        p.alpha += p.alphaDir * p.alphaSpeed;
        if (p.alpha > 0.95) { p.alpha = 0.95; p.alphaDir = -1; }
        if (p.alpha < 0.05) { p.alpha = 0.05; p.alphaDir = 1; }

        // Move
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20;
        if (p.y > H + 20) p.y = -20;

        // Outer glow
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 8);
        gr.addColorStop(0,   `rgba(${p.color},${(p.alpha * 0.9).toFixed(2)})`);
        gr.addColorStop(0.3, `rgba(${p.color},${(p.alpha * 0.35).toFixed(2)})`);
        gr.addColorStop(1,   `rgba(${p.color},0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 8, 0, Math.PI * 2);
        ctx.fillStyle = gr;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${Math.min(p.alpha + 0.3, 1).toFixed(2)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0, opacity: 0.75 }}
      aria-hidden="true"
    />
  );
}
