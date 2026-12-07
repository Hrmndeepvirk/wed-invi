'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Our Story',    href: '#story'      },
  { label: 'Countdown',   href: '#countdown'  },
  { label: 'Events',      href: '#events'     },
  { label: 'Invitation',  href: '#invitation' },
  { label: 'Location',    href: '#location'   },
  { label: 'Gallery',     href: '#gallery'    },
  { label: 'RSVP',        href: '#rsvp'       },
  { label: 'Blessings',   href: '#blessings'  },
];

export default function Navigation() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [activeSection, setActive]  = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else          document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          backdropFilter: scrolled ? 'blur(20px) saturate(1.6)' : 'blur(0px)',
          background:     scrolled ? 'rgba(8,5,3,0.85)' : 'transparent',
          borderBottom:   scrolled ? '1px solid rgba(201,168,76,0.15)' : '1px solid transparent',
          transition: 'backdrop-filter 0.4s, background 0.4s, border-color 0.4s',
        }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 group"
        >
          <span
            className="font-punjabi text-gold-gradient"
            style={{ fontSize: '1.4rem', textShadow: '0 0 20px rgba(201,168,76,0.5)' }}
          >
            ੴ
          </span>
          <span
            className="font-script hidden sm:block"
            style={{ fontSize: '1.5rem', color: '#C9A84C', letterSpacing: '0.02em' }}
          >
            S ♡ H
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="relative font-ui text-xs tracking-widest uppercase transition-colors duration-300"
                style={{ color: activeSection === link.href ? '#C9A84C' : 'rgba(245,230,200,0.6)' }}
              >
                {link.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: '#C9A84C' }}
                />
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => scrollTo('#rsvp')}
          className="hidden lg:flex items-center gap-2 px-5 py-2 rounded-full text-xs tracking-widest uppercase font-medium transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, #8B6914, #C9A84C)',
            color: '#1a0e03',
          }}
        >
          RSVP
        </button>

        <button
          onClick={() => setMenuOpen(o => !o)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="block h-px rounded-full"
              style={{ width: i === 1 ? 20 : 26, backgroundColor: '#C9A84C' }}
              animate={menuOpen ? {
                rotate:     i === 0 ? 45 : i === 2 ? -45 : 0,
                y:          i === 0 ? 8  : i === 2 ? -8  : 0,
                opacity:    i === 1 ? 0  : 1,
                width:      i === 1 ? 0  : 26,
              } : {}}
              transition={{ duration: 0.25 }}
            />
          ))}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center lg:hidden"
            style={{ background: 'rgba(3,1,0,0.97)', backdropFilter: 'blur(30px)' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className="font-punjabi text-gold-gradient mb-8 block"
              style={{ fontSize: '2.5rem', textShadow: '0 0 30px rgba(201,168,76,0.6)' }}
            >
              ੴ
            </span>
            <ul className="flex flex-col items-center gap-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.1 }}
                >
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-display font-light text-3xl transition-colors duration-300"
                    style={{ color: '#F5E6C8', letterSpacing: '0.02em' }}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.button
              onClick={() => scrollTo('#rsvp')}
              className="mt-10 px-8 py-3 rounded-full text-sm tracking-widest uppercase font-medium"
              style={{ background: 'linear-gradient(135deg, #8B6914, #C9A84C)', color: '#1a0e03' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Attend the Wedding
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
