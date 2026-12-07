'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Clock, Shirt, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { EVENTS } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import LuxuryButton from '@/components/ui/LuxuryButton';
import type { WeddingEvent } from '@/types';

function addToGoogleCalendar(event: WeddingEvent) {
  const title  = encodeURIComponent(`${event.name} – Simran & Harman Wedding`);
  const loc    = encodeURIComponent(`${event.venue}, ${event.venueAddress}`);
  const details = encodeURIComponent(event.description);
  const base   = new Date('2027-01-25').toISOString().replace(/-|:|\.\d{3}/g, '').slice(0, 8);
  const url    = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&location=${loc}&details=${details}`;
  window.open(url, '_blank', 'noopener');
}

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard variant="dark" hover className="overflow-hidden">
        <div
          className="h-1 w-full"
          style={{ background: 'linear-gradient(90deg, #8B6914, #C9A84C, #FFD97D, #C9A84C, #8B6914)' }}
        />

        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{event.icon}</span>
              <div>
                <h3
                  className="font-display font-light"
                  style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: '#F5E6C8' }}
                >
                  {event.name}
                </h3>
                <p
                  className="font-punjabi text-xs mt-0.5"
                  style={{ color: 'rgba(201,168,76,0.6)' }}
                >
                  {event.namePunjabi}
                </p>
              </div>
            </div>

            <button
              onClick={() => setExpanded(e => !e)}
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
            >
              {expanded
                ? <ChevronUp  size={14} color="#C9A84C" />
                : <ChevronDown size={14} color="#C9A84C" />}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <InfoRow icon={<Clock     size={13} />} text={event.time}    />
            <InfoRow icon={<Calendar  size={13} />} text={event.date}    />
            <InfoRow icon={<MapPin    size={13} />} text={event.venue}   />
            <InfoRow icon={<Shirt     size={13} />} text={event.dressCode} />
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  className="py-4 px-4 rounded-xl mb-4"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,168,76,0.12)' }}
                >
                  <p
                    className="font-ui font-light leading-relaxed text-sm"
                    style={{ color: 'rgba(245,230,200,0.7)' }}
                  >
                    {event.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap gap-3 mt-2">
            <LuxuryButton
              size="sm"
              variant="ghost"
              onClick={() => addToGoogleCalendar(event)}
            >
              <Calendar size={12} />
              Add to Calendar
            </LuxuryButton>

            {event.mapsUrl && (
              <LuxuryButton
                size="sm"
                variant="ghost"
                href={event.mapsUrl}
                external
              >
                <MapPin size={12} />
                Directions
                <ExternalLink size={10} />
              </LuxuryButton>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function InfoRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-start gap-2">
      <span style={{ color: 'rgba(201,168,76,0.6)', marginTop: 2 }}>{icon}</span>
      <span className="font-ui text-xs leading-snug" style={{ color: 'rgba(245,230,200,0.65)' }}>
        {text}
      </span>
    </div>
  );
}

export default function EventsSection() {
  return (
    <section id="events" className="relative section-padding overflow-hidden">
      <div
        className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeader
          punjabi="ਵਿਆਹ ਦੀਆਂ ਰਸਮਾਂ"
          title="Wedding Celebrations"
          subtitle="Six days of love, laughter, and sacred traditions. Celebrate every moment with us."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {EVENTS.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
