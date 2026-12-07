'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { WEDDING } from '@/config/wedding';

export default function AudioPlayer() {
  const [playing, setPlaying]   = useState(false);
  const [visible, setVisible]   = useState(false);
  const audioRef                = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!WEDDING.music.url) return;
    const audio       = new Audio(WEDDING.music.url);
    audio.loop        = true;
    audio.volume      = 0.3;
    audioRef.current  = audio;

    const timer = setTimeout(() => setVisible(true), 3000);
    return () => {
      clearTimeout(timer);
      audio.pause();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  if (!WEDDING.music.url) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={toggle}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center group"
          style={{
            background: 'linear-gradient(135deg, rgba(8,5,3,0.9), rgba(20,10,3,0.95))',
            border: '1px solid rgba(201,168,76,0.35)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.6), 0 0 20px rgba(201,168,76,0.1)',
          }}
          title={playing ? 'Mute music' : 'Play background music'}
        >
          {playing ? (
            <div className="flex items-end gap-0.5 h-4">
              {[1, 2, 3, 4].map(i => (
                <motion.div
                  key={i}
                  className="w-0.5 rounded-full"
                  style={{ background: '#C9A84C' }}
                  animate={{ height: ['30%', '100%', '60%', '100%', '30%'] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          ) : (
            <VolumeX size={16} color="#C9A84C" />
          )}

          <span
            className="absolute right-full mr-3 bottom-1/2 translate-y-1/2 font-ui text-xs tracking-wider whitespace-nowrap px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
            style={{
              background: 'rgba(8,5,3,0.9)',
              border: '1px solid rgba(201,168,76,0.2)',
              color: 'rgba(245,230,200,0.7)',
            }}
          >
            {playing ? 'Mute' : 'Play Music'}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
