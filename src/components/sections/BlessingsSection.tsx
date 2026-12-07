'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BLESSINGS } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';

export default function BlessingsSection() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % BLESSINGS.length), 6000);
    return () => clearInterval(t);
  }, []);

  const blessing = BLESSINGS[idx];

  return (
    <section id="blessings" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)' }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <SectionHeader
          punjabi="ਵਾਹਿਗੁਰੂ ਜੀ ਦੀ ਬਖਸ਼ਿਸ਼"
          title="Waheguru's Blessings"
          subtitle="Sacred verses from Sri Guru Granth Sahib Ji — the eternal light guiding this union."
        />

        <motion.div
          className="mb-12"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.span
            className="font-punjabi block text-gold-gradient"
            style={{
              fontSize: 'clamp(5rem, 16vw, 12rem)',
              lineHeight: 1,
              filter: 'drop-shadow(0 0 40px rgba(201,168,76,0.4))',
            }}
            animate={{
              filter: [
                'drop-shadow(0 0 30px rgba(201,168,76,0.3))',
                'drop-shadow(0 0 70px rgba(201,168,76,0.7))',
                'drop-shadow(0 0 30px rgba(201,168,76,0.3))',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            ੴ
          </motion.span>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.96 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl px-8 sm:px-14 py-10 sm:py-14"
          >
            <p
              className="font-punjabi mb-6 leading-relaxed"
              style={{
                fontSize: 'clamp(1.1rem, 3vw, 1.7rem)',
                color: '#F5E6C8',
                textShadow: '0 0 20px rgba(201,168,76,0.2)',
              }}
            >
              {blessing.gurmukhi}
            </p>

            <div className="flex items-center gap-4 justify-center my-5">
              <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.5))' }} />
              <span style={{ color: '#C9A84C', fontSize: '0.6rem' }}>✦</span>
              <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.5), transparent)' }} />
            </div>

            <p
              className="font-display font-light italic mb-4"
              style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.2rem)', color: 'rgba(245,230,200,0.55)' }}
            >
              {blessing.transliteration}
            </p>

            <p
              className="font-display font-light text-lg mb-6"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.4rem)', color: 'rgba(245,230,200,0.8)', fontStyle: 'italic' }}
            >
              &ldquo;{blessing.translation}&rdquo;
            </p>

            <p
              className="font-ui text-xs tracking-widest uppercase"
              style={{ color: 'rgba(201,168,76,0.45)' }}
            >
              — {blessing.source}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-2 mt-8">
          {BLESSINGS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === idx ? 20 : 6,
                height: 6,
                background: i === idx ? '#C9A84C' : 'rgba(201,168,76,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
