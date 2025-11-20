'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type ScrollProgressProps = {
  reducedMotion: boolean;
};

export default function ScrollProgress({ reducedMotion }: ScrollProgressProps) {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number>();

  const animateProgress = useCallback(() => {
    const diff = targetRef.current - progressRef.current;
    if (Math.abs(diff) < 0.1) {
      progressRef.current = targetRef.current;
      setProgress(progressRef.current);
      rafRef.current = undefined;
      return;
    }
    progressRef.current += diff * 0.12;
    setProgress(progressRef.current);
    rafRef.current = requestAnimationFrame(animateProgress);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const newProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      targetRef.current = newProgress;
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(animateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress);
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [animateProgress]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-transparent pointer-events-none">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#ffffff] via-[#d0d0d0] to-[#a0a0a0]"
        style={{
          width: `${progress}%`,
          transition: reducedMotion ? 'width 0.08s linear' : 'width 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)',
        }}
        aria-hidden="true"
      />
    </div>
  );
}
