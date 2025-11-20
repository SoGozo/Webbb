'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Vision from '@/components/Vision';
import ProblemDeck from '@/components/ProblemDeck';
import ProblemSolution from '@/components/ProblemSolution';
import Features from '@/components/Features';
import MarketOpportunity from '@/components/MarketOpportunity';
import AssetShowcase from '@/components/AssetShowcase';
import DesignSystem from '@/components/DesignSystem';
import MotionModes from '@/components/MotionModes';
import Cta from '@/components/Cta';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import MemoryWeb from '@/components/MemoryWeb';
import Pricing from '@/components/Pricing';

export default function Home() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleMotionToggle = () => {
    setReducedMotion((prev) => !prev);
  };

  return (
    <div className="min-h-screen">
      <ScrollProgress reducedMotion={reducedMotion} />
      <Navbar reducedMotion={reducedMotion} onToggleMotion={handleMotionToggle} />

      <main className="relative isolate overflow-hidden pt-16">
        <Hero reducedMotion={reducedMotion} />
        
        {/* Memory Web Section - Added after Hero */}
        <MemoryWeb reducedMotion={reducedMotion} />
        
        <Vision reducedMotion={reducedMotion} />
        <ProblemSolution reducedMotion={reducedMotion} />
        <Features reducedMotion={reducedMotion} />
        <MarketOpportunity reducedMotion={reducedMotion} />
        <Pricing reducedMotion={reducedMotion} />
        <Cta reducedMotion={reducedMotion} />
        <AssetShowcase reducedMotion={reducedMotion} />
        <DesignSystem reducedMotion={reducedMotion} />
        <MotionModes reducedMotion={reducedMotion} onToggleMotion={handleMotionToggle} />
      </main>

      <Footer />
    </div>
  );
}
