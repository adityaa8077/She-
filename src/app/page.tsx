'use client';

import { useEffect, useState } from 'react';
import NetflixNavbar from '@/components/NetflixNavbar';
import HeroSection from '@/components/HeroSection';
import TheGirlWhoDared from '@/components/TheGirlWhoDared';
import SayingYes from '@/components/SayingYes';
import MomentsNobodySaw from '@/components/MomentsNobodySaw';
import GraceUnderPressure from '@/components/GraceUnderPressure';
import BuildingPlatform from '@/components/BuildingPlatform';
import Milestones from '@/components/Milestones';
import TheIIMMoment from '@/components/TheIIMMoment';
import BlogSection from '@/components/BlogSection';
import FinalSection from '@/components/FinalSection';
import LoadingScreen from '@/components/LoadingScreen';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for dramatic effect
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen loading={loading} />
      <NetflixNavbar />
      <main className="relative min-h-screen">
        <ParticleBackground />
        <HeroSection />
        <TheGirlWhoDared />
        <SayingYes />
        <MomentsNobodySaw />
        <GraceUnderPressure />
        <BuildingPlatform />
        <Milestones />
        <TheIIMMoment />
        <BlogSection />
        <FinalSection />
      </main>
    </>
  );
}
