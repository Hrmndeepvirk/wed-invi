'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { STORY_CHAPTERS } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';

export default function StorySection() {
  return (
    <section id="story" className="relative section-padding overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(92,26,42,0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeader
          punjabi="ਸਾਡੀ ਕਹਾਣੀ"
          title="Our Story"
          subtitle="A love story written by Waheguru — two souls destined to find each other."
        />

        <div className="relative mt-20">
          <div className="timeline-line" />

          <div className="flex flex-col gap-16">
            {STORY_CHAPTERS.map((chapter, i) => (
              <StoryCard key={chapter.id} chapter={chapter} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryCard({ chapter, index }: { chapter: typeof STORY_CHAPTERS[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
          style={{
            background: 'linear-gradient(135deg, #3D0D18, #5C1A2A)',
            border: '2px solid rgba(201,168,76,0.5)',
            boxShadow: '0 0 20px rgba(201,168,76,0.3)',
          }}
        >
          {chapter.icon}
        </motion.div>
      </div>

      <motion.div
        className={`${isLeft ? 'md:col-start-1' : 'md:col-start-2'} md:row-start-1`}
        initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlassCard className="p-7 md:p-9">
          <div className="flex items-start gap-4">
            <span className="md:hidden text-2xl flex-shrink-0">{chapter.icon}</span>
            <div>
              <p
                className="font-ui text-xs tracking-widest uppercase mb-1"
                style={{ color: 'rgba(201,168,76,0.7)' }}
              >
                {chapter.year}
              </p>
              <h3
                className="font-display font-light mb-3"
                style={{
                  fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)',
                  color: '#F5E6C8',
                }}
              >
                {chapter.title}
              </h3>
              <p
                className="font-ui font-light leading-relaxed"
                style={{ color: 'rgba(245,230,200,0.65)', fontSize: '0.95rem' }}
              >
                {chapter.description}
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        className={`hidden md:flex ${isLeft ? 'md:col-start-2' : 'md:col-start-1'} md:row-start-1 ${isLeft ? 'justify-start pl-16' : 'justify-end pr-16'} items-center`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <span
          className="font-display font-light text-gold-gradient"
          style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', opacity: 0.3 }}
        >
          {chapter.year}
        </span>
      </motion.div>
    </div>
  );
}
