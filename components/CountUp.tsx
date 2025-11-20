'use client';

import { useEffect, useRef, useState } from 'react';

type CountUpProps = {
  value: number;
  reducedMotion: boolean;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
};

export default function CountUp({ value, reducedMotion, prefix = '', suffix = '', className, duration = 1100 }: CountUpProps) {
  const [displayValue, setDisplayValue] = useState(reducedMotion ? value : 0);
  const frame = useRef<number>();
  const startTime = useRef<number | null>(null);
  const hasAnimated = useRef(false);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    const element = elementRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          startTime.current = null;
          const animate = (timestamp: number) => {
            if (!startTime.current) startTime.current = timestamp;
            const progress = Math.min((timestamp - startTime.current) / duration, 1);
            const eased = progress;
            setDisplayValue(Math.floor(eased * value));
            if (progress < 1) {
              frame.current = requestAnimationFrame(animate);
            } else {
              setDisplayValue(value);
            }
          };
          frame.current = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      if (frame.current) {
        cancelAnimationFrame(frame.current);
      }
      observer.disconnect();
    };
  }, [reducedMotion, value, duration]);

  return (
    <span ref={elementRef} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
