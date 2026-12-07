'use client';
import { motion, type HTMLMotionProps } from 'framer-motion';
import clsx from 'clsx';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'default' | 'dark' | 'gold' | 'elevated';
  hover?: boolean;
  glow?: boolean;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full';
}

const variants = {
  default: 'bg-white/[0.04] border-[rgba(201,168,76,0.18)]',
  dark:    'bg-[rgba(5,3,1,0.65)] border-[rgba(201,168,76,0.18)]',
  gold:    'bg-[rgba(201,168,76,0.06)] border-[rgba(201,168,76,0.35)]',
  elevated:'bg-white/[0.06] border-[rgba(255,255,255,0.12)]',
};

const radii = {
  sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg',
  xl: 'rounded-xl', '2xl': 'rounded-2xl', '3xl': 'rounded-3xl', full: 'rounded-full',
};

export default function GlassCard({
  children,
  variant = 'default',
  hover = true,
  glow = false,
  rounded = '2xl',
  className,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={clsx(
        'relative overflow-hidden border',
        'backdrop-blur-[24px] saturate-150',
        variants[variant],
        radii[rounded],
        glow && 'shadow-[0_0_40px_rgba(201,168,76,0.2)]',
        className
      )}
      style={{
        boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
        ...props.style,
      }}
      whileHover={hover ? {
        scale: 1.015,
        boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 40px rgba(201,168,76,0.2), inset 0 1px 0 rgba(255,255,255,0.12)',
        borderColor: 'rgba(201,168,76,0.4)',
      } : {}}
      transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%, rgba(201,168,76,0.03) 100%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}