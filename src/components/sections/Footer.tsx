'use client';
import { motion } from 'framer-motion';
import { WEDDING } from '@/config/wedding';

export default function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.span
          className="font-punjabi text-gold-gradient block mb-4"
          style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            textShadow: '0 0 30px rgba(201,168,76,0.3)',
          }}
          animate={{
            textShadow: [
              '0 0 20px rgba(201,168,76,0.2)',
              '0 0 50px rgba(201,168,76,0.5)',
              '0 0 20px rgba(201,168,76,0.2)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          ੴ
        </motion.span>

        <motion.h2
          className="font-script text-gold-gradient mb-2"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {WEDDING.bride.firstName} ♡ {WEDDING.groom.firstName}
        </motion.h2>

        <motion.p
          className="font-punjabi text-sm mb-6"
          style={{ color: 'rgba(201,168,76,0.55)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
        >
          {WEDDING.bride.namePunjabi} ♡ {WEDDING.groom.namePunjabi}
        </motion.p>

        <motion.p
          className="font-display font-light mb-2"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'rgba(245,230,200,0.6)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
        >
          {WEDDING.weddingDateString}
        </motion.p>

        <motion.p
          className="font-display font-light text-base mb-6"
          style={{ color: 'rgba(245,230,200,0.4)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {WEDDING.venues.ceremony.name}, Chandigarh
        </motion.p>

        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4))' }} />
          <span style={{ color: '#C9A84C', fontSize: '0.65rem' }}>✦ ✦ ✦</span>
          <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
        </div>

        <motion.p
          className="font-script mb-4"
          style={{ fontSize: '1.8rem', color: 'rgba(201,168,76,0.45)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {WEDDING.hashtag}
        </motion.p>

        <motion.p
          className="font-ui text-xs tracking-wider"
          style={{ color: 'rgba(245,230,200,0.25)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          Made with ♡ for the most beautiful day
        </motion.p>

        <a
          href="/admin"
          className="block mt-8 font-ui text-[10px] tracking-widest uppercase transition-colors duration-300"
          style={{ color: 'rgba(201,168,76,0.12)' }}
          onMouseEnter={e => ((e.target as HTMLAnchorElement).style.color = 'rgba(201,168,76,0.4)')}
          onMouseLeave={e => ((e.target as HTMLAnchorElement).style.color = 'rgba(201,168,76,0.12)')}
        >
          Admin
        </a>
      </div>
    </footer>
  );
}
