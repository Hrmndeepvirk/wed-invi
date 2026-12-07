'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

/* Replace src with real Firebase Storage URLs once you upload photos */
const PHOTOS = [
  { id: '1', src: '', alt: 'Pre-wedding shoot', category: 'pre-wedding', aspect: 'portrait' },
  { id: '2', src: '', alt: 'Romantic moment',   category: 'pre-wedding', aspect: 'landscape' },
  { id: '3', src: '', alt: 'Garden shoot',      category: 'pre-wedding', aspect: 'portrait' },
  { id: '4', src: '', alt: 'Couple portrait',   category: 'couple',      aspect: 'square'   },
  { id: '5', src: '', alt: 'Engagement',        category: 'couple',      aspect: 'landscape' },
  { id: '6', src: '', alt: 'Mehendi',           category: 'events',      aspect: 'portrait' },
  { id: '7', src: '', alt: 'Sangeet night',     category: 'events',      aspect: 'landscape' },
  { id: '8', src: '', alt: 'Candid laughter',   category: 'candid',      aspect: 'square'   },
  { id: '9', src: '', alt: 'Family moment',     category: 'family',      aspect: 'landscape' },
];

const CATEGORIES = ['all', 'pre-wedding', 'couple', 'events', 'candid', 'family'];

const HEIGHT_MAP: Record<string, string> = {
  portrait:  'h-64',
  landscape: 'h-44',
  square:    'h-52',
};

const GRADIENT_MAP: Record<string, string> = {
  '1': 'linear-gradient(135deg, #1a0d08, #2d1a10, #3d1508)',
  '2': 'linear-gradient(135deg, #080d1a, #101a2d, #082540)',
  '3': 'linear-gradient(135deg, #0d1a0d, #1a2d10, #152408)',
  '4': 'linear-gradient(135deg, #1a080d, #2d0f15, #3d0818)',
  '5': 'linear-gradient(135deg, #1a1208, #2d200a, #3d2a05)',
  '6': 'linear-gradient(135deg, #0d0d1a, #15152d, #100835)',
  '7': 'linear-gradient(135deg, #1a0d10, #2d1018, #3d0814)',
  '8': 'linear-gradient(135deg, #0d1a18, #102d25, #083d30)',
  '9': 'linear-gradient(135deg, #1a1408, #2d220a, #3d2c05)',
};

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIdx, setLightboxIdx]       = useState<number | null>(null);

  const filtered = activeCategory === 'all'
    ? PHOTOS
    : PHOTOS.filter(p => p.category === activeCategory);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prev = () => setLightboxIdx(i => i !== null ? (i - 1 + filtered.length) % filtered.length : null);
  const next = () => setLightboxIdx(i => i !== null ? (i + 1) % filtered.length : null);

  return (
    <section id="gallery" className="relative section-padding overflow-hidden">
      <div
        className="absolute left-0 top-1/3 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeader
          punjabi="ਤਸਵੀਰਾਂ"
          title="Gallery"
          subtitle="Stolen glances, golden moments, and a lifetime of memories beginning here."
        />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full font-ui text-xs tracking-widest uppercase transition-all duration-300"
              style={{
                background: activeCategory === cat
                  ? 'linear-gradient(135deg, #8B6914, #C9A84C)'
                  : 'rgba(255,255,255,0.04)',
                color:      activeCategory === cat ? '#1a0e03' : 'rgba(245,230,200,0.55)',
                border:     activeCategory === cat ? 'none' : '1px solid rgba(201,168,76,0.2)',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="masonry-grid">
          <AnimatePresence>
            {filtered.map((photo, i) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                className={`masonry-item group relative overflow-hidden rounded-2xl cursor-none ${HEIGHT_MAP[photo.aspect]}`}
                onClick={() => openLightbox(i)}
              >
                {photo.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    style={{
                      background: GRADIENT_MAP[photo.id],
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span className="font-display font-light text-2xl" style={{ color: 'rgba(201,168,76,0.25)' }}>
                      {photo.alt}
                    </span>
                  </div>
                )}

                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
                >
                  <ZoomIn size={28} color="#C9A84C" />
                </div>

                <div
                  className="absolute bottom-0 left-0 right-0 px-4 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(0deg, rgba(8,5,3,0.85) 0%, transparent 100%)' }}
                >
                  <p className="font-ui text-xs" style={{ color: 'rgba(245,230,200,0.7)' }}>{photo.alt}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 font-ui text-sm"
          style={{ color: 'rgba(245,230,200,0.3)' }}
        >
          📸 Photos coming soon — upload to Firebase Storage to display your pre-wedding shoot here.
        </motion.p>
      </div>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-4xl w-full mx-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ ease: [0.34, 1.56, 0.64, 1], duration: 0.5 }}
              onClick={e => e.stopPropagation()}
            >
              <div
                className="rounded-3xl overflow-hidden aspect-video flex items-center justify-center"
                style={{ background: GRADIENT_MAP[filtered[lightboxIdx].id] ?? '#1a0e03', minHeight: 280 }}
              >
                {filtered[lightboxIdx].src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={filtered[lightboxIdx].src} alt={filtered[lightboxIdx].alt} className="w-full h-full object-cover" />
                ) : (
                  <p className="font-display font-light text-2xl" style={{ color: 'rgba(201,168,76,0.3)' }}>
                    {filtered[lightboxIdx].alt}
                  </p>
                )}
              </div>

              <button
                onClick={closeLightbox}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(201,168,76,0.2)', border: '1px solid rgba(201,168,76,0.4)' }}
              >
                <X size={16} color="#C9A84C" />
              </button>

              {filtered.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(201,168,76,0.3)' }}
                  >
                    <ChevronLeft size={18} color="#C9A84C" />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(201,168,76,0.3)' }}
                  >
                    <ChevronRight size={18} color="#C9A84C" />
                  </button>
                </>
              )}

              <p className="text-center mt-4 font-ui text-xs" style={{ color: 'rgba(245,230,200,0.5)' }}>
                {lightboxIdx + 1} / {filtered.length} — {filtered[lightboxIdx].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
