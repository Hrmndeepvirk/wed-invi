'use client';
import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCountdown } from '@/hooks/useCountdown';
import { WEDDING } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';

const UNITS = [
  { key: 'days',    label: 'Days',    labelPunjabi: 'ਦਿਨ',    max: 365 },
  { key: 'hours',   label: 'Hours',   labelPunjabi: 'ਘੰਟੇ',   max: 24  },
  { key: 'minutes', label: 'Minutes', labelPunjabi: 'ਮਿੰਟ',   max: 60  },
  { key: 'seconds', label: 'Seconds', labelPunjabi: 'ਸਕਿੰਟ',  max: 60  },
] as const;

function CircleUnit({
  value, label, labelPunjabi, max, delay,
}: {
  value: number; label: string; labelPunjabi: string; max: number; delay: number;
}) {
  const prev  = useRef(value);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    if (value !== prev.current) {
      setFlip(true);
      setTimeout(() => setFlip(false), 400);
      prev.current = value;
    }
  }, [value]);

  const pct = value / max;
  const r   = 54;
  const circ = 2 * Math.PI * r;
  const dash = circ - circ * pct;

  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg
          width="144" height="144"
          className="absolute inset-0 -rotate-90"
          viewBox="0 0 144 144"
        >
          <circle
            cx="72" cy="72" r={r}
            fill="none"
            stroke="rgba(201,168,76,0.1)"
            strokeWidth="2"
          />
          <motion.circle
            cx="72" cy="72" r={r}
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circ}
            animate={{ strokeDashoffset: dash }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#8B6914" />
              <stop offset="50%"  stopColor="#C9A84C" />
              <stop offset="100%" stopColor="#FFD97D" />
            </linearGradient>
          </defs>
        </svg>

        <div
          className="absolute inset-2 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
            boxShadow: 'inset 0 0 20px rgba(201,168,76,0.1)',
          }}
        />

        <div
          className="absolute w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            background: 'rgba(10,5,2,0.8)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(201,168,76,0.2)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={value}
              className="font-display font-light text-gold-gradient block leading-none text-center"
              style={{ fontSize: '2.2rem' }}
              initial={flip ? { rotateX: -90, opacity: 0 } : { opacity: 1 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={{ rotateX: 90, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {String(value).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="text-center">
        <p
          className="font-ui font-medium tracking-widest uppercase text-xs"
          style={{ color: 'rgba(201,168,76,0.7)' }}
        >
          {label}
        </p>
        <p
          className="font-punjabi text-xs mt-0.5"
          style={{ color: 'rgba(201,168,76,0.4)' }}
        >
          {labelPunjabi}
        </p>
      </div>
    </motion.div>
  );
}

export default function CountdownSection() {
  const countdown = useCountdown(WEDDING.weddingDate);

  return (
    <section id="countdown" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)' }} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeader
          punjabi="ਕਿੰਨਾ ਸਮਾਂ ਬਾਕੀ ਹੈ"
          title="Counting Down"
          subtitle={`To the most beautiful day — ${WEDDING.weddingDateString}`}
        />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 justify-items-center">
          {UNITS.map(({ key, label, labelPunjabi, max }, i) => (
            <CircleUnit
              key={key}
              value={countdown[key]}
              label={label}
              labelPunjabi={labelPunjabi}
              max={max}
              delay={i * 0.12}
            />
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p
            className="font-punjabi text-lg mb-2"
            style={{ color: 'rgba(201,168,76,0.7)' }}
          >
            ਆਨੰਦੁ ਭਇਆ ਮੇਰੀ ਮਾਏ
          </p>
          <p
            className="font-display font-light italic text-lg"
            style={{ color: 'rgba(245,230,200,0.5)' }}
          >
            I am in ecstasy, O my mother…
          </p>
        </motion.div>
      </div>
    </section>
  );
}
