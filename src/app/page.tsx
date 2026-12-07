'use client';
import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import dynamic from 'next/dynamic';

import Loader      from '@/components/sections/Loader';
import Navigation  from '@/components/sections/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import ParticleField  from '@/components/effects/ParticleField';
import FloatingPetals from '@/components/effects/FloatingPetals';
import CursorGlow     from '@/components/effects/CursorGlow';

const StorySection      = dynamic(() => import('@/components/sections/StorySection'));
const CountdownSection  = dynamic(() => import('@/components/sections/CountdownSection'));
const EventsSection     = dynamic(() => import('@/components/sections/EventsSection'));
const InvitationSection = dynamic(() => import('@/components/sections/InvitationSection'));
const LocationSection   = dynamic(() => import('@/components/sections/LocationSection'));
const GallerySection    = dynamic(() => import('@/components/sections/GallerySection'));
const FamilySection     = dynamic(() => import('@/components/sections/FamilySection'));
const BlessingsSection  = dynamic(() => import('@/components/sections/BlessingsSection'));
const GuestbookSection  = dynamic(() => import('@/components/sections/GuestbookSection'));
const RSVPSection       = dynamic(() => import('@/components/sections/RSVPSection'));
const AudioPlayer       = dynamic(() => import('@/components/sections/AudioPlayer'));
const Footer            = dynamic(() => import('@/components/sections/Footer'));

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <CursorGlow />
      <ParticleField opacity={0.4} />
      <FloatingPetals />

      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Navigation />
          <AudioPlayer />

          <main>
            <HeroSection />

            <StorySection />
            <CountdownSection />
            <EventsSection />
            <InvitationSection />
            <LocationSection />
            <GallerySection />
            <FamilySection />
            <BlessingsSection />
            <GuestbookSection />
            <RSVPSection />
          </main>

          <Footer />
        </>
      )}

      <Toaster position="bottom-center" />
    </>
  );
}
