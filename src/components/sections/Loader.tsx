'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

interface LoaderParticle {
  id: number;
  x: string;
  y: string;
  tx: string;
  ty: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const LOADER_COLORS = ['#C9A84C', '#FFD97D', '#FFD700', '#8B6914', '#F5E6C8'];
const PHASE_DURATIONS = { gather: 1200, symbol: 1000, card: 800, text: 1200, hold: 600, exit: 800 };
const TOTAL = Object.values(PHASE_DURATIONS).reduce((a, b) => a + b, 0);

function generateParticles(count: number): LoaderParticle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle   = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const radius  = 30 + Math.random() * 40; // vw units for end position near center
    return {
      id:       i,
      x:        `${50 + Math.cos(angle) * (35 + Math.random() * 30)}vw`,
      y:        `${50 + Math.sin(angle) * (25 + Math.random() * 25)}vh`,
      tx:       `${50 + Math.cos(angle) * radius * 0.08}vw`,
      ty:       `${50 + Math.sin(angle) * radius * 0.06}vh`,
      size:     Math.random() * 3 + 1,
      duration: 0.8 + Math.random() * 0.6,
      delay:    Math.random() * 0.5,
      color:    LOADER_COLORS[Math.floor(Math.random() * LOADER_COLORS.length)],
    };
  });
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<'gather' | 'symbol' | 'card' | 'text' | 'exit'>('gather');
  const [progress, setProgress] = useState(0);
  const [particles] = useState(() => generateParticles(60));
  const rafRef = useRef<number>();
  const startRef = useRef<number>();

  useEffect(() => {
    const tick = (now: number) => {
      if (!startRef.current) startRef.current = now;
      const elapsed = now - startRef.current;
      setProgress(Math.min(elapsed / TOTAL, 1));

      const g = PHASE_DURATIONS.gather;
      const gs = g + PHASE_DURATIONS.symbol;
      const gc = gs + PHASE_DURATIONS.card;
      const gt = gc + PHASE_DURATIONS.text;
      const gh = gt + PHASE_DURATIONS.hold;

      if (elapsed < g)        setPhase('gather');
      else if (elapsed < gs)  setPhase('symbol');
      else if (elapsed < gc)  setPhase('card');
      else if (elapsed < gt)  setPhase('text');
      else if (elapsed < gh)  setPhase('text');
      else                    setPhase('exit');

      if (elapsed < TOTAL) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, PHASE_DURATIONS.exit);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [onComplete]);

  const isExiting = phase === 'exit';

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden"
          style={{ background: '#030201' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  `${150 + i * 80}px`,
                height: `${150 + i * 80}px`,
                left:   `${10 + i * 18}%`,
                top:    `${15 + i * 12}%`,
                background: `radial-gradient(circle, ${i % 2 === 0 ? 'rgba(201,168,76,0.12)' : 'rgba(92,26,42,0.15)'} 0%, transparent 70%)`,
                filter: 'blur(40px)',
              }}
              animate={{
                x: [0, 30, -20, 0],
                y: [0, -40, 20, 0],
              }}
              transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            />
          ))}

          {particles.map(p => (
            <motion.div
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
                left: p.x,
                top:  p.y,
                transform: 'translate(-50%, -50%)',
              }}
              animate={phase !== 'gather' ? {
                left: '50%',
                top:  '50%',
                opacity: [1, 0],
                scale:   [1, 0],
              } : {
                opacity: [0, 1, 0.8],
              }}
              transition={{
                duration:  p.duration,
                delay:     p.delay,
                ease:      'easeInOut',
              }}
            />
          ))}

          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.6) 0%, transparent 60%)' }}
            initial={{ width: 0, height: 0, opacity: 0 }}
            animate={phase !== 'gather' ? {
              width:   280,
              height:  280,
              opacity: [0, 0.8, 0.3],
            } : { width: 40, height: 40, opacity: 0.2 }}
            transition={{ duration: 0.8 }}
          />

          <motion.div
            className="relative z-10 flex flex-col items-center justify-center text-center px-12 py-14"
            style={{
              minWidth: 'min(90vw, 520px)',
              borderRadius: '28px',
            }}
            initial={{ opacity: 0, scale: 0.6, backdropFilter: 'blur(0px)' }}
            animate={['card', 'text'].includes(phase) ? {
              opacity: 1,
              scale:   1,
              backdropFilter: 'blur(24px)',
            } : {
              opacity: 0,
              scale:   0.7,
            }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div
              className="absolute inset-0"
              style={{
                borderRadius: 28,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
                border: '1px solid rgba(201,168,76,0.3)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 60px rgba(201,168,76,0.15)',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 28,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%)',
              }}
            />

            <motion.div
              className="relative z-10 mb-4"
              initial={{ opacity: 0, y: 20, scale: 0.5 }}
              animate={['symbol', 'card', 'text'].includes(phase) ? {
                opacity: 1,
                y:       0,
                scale:   1,
              } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <span
                className="font-punjabi text-gold-gradient block"
                style={{
                  fontSize: 'clamp(3rem, 10vw, 5rem)',
                  lineHeight: 1,
                  textShadow: '0 0 40px rgba(201,168,76,0.8)',
                  filter: 'drop-shadow(0 0 20px rgba(201,168,76,0.6))',
                }}
              >
                ੴ
              </span>
            </motion.div>

            <motion.div
              className="relative z-10 w-24 h-px mb-6"
              style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={['card', 'text'].includes(phase) ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />

            {[
              { text: 'Two Hearts',   delay: 0.1, size: 'clamp(1.6rem, 4vw, 2.4rem)', weight: '300' },
              { text: 'One Soul',     delay: 0.3, size: 'clamp(2rem, 5vw, 3rem)',      weight: '400' },
              { text: 'One Journey',  delay: 0.5, size: 'clamp(1.6rem, 4vw, 2.4rem)', weight: '300' },
            ].map(({ text, delay, size, weight }) => (
              <motion.p
                key={text}
                className="relative z-10 font-display font-light text-gold-gradient block"
                style={{ fontSize: size, fontWeight: weight, lineHeight: 1.2, marginBottom: 4 }}
                initial={{ opacity: 0, y: 20, clipPath: 'inset(0 100% 0 0)' }}
                animate={phase === 'text' ? {
                  opacity:  1,
                  y:        0,
                  clipPath: 'inset(0 0% 0 0)',
                } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              className="relative z-10 mt-8 w-48 h-px rounded-full overflow-hidden"
              style={{ background: 'rgba(201,168,76,0.15)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #8B6914, #C9A84C, #FFD97D)',
                  boxShadow: '0 0 8px rgba(201,168,76,0.8)',
                }}
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: progress }}
                transition={{ duration: 0.1 }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: 340,
              height: 340,
              borderRadius: '50%',
              border: '1px solid rgba(201,168,76,0.15)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          >
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#C9A84C',
                boxShadow: '0 0 12px #C9A84C',
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
