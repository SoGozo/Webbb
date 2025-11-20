'use client';

import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  reducedMotion: boolean;
  direction?: 'up' | 'left' | 'right';
};

export default function Reveal({ children, className, delay = 0, reducedMotion, direction = 'up' }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const combinedClassName = [
    'reveal-origin',
    isVisible ? 'reveal-visible' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
    .trim();

  let initialTransform = 'translate3d(0, 40px, 0)';
  if (direction === 'left') {
    initialTransform = 'translate3d(-50px, 0, 0)';
  } else if (direction === 'right') {
    initialTransform = 'translate3d(50px, 0, 0)';
  }

  const style: CSSProperties | undefined = reducedMotion
    ? { opacity: 1, transform: 'translate3d(0,0,0)', transition: 'opacity 0.08s linear, transform 0.08s linear' }
    : {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : initialTransform,
        transition: `opacity var(--duration-reveal) var(--ease-friendly), transform var(--duration-reveal) var(--ease-friendly)`,
        transitionDelay: `${delay}s`,
      };

  return (
    <div
      ref={ref}
      className={combinedClassName}
      style={style}
    >
      {children}
    </div>
  );
}
