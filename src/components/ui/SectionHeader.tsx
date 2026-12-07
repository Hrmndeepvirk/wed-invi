'use client';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  punjabi?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionHeader({
  punjabi,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {punjabi && (
        <motion.p
          variants={itemVariants}
          className="font-punjabi text-sm tracking-[0.3em] mb-3"
          style={{ color: 'rgba(201,168,76,0.7)' }}
        >
          {punjabi}
        </motion.p>
      )}

      <motion.div variants={itemVariants} className="relative inline-block">
        <h2
          className="font-display font-light text-gold-gradient"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h2>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className={`mt-6 ${centered ? 'flex justify-center' : 'flex'} items-center gap-4`}
      >
        <span className="h-px flex-1 max-w-20" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6))' }} />
        <span className="text-gold text-lg" style={{ color: '#C9A84C' }}>✦</span>
        <span className="h-px flex-1 max-w-20" style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.6), transparent)' }} />
      </motion.div>

      {subtitle && (
        <motion.p
          variants={itemVariants}
          className="mt-6 font-ui font-light max-w-2xl text-base leading-relaxed"
          style={{
            color: light ? 'rgba(245,230,200,0.7)' : 'rgba(245,230,200,0.6)',
            margin: centered ? '24px auto 0' : '24px 0 0',
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}