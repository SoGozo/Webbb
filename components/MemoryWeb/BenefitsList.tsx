'use client';

import { useState } from 'react';

type BenefitsListProps = {
  visible: boolean;
  reducedMotion: boolean;
};

const benefits = [
  { id: 'benefit1', icon: '🧠', text: 'Local memory engine encrypts everything on-device.' },
  { id: 'benefit2', icon: '🪄', text: 'Context-aware assistance reminds you what you were doing.' },
  { id: 'benefit3', icon: '🌐', text: 'Cross-tab intelligence links docs, Stack Overflow, and your own notes.' },
  { id: 'benefit4', icon: '🗂️', text: 'Smart collections auto-group research into living timelines.' },
  { id: 'benefit5', icon: '🔍', text: 'Ask Probe to reopen sessions or surface the last five TypeScript searches.' },
];

export function BenefitsList({ visible, reducedMotion }: BenefitsListProps) {
  const [hoveredBenefit, setHoveredBenefit] = useState<string | null>(null);

  return (
    <div id="benefitListContainer" className="max-w-2xl mx-auto">
      <h3 className="text-2xl font-semibold text-white mb-8 text-center">
        Why Memory Web?
      </h3>
      <ul className="space-y-4">
        {benefits.map((benefit, index) => (
          <li
            key={benefit.id}
            className="flex items-start space-x-4 p-4 rounded-lg transition-all duration-230 cursor-pointer"
            style={{
              opacity: visible ? 1 : 0,
              transform: reducedMotion ? 'none' : `translateY(${visible ? 0 : 40}px)`,
              transition: 'all 0.55s cubic-bezier(0.25, 0.8, 0.25, 1)',
              transitionDelay: `${index * 120}ms`,
              backgroundColor: hoveredBenefit === benefit.id ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
              border: hoveredBenefit === benefit.id ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid transparent',
              willChange: visible ? 'transform, opacity' : 'auto',
            }}
            onMouseEnter={() => setHoveredBenefit(benefit.id)}
            onMouseLeave={() => setHoveredBenefit(null)}
          >
            <span
              className="text-3xl transition-transform duration-230"
              style={{
                transform: hoveredBenefit === benefit.id ? 'scale(1.1)' : 'scale(1)',
                filter: hoveredBenefit === benefit.id ? 'brightness(1.3)' : 'brightness(1)',
              }}
            >
              {benefit.icon}
            </span>
            <div className="flex-1">
              <p
                className="text-lg text-white relative"
                style={{
                  textDecoration: hoveredBenefit === benefit.id ? 'underline' : 'none',
                  textDecorationColor: '#ffffff',
                  textUnderlineOffset: '4px',
                }}
              >
                {benefit.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
