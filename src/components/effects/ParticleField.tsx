'use client';
import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;
  opacityDelta: number;
  color: string;
  isStar: boolean;
  rotation: number;
  rotationSpeed: number;
}

const COLORS = ['#C9A84C', '#FFD97D', '#FFD700', '#F5E6C8', '#B76E79', '#8B6914', '#FFFFF0'];
const COUNT  = 140;

export default function ParticleField({ opacity = 0.45 }: { opacity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    const particles: Particle[] = [];

    const create = (x?: number, y?: number): Particle => ({
      x: x ?? Math.random() * canvas.width,
      y: y ?? Math.random() * canvas.height,
      size: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.4 + 0.08),
      opacity: Math.random() * 0.55 + 0.08,
      opacityDelta: (Math.random() - 0.5) * 0.006,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      isStar: Math.random() > 0.65,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
    });

    const drawStar = (x: number, y: number, r: number, angle: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * r * 3.5, Math.sin(a) * r * 3.5);
      }
      ctx.strokeStyle = ctx.fillStyle as string;
      ctx.lineWidth = r * 0.5;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    };

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    for (let i = 0; i < COUNT; i++) particles.push(create());
    window.addEventListener('resize', resize);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.opacity += p.opacityDelta;
        p.rotation += p.rotationSpeed;

        if (p.opacity <= 0.04 || p.opacity >= 0.75) p.opacityDelta *= -1;
        if (p.y < -10)                               particles[i] = create(p.x, canvas.height + 5);
        if (p.x < -10)                               particles[i] = create(canvas.width + 5, p.y);
        if (p.x > canvas.width + 10)                 particles[i] = create(-5, p.y);

        ctx.globalAlpha = p.opacity;
        ctx.fillStyle   = p.color;

        if (p.isStar) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = p.opacity * 0.6;
          drawStar(p.x, p.y, p.size, p.rotation);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity }}
    />
  );
}