'use client';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import clsx from 'clsx';

interface LuxuryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'gold' | 'ghost' | 'maroon';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  external?: boolean;
}

export default function LuxuryButton({
  children,
  onClick,
  href,
  variant = 'gold',
  size = 'md',
  className,
  disabled,
  type = 'button',
  external,
}: LuxuryButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 500, damping: 40 });
  const springY = useSpring(y, { stiffness: 500, damping: 40 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.25;
    const dy = (e.clientY - cy) * 0.25;
    x.set(dx);
    y.set(dy);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-xs',
    md: 'px-8 py-3.5 text-sm',
    lg: 'px-10 py-4 text-base',
  };

  const styles: Record<string, React.CSSProperties> = {
    gold: {
      background: 'linear-gradient(135deg, #8B6914 0%, #C9A84C 30%, #FFD97D 60%, #C9A84C 80%, #8B6914 100%)',
      backgroundSize: '200% auto',
      color: '#1a0e03',
    },
    ghost: {
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(201,168,76,0.35)',
      color: '#C9A84C',
      backdropFilter: 'blur(10px)',
    },
    maroon: {
      background: 'linear-gradient(135deg, #3D0D18, #5C1A2A, #7A1A3A)',
      color: '#F5E6C8',
      border: '1px solid rgba(201,168,76,0.25)',
    },
  };

  const baseClass = clsx(
    'relative inline-flex items-center justify-center gap-2 rounded-full',
    'font-ui font-medium tracking-widest uppercase overflow-hidden',
    'transition-all duration-200 select-none',
    sizes[size],
    disabled && 'opacity-40 pointer-events-none',
    className
  );

  const motionProps = {
    ref,
    style: { x: springX, y: springY, ...styles[variant] } as React.CSSProperties,
    className: baseClass,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileHover: { scale: 1.05, ...(variant === 'gold' ? { backgroundPosition: 'right center' } : {}) },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 25 },
  };

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <motion.span
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0%, transparent 70%)',
        }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...(motionProps as Parameters<typeof motion.a>[0])}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...(motionProps as Parameters<typeof motion.button>[0])}
    >
      {inner}
    </motion.button>
  );
}