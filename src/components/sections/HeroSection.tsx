'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { WEDDING } from '@/config/wedding';

const WORDS = ["Anand", "Blessings", "Love", "Together", "Forever", "Waheguru", "Karaj"];

export default function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0);
  const heroRef  = useRef<HTMLDivElement>(null);
  const mouseX   = useMotionValue(0);
  const mouseY   = useMotionValue(0);
  const springX  = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY  = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const textX    = useTransform(springX, [-1, 1], [-12, 12]);
  const textY    = useTransform(springY, [-1, 1], [-8,  8]);
  const bgX      = useTransform(springX, [-1, 1], [-25, 25]);
  const bgY      = useTransform(springY, [-1, 1], [-15, 15]);

  useEffect(() => {
    const interval = setInterval(() => setWordIdx(i => (i + 1) % WORDS.length), 2200);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = heroRef.current?.getBoundingClientRect();
    if (!r) return;
    mouseX.set((e.clientX - r.left) / r.width * 2 - 1);
    mouseY.set((e.clientY - r.top)  / r.height * 2 - 1);
  };

  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };
  const fadeUp  = {
    hidden:  { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: bgX, y: bgY }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(20,10,3,0.3) 0%, rgba(8,5,3,0.95) 100%)',
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full -left-40 top-1/4 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(92,26,42,0.35) 0%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'bokeh 18s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full -right-20 top-1/3 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.2) 0%, transparent 70%)',
            filter: 'blur(100px)',
            animation: 'bokeh 22s ease-in-out infinite reverse',
          }}
        />
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="w-full max-w-3xl h-[70vh] relative"
          style={{ x: bgX, y: bgY }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
        >
          <div
            className="w-full h-full photo-placeholder"
            style={{ borderRadius: 0 }}
          >
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(180deg, rgba(20,10,3,0) 0%, rgba(20,10,3,0.2) 40%, rgba(8,5,3,0.9) 100%), linear-gradient(135deg, rgba(92,26,42,0.15), rgba(201,168,76,0.08), rgba(92,26,42,0.15))',
              }}
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(0deg, #080503 0%, transparent 30%, transparent 70%, #080503 100%), linear-gradient(90deg, #080503 0%, transparent 20%, transparent 80%, #080503 100%)',
            }}
          />
        </motion.div>
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto"
        style={{ x: textX, y: textY }}
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="mb-6">
          <motion.span
            className="font-punjabi block"
            style={{
              fontSize: 'clamp(3rem, 8vw, 5.5rem)',
              color: '#C9A84C',
              textShadow: '0 0 60px rgba(201,168,76,0.8), 0 0 120px rgba(201,168,76,0.3)',
              lineHeight: 1,
            }}
            animate={{
              textShadow: [
                '0 0 40px rgba(201,168,76,0.6), 0 0 80px rgba(201,168,76,0.2)',
                '0 0 80px rgba(201,168,76,1.0), 0 0 160px rgba(201,168,76,0.4)',
                '0 0 40px rgba(201,168,76,0.6), 0 0 80px rgba(201,168,76,0.2)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            ੴ
          </motion.span>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="font-display font-light italic mb-8 tracking-wide"
          style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
            color: 'rgba(245,230,200,0.65)',
            letterSpacing: '0.15em',
          }}
        >
          With the blessings of Waheguru Ji
        </motion.p>

        <motion.div variants={fadeUp} className="mb-6 flex flex-col items-center gap-1 sm:flex-row sm:gap-6">
          <div className="flex flex-col items-center">
            <span
              className="font-script text-gold-gradient block"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 1.1 }}
            >
              {WEDDING.bride.firstName}
            </span>
            <span
              className="font-punjabi block text-xs tracking-widest mt-1"
              style={{ color: 'rgba(201,168,76,0.6)' }}
            >
              {WEDDING.bride.namePunjabi}
            </span>
          </div>

          <motion.span
            className="font-display text-rose-gold text-4xl sm:text-5xl select-none"
            style={{ color: '#B76E79' }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            ♡
          </motion.span>

          <div className="flex flex-col items-center">
            <span
              className="font-script text-gold-gradient block"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 1.1 }}
            >
              {WEDDING.groom.firstName}
            </span>
            <span
              className="font-punjabi block text-xs tracking-widest mt-1"
              style={{ color: 'rgba(201,168,76,0.6)' }}
            >
              {WEDDING.groom.namePunjabi}
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="flex items-center gap-4 mb-6 w-full justify-center"
        >
          <div className="h-px w-16 sm:w-32" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6))' }} />
          <span className="text-gold text-sm" style={{ color: '#C9A84C' }}>✦</span>
          <div className="h-px w-16 sm:w-32" style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.6), transparent)' }} />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="font-display font-light mb-8 tracking-widest"
          style={{
            fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
            color: 'rgba(245,230,200,0.55)',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}
        >
          request the honour of your presence
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="glass-card rounded-2xl px-8 sm:px-12 py-5 mb-10"
          style={{ maxWidth: 420 }}
        >
          <p
            className="font-display font-light tracking-wide text-center"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.35rem)', color: '#F5E6C8' }}
          >
            {WEDDING.weddingDateString}
          </p>
          <p
            className="font-punjabi text-center mt-1 text-xs tracking-wider"
            style={{ color: 'rgba(201,168,76,0.7)' }}
          >
            {WEDDING.weddingDatePunjabi}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="mb-12 h-7 overflow-hidden">
          <motion.span
            key={wordIdx}
            className="font-ui text-xs tracking-[0.4em] uppercase block"
            style={{ color: 'rgba(201,168,76,0.5)' }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            exit={{   y: -20, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {WORDS[wordIdx]}
          </motion.span>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="flex flex-col items-center gap-3"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="scroll-indicator" />
          <span className="font-ui text-[10px] tracking-[0.4em] uppercase" style={{ color: 'rgba(201,168,76,0.4)' }}>
            Scroll
          </span>
        </motion.div>
      </motion.div>

      {[
        'top-8 left-8 border-t border-l',
        'top-8 right-8 border-t border-r',
        'bottom-8 left-8 border-b border-l',
        'bottom-8 right-8 border-b border-r',
      ].map((cls, i) => (
        <motion.div
          key={i}
          className={`absolute hidden md:block w-12 h-12 ${cls}`}
          style={{ borderColor: 'rgba(201,168,76,0.25)' }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 + i * 0.1, duration: 0.5 }}
        />
      ))}
    </section>
  );
}
