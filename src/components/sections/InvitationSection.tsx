'use client';
import { motion } from 'framer-motion';
import { Printer } from 'lucide-react';
import { WEDDING } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';
import LuxuryButton from '@/components/ui/LuxuryButton';

function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3 my-4">
      <div className="h-px w-12" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6))' }} />
      <span style={{ color: '#C9A84C', fontSize: '0.7rem' }}>✦ ✦ ✦</span>
      <div className="h-px w-12" style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.6), transparent)' }} />
    </div>
  );
}

export default function InvitationSection() {
  return (
    <section id="invitation" className="relative section-padding overflow-hidden">
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(92,26,42,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeader
          punjabi="ਵਿਆਹ ਦਾ ਸੱਦਾ ਪੱਤਰ"
          title="Wedding Invitation"
          subtitle="Kindly accept our heartfelt invitation to celebrate this sacred union."
        />

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            className="absolute -inset-6 rounded-3xl pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)',
              filter: 'blur(20px)',
            }}
          />

          <div
            className="relative overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #0f0803 0%, #150a04 40%, #0a0503 100%)',
              border: '1px solid rgba(201,168,76,0.35)',
              borderRadius: '24px',
              boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 60px rgba(201,168,76,0.1)',
            }}
          >
            <div
              className="h-1 w-full"
              style={{ background: 'linear-gradient(90deg, #3D0D18, #8B6914, #C9A84C, #FFD97D, #C9A84C, #8B6914, #3D0D18)' }}
            />

            <div className="px-8 sm:px-14 md:px-20 py-12 md:py-16">
              <div className="text-center mb-2">
                <span
                  className="font-punjabi text-gold-gradient block"
                  style={{
                    fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                    textShadow: '0 0 40px rgba(201,168,76,0.5)',
                    lineHeight: 1,
                  }}
                >
                  ੴ
                </span>
                <p
                  className="font-punjabi text-xs mt-2 tracking-widest"
                  style={{ color: 'rgba(201,168,76,0.6)' }}
                >
                  ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ
                </p>
              </div>

              <Ornament />

              <p
                className="font-display font-light italic text-center mb-6"
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                  color: 'rgba(245,230,200,0.6)',
                  letterSpacing: '0.08em',
                }}
              >
                With the blessings of Sri Guru Granth Sahib Ji
              </p>

              <FamilyBlock
                side="groom"
                person={WEDDING.groom.fullName}
                personPunjabi={WEDDING.groom.namePunjabi}
                father={WEDDING.groomFamily.father}
                mother={WEDDING.groomFamily.mother}
                patGrandfather={WEDDING.groomFamily.paternalGrandfather}
                patGrandmother={WEDDING.groomFamily.paternalGrandmother}
                label="Son of"
                labelPunjabi="ਪੁੱਤਰ"
              />

              <div className="flex flex-col items-center my-8">
                <Ornament />
                <motion.span
                  className="block my-2"
                  style={{ color: '#B76E79', fontSize: 'clamp(2rem, 5vw, 3rem)' }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  ♡
                </motion.span>
                <p
                  className="font-display font-light italic text-center"
                  style={{
                    fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
                    color: 'rgba(245,230,200,0.4)',
                    letterSpacing: '0.2em',
                  }}
                >
                  WEDS
                </p>
                <Ornament />
              </div>

              <FamilyBlock
                side="bride"
                person={WEDDING.bride.fullName}
                personPunjabi={WEDDING.bride.namePunjabi}
                father={WEDDING.brideFamily.father}
                mother={WEDDING.brideFamily.mother}
                patGrandfather={WEDDING.brideFamily.paternalGrandfather}
                patGrandmother={WEDDING.brideFamily.paternalGrandmother}
                label="Daughter of"
                labelPunjabi="ਧੀ"
              />

              <Ornament />

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
                <div
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(201,168,76,0.15)',
                  }}
                >
                  <p className="font-ui text-xs tracking-widest uppercase mb-3" style={{ color: 'rgba(201,168,76,0.6)' }}>
                    Anand Karaj
                  </p>
                  <p className="font-display font-light text-xl mb-1" style={{ color: '#F5E6C8' }}>
                    {WEDDING.weddingDateString}
                  </p>
                  <p className="font-ui text-sm" style={{ color: 'rgba(245,230,200,0.55)' }}>
                    10:30 AM
                  </p>
                  <div className="h-px my-3" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }} />
                  <p className="font-display font-light text-base" style={{ color: '#F5E6C8' }}>
                    {WEDDING.venues.ceremony.name}
                  </p>
                  <p className="font-ui text-xs mt-1" style={{ color: 'rgba(245,230,200,0.45)' }}>
                    {WEDDING.venues.ceremony.address}
                  </p>
                </div>

                <div
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(201,168,76,0.15)',
                  }}
                >
                  <p className="font-ui text-xs tracking-widest uppercase mb-3" style={{ color: 'rgba(201,168,76,0.6)' }}>
                    Reception
                  </p>
                  <p className="font-display font-light text-xl mb-1" style={{ color: '#F5E6C8' }}>
                    {WEDDING.weddingDateString}
                  </p>
                  <p className="font-ui text-sm" style={{ color: 'rgba(245,230,200,0.55)' }}>
                    7:00 PM Onwards
                  </p>
                  <div className="h-px my-3" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }} />
                  <p className="font-display font-light text-base" style={{ color: '#F5E6C8' }}>
                    {WEDDING.venues.reception.name}
                  </p>
                  <p className="font-ui text-xs mt-1" style={{ color: 'rgba(245,230,200,0.45)' }}>
                    {WEDDING.venues.reception.address}
                  </p>
                </div>
              </div>

              <Ornament />

              <p
                className="text-center font-ui text-sm"
                style={{ color: 'rgba(245,230,200,0.45)' }}
              >
                🙏 Langar (community meal) will be served at the Gurdwara following the ceremony.<br/>
                All are welcome regardless of caste, colour, or creed.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-6 text-center">
                {[WEDDING.contacts.brideUncle, WEDDING.contacts.groomUncle].map(c => (
                  <div key={c.name}>
                    <p className="font-ui text-xs" style={{ color: 'rgba(201,168,76,0.7)' }}>{c.name}</p>
                    <a
                      href={`tel:${c.phone.replace(/\s/g, '')}`}
                      className="font-display font-light text-base"
                      style={{ color: '#F5E6C8' }}
                    >
                      {c.phone}
                    </a>
                  </div>
                ))}
              </div>

              <p
                className="text-center font-script mt-8"
                style={{ fontSize: '1.6rem', color: 'rgba(201,168,76,0.5)' }}
              >
                {WEDDING.hashtag}
              </p>
            </div>

            <div
              className="h-1 w-full"
              style={{ background: 'linear-gradient(90deg, #3D0D18, #8B6914, #C9A84C, #FFD97D, #C9A84C, #8B6914, #3D0D18)' }}
            />
          </div>
        </motion.div>

        <div className="flex justify-center mt-8">
          <LuxuryButton variant="ghost" onClick={() => window.print()}>
            <Printer size={14} />
            Save / Print Invitation
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}

function FamilyBlock({
  side, person, personPunjabi, father, mother,
  patGrandfather, patGrandmother, label, labelPunjabi,
}: {
  side: string; person: string; personPunjabi: string;
  father: string; mother: string;
  patGrandfather: string; patGrandmother: string;
  label: string; labelPunjabi: string;
}) {
  return (
    <div className="text-center">
      <p className="font-ui text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(201,168,76,0.5)' }}>
        {labelPunjabi} · {label}
      </p>
      <p className="font-display font-light mb-1" style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)', color: 'rgba(245,230,200,0.5)' }}>
        {patGrandfather} &amp; {patGrandmother}
      </p>
      <p className="font-display font-light mb-3" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)', color: 'rgba(245,230,200,0.65)' }}>
        {father} &amp; {mother}
      </p>
      <p
        className="font-script text-gold-gradient block"
        style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', lineHeight: 1.1 }}
      >
        {person}
      </p>
      <p className="font-punjabi text-sm mt-1" style={{ color: 'rgba(201,168,76,0.6)' }}>
        {personPunjabi}
      </p>
    </div>
  );
}
