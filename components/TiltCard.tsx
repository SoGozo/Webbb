'use client';

import { CSSProperties, ReactNode, useMemo, useState } from 'react';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
  reducedMotion: boolean;
};

export function TiltCard({ children, className = '', intensity = 12, reducedMotion }: TiltCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, glow: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left;
    const offsetY = event.clientY - bounds.top;
    const normalizedX = offsetX / bounds.width - 0.5;
    const normalizedY = offsetY / bounds.height - 0.5;

    const rotateY = normalizedX * intensity;
    const rotateX = normalizedY * -intensity;
    const glow = Math.min(0.45, (Math.abs(rotateX) + Math.abs(rotateY)) / intensity);

    setTilt({ x: rotateX, y: rotateY, glow });
  };

  const handlePointerLeave = () => {
    if (reducedMotion) return;
    setTilt({ x: 0, y: 0, glow: 0 });
  };

  const inlineStyle: CSSProperties | undefined = useMemo(() => {
    if (reducedMotion) return undefined;
    return {
      '--tilt-x': `${tilt.x}deg`,
      '--tilt-y': `${tilt.y}deg`,
      '--tilt-glow-opacity': tilt.glow.toString(),
    } as CSSProperties;
  }, [tilt, reducedMotion]);

  const combinedClassName = ['tilt-card', className].filter(Boolean).join(' ');

  return (
    <div
      className={combinedClassName}
      style={inlineStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  );
}
