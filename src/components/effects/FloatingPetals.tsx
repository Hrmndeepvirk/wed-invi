'use client';
import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  phase: number;
  phaseSpeed: number;
}

const PETAL_COLORS = ['#B76E79', '#C9A84C', '#F5E6C8', '#E8A0B0', '#D4A0C0', '#FFD97D'];
const COUNT = 18;

function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.opacity;

  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(
    p.size * 0.6,  -p.size * 0.5,
    p.size * 0.8,   p.size * 0.3,
    0,              p.size
  );
  ctx.bezierCurveTo(
    -p.size * 0.8,  p.size * 0.3,
    -p.size * 0.6, -p.size * 0.5,
    0,             -p.size
  );
  ctx.closePath();

  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
  grad.addColorStop(0, p.color + 'CC');
  grad.addColorStop(1, p.color + '44');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.restore();
}

export default function FloatingPetals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    const petals: Petal[] = [];

    const create = (): Petal => ({
      x: Math.random() * canvas.width,
      y: -30,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.025,
      size: Math.random() * 12 + 6,
      speedY: Math.random() * 1.2 + 0.4,
      speedX: (Math.random() - 0.5) * 0.6,
      opacity: Math.random() * 0.5 + 0.2,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: Math.random() * 0.02 + 0.005,
    });

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    for (let i = 0; i < COUNT; i++) {
      const p = create();
      p.y = Math.random() * canvas.height;
      petals.push(p);
    }
    window.addEventListener('resize', resize);

    let spawnTimer = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      spawnTimer++;
      if (spawnTimer > 120 && petals.length < COUNT * 1.5) {
        petals.push(create());
        spawnTimer = 0;
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.phase += p.phaseSpeed;
        p.x += p.speedX + Math.sin(p.phase) * 0.5;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.y > canvas.height + 30) {
          petals.splice(i, 1);
        } else {
          drawPetal(ctx, p);
        }
      }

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
      style={{ opacity: 0.6 }}
    />
  );
}