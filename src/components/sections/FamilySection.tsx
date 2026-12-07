'use client';
import { motion } from 'framer-motion';
import { BRIDE_FAMILY, GROOM_FAMILY, WEDDING } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import ScrollReveal from '@/components/animations/ScrollReveal';
import type { FamilyMember } from '@/types';

function MemberCard({ member, delay }: { member: FamilyMember; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard className="p-4 text-center" rounded="xl">
        <div
          className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center text-xl"
          style={{
            background: member.isDeceased
              ? 'linear-gradient(135deg, rgba(60,60,60,0.4), rgba(40,40,40,0.6))'
              : 'linear-gradient(135deg, rgba(92,26,42,0.4), rgba(201,168,76,0.15))',
            border: `1px solid ${member.isDeceased ? 'rgba(255,255,255,0.1)' : 'rgba(201,168,76,0.3)'}`,
          }}
        >
          {member.isDeceased ? '🙏' : '👤'}
        </div>

        <p
          className="font-display font-light text-sm leading-snug mb-1"
          style={{ color: member.isDeceased ? 'rgba(245,230,200,0.4)' : '#F5E6C8' }}
        >
          {member.isDeceased ? 'Late ' : ''}{member.name}
        </p>
        {member.namePunjabi && (
          <p className="font-punjabi text-xs mb-1" style={{ color: 'rgba(201,168,76,0.5)' }}>
            {member.namePunjabi}
          </p>
        )}
        <p className="font-ui text-xs tracking-wide" style={{ color: 'rgba(201,168,76,0.6)' }}>
          {member.relation}
        </p>
      </GlassCard>
    </motion.div>
  );
}

function FamilySide({
  title,
  titlePunjabi,
  members,
  sideDir,
}: {
  title: string;
  titlePunjabi: string;
  members: FamilyMember[];
  sideDir: 'left' | 'right';
}) {
  return (
    <ScrollReveal direction={sideDir} delay={0.1}>
      <div>
        <div className="text-center mb-8">
          <h3
            className="font-display font-light text-gold-gradient"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}
          >
            {title}
          </h3>
          <p className="font-punjabi text-sm mt-1" style={{ color: 'rgba(201,168,76,0.5)' }}>
            {titlePunjabi}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {members.map((member, i) => (
            <MemberCard key={member.name} member={member} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function FamilySection() {
  return (
    <section id="family" className="relative section-padding overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(92,26,42,0.1) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader
          punjabi="ਸਾਡੇ ਪਰਿਵਾਰ"
          title="Our Families"
          subtitle="Two families, one heart — united by love and the grace of Waheguru."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          <FamilySide
            title={`${WEDDING.groom.firstName}'s Family`}
            titlePunjabi="ਲਾੜੇ ਵਾਲੇ"
            members={GROOM_FAMILY}
            sideDir="left"
          />

          <div className="hidden lg:flex justify-center">
            <div
              className="w-px self-stretch"
              style={{ background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.3), transparent)' }}
            />
          </div>

          <FamilySide
            title={`${WEDDING.bride.firstName}'s Family`}
            titlePunjabi="ਲਾੜੀ ਵਾਲੇ"
            members={BRIDE_FAMILY}
            sideDir="right"
          />
        </div>
      </div>
    </section>
  );
}
