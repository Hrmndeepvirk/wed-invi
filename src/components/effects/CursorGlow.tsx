'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 800, damping: 40 });
  const dotY = useSpring(mouseY, { stiffness: 800, damping: 40 });
  const glowX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const glowY = useSpring(mouseY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onDown  = () => setIsClicking(true);
    const onUp    = () => setIsClicking(false);
    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    const trackHover = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea, select, label').forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    trackHover();

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (typeof window === 'undefined') return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full"
        style={{
          left: glowX,
          top:  glowY,
          x: '-50%',
          y: '-50%',
          width:  isHovering ? 80 : 48,
          height: isHovering ? 80 : 48,
          background: isHovering
            ? 'radial-gradient(circle, rgba(201,168,76,0.25) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.3s ease, height 0.3s ease, background 0.3s ease',
        }}
      />

      <motion.div
        className="pointer-events-none fixed z-[10000] rounded-full"
        style={{
          left: dotX,
          top:  dotY,
          x: '-50%',
          y: '-50%',
          width:  isClicking ? 6 : isHovering ? 12 : 8,
          height: isClicking ? 6 : isHovering ? 12 : 8,
          backgroundColor: isHovering ? '#FFD97D' : '#C9A84C',
          boxShadow: '0 0 10px rgba(201,168,76,0.8)',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease',
        }}
      />

      <motion.div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: `radial-gradient(600px circle at ${glowX}px ${glowY}px, rgba(201,168,76,0.04) 0%, transparent 40%)`,
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  );
}
