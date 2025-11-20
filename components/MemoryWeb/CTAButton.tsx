'use client';

import { useState, useEffect } from 'react';

type CTAButtonProps = {
  visible: boolean;
  reducedMotion: boolean;
};

export function CTAButton({ visible, reducedMotion }: CTAButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (reducedMotion || !visible || isHovered) return;

    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 1800);
    }, 3600);

    return () => clearInterval(interval);
  }, [reducedMotion, visible, isHovered]);

  return (
    <button
      id="ctaButton"
      className="relative px-8 py-4 text-lg font-semibold rounded-full overflow-hidden group"
      style={{
        opacity: visible ? 1 : 0,
        transform: reducedMotion 
          ? (visible ? 'scale(1)' : 'scale(0.9)')
          : `scale(${visible ? (isHovered ? 1.03 : pulse ? 1.02 : 1) : 0.9})`,
        background: 'linear-gradient(135deg, #ffffff 0%, #d0d0d0 100%)',
        color: '#000000',
        boxShadow: isHovered 
          ? '0 8px 24px rgba(255, 255, 255, 0.3), 0 0 0 3px rgba(255, 255, 255, 0.15)' 
          : '0 4px 16px rgba(255, 255, 255, 0.2)',
        transition: reducedMotion 
          ? 'opacity 0.7s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.7s ease'
          : pulse 
            ? 'all 0.9s ease-in-out' 
            : 'all 0.2s ease-in-out, opacity 0.7s cubic-bezier(0.25, 0.8, 0.25, 1)',
        willChange: visible ? 'transform, opacity' : 'auto',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <span className="relative z-10">Explore Memory Web</span>
      <div
        className="absolute inset-0 bg-[#ffffff] opacity-0 group-hover:opacity-30 transition-opacity duration-200"
      />
    </button>
  );
}