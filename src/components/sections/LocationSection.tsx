'use client';
import { motion } from 'framer-motion';
import { MapPin, Car, Building2, Navigation, ExternalLink } from 'lucide-react';
import { WEDDING } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import LuxuryButton from '@/components/ui/LuxuryButton';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function LocationSection() {
  return (
    <section id="location" className="relative section-padding overflow-hidden">
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(92,26,42,0.15) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeader
          punjabi="ਸਥਾਨ"
          title="Find Us"
          subtitle="We can't wait to welcome you. Here's how to reach us."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mt-4">

          <div className="flex flex-col gap-6">
            <ScrollReveal direction="left" delay={0.1}>
              <VenueCard
                label="Anand Karaj"
                icon="🙏"
                name={WEDDING.venues.ceremony.name}
                address={WEDDING.venues.ceremony.address}
                time="Monday, 14th Dec · 10:30 AM"
                mapsUrl={WEDDING.venues.ceremony.mapsUrl}
              />
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <VenueCard
                label="Reception"
                icon="🥂"
                name={WEDDING.venues.reception.name}
                address={WEDDING.venues.reception.address}
                time="Monday, 14th Dec · 7:00 PM"
                mapsUrl={WEDDING.venues.reception.mapsUrl}
              />
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.3}>
              <div className="grid grid-cols-2 gap-4">
                <InfoCard icon={<Car size={16} />} title="Parking" body={WEDDING.venues.parking} />
                <div className="flex flex-col gap-4">
                  {WEDDING.venues.hotels.map(h => (
                    <InfoCard key={h.name} icon={<Building2 size={16} />} title={h.name} body={`${h.distance} away`} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={0.15}>
            <GlassCard hover={false} className="overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <div className="relative w-full h-full" style={{ minHeight: 380 }}>
                {process.env.NEXT_PUBLIC_MAPS_EMBED_URL ? (
                  <iframe
                    src={process.env.NEXT_PUBLIC_MAPS_EMBED_URL}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Wedding Venue Map"
                    style={{ filter: 'invert(0.9) hue-rotate(180deg) brightness(0.85)' }}
                  />
                ) : (
                  /* Map placeholder */
                  <div
                    className="w-full h-full flex flex-col items-center justify-center gap-4"
                    style={{ background: 'linear-gradient(135deg, #0f0803, #1a0b05)', minHeight: 380 }}
                  >
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <MapPin size={40} color="#C9A84C" />
                    </motion.div>
                    <p className="font-display font-light text-xl" style={{ color: '#F5E6C8' }}>
                      Chandigarh, Punjab
                    </p>
                    <p className="font-ui text-sm text-center px-8" style={{ color: 'rgba(245,230,200,0.45)' }}>
                      Add your Google Maps Embed URL in .env.local to show the interactive map here.
                    </p>
                    <LuxuryButton
                      size="sm"
                      variant="ghost"
                      href={WEDDING.venues.ceremony.mapsUrl}
                      external
                    >
                      <Navigation size={12} />
                      Open in Google Maps
                      <ExternalLink size={10} />
                    </LuxuryButton>
                  </div>
                )}

                <div
                  className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-center justify-between"
                  style={{
                    background: 'linear-gradient(0deg, rgba(8,5,3,0.9) 0%, transparent 100%)',
                  }}
                >
                  <p className="font-ui text-xs" style={{ color: 'rgba(245,230,200,0.5)' }}>
                    📍 Chandigarh, Punjab 160000
                  </p>
                  <LuxuryButton
                    size="sm"
                    variant="ghost"
                    href={WEDDING.venues.ceremony.mapsUrl}
                    external
                  >
                    <Navigation size={11} />
                    Directions
                  </LuxuryButton>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function VenueCard({ label, icon, name, address, time, mapsUrl }: {
  label: string; icon: string; name: string; address: string; time: string; mapsUrl?: string;
}) {
  return (
    <GlassCard className="p-6">
      <div className="flex items-start gap-4">
        <span className="text-2xl">{icon}</span>
        <div className="flex-1">
          <p className="font-ui text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(201,168,76,0.6)' }}>
            {label}
          </p>
          <p className="font-display font-light text-lg mb-1" style={{ color: '#F5E6C8' }}>{name}</p>
          <p className="font-ui text-sm mb-1" style={{ color: 'rgba(245,230,200,0.5)' }}>
            <MapPin size={11} className="inline mr-1" style={{ color: '#C9A84C' }} />
            {address}
          </p>
          <p className="font-ui text-xs" style={{ color: 'rgba(201,168,76,0.55)' }}>
            🕐 {time}
          </p>
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 font-ui text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: '#C9A84C' }}
            >
              <Navigation size={11} />
              Get Directions
              <ExternalLink size={10} />
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

function InfoCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <GlassCard className="p-4">
      <span style={{ color: '#C9A84C' }}>{icon}</span>
      <p className="font-ui text-xs font-medium mt-2 mb-1" style={{ color: '#F5E6C8' }}>{title}</p>
      <p className="font-ui text-xs leading-snug" style={{ color: 'rgba(245,230,200,0.55)' }}>{body}</p>
    </GlassCard>
  );
}
