'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { SearchBar } from './MemoryWeb/SearchBar';
import { MemoryGraph } from './MemoryWeb/MemoryGraph';
import { ExplanatoryText } from './MemoryWeb/ExplanatoryText';
import { BenefitsList } from './MemoryWeb/BenefitsList';
import { CTAButton } from './MemoryWeb/CTAButton';
import Reveal from './Reveal';
import { TiltCard } from './TiltCard';

type MemoryWebProps = {
  reducedMotion: boolean;
};

const memoryStory = [
  {
    badge: 'Local Memory Engine',
    description: 'Storage stays on-device — Probe saves state, intent, and focus for every tab you touch.',
  },
  {
    badge: 'Context-Aware Assistance',
    description: '"You were testing this API endpoint yesterday." — Probe remembers and nudges you back in flow.',
  },
  {
    badge: 'Cross-Tab Intelligence',
    description: 'Link debugging, docs, notes, and issues so the right artifacts appear automatically.',
  },
  {
    badge: 'Smart History & Recall',
    description: 'Forget raw URLs; reopen “moments” like “that backend load-test session”.',
  },
  {
    badge: 'Smart Collections',
    description: 'Auto-group tabs into AI-generated stacks: React Sprint, Portfolio Research, ML Debugging.',
  },
  {
    badge: 'Ask Probe (AI Search)',
    description: '“Show me the last 5 things I researched about TypeScript.” Probe parses memory instantly.',
  },
];

const spacesPanels = [
  {
    title: 'Probe Spaces · Shared Browsers',
    bullets: ['Multiplayer scrolling + highlighting', 'Perfect for remote devs, demos, or students', 'Share a session instantly'],
  },
  {
    title: 'Contextual AI Everywhere',
    bullets: ['Highlight code → Explain or refactor', 'Highlight text → Summarize context', 'Images → Find similar assets'],
  },
  {
    title: 'Instant Workspace Mode',
    bullets: ['Type /workspace project-x', 'Tabs + notes + todos reopen together', 'Profiles that are smart and reusable'],
  },
  {
    title: 'Universal Command Bar (⌘K)',
    bullets: ['Search tabs, run shortcuts, trigger extensions', 'Learns your habits + suggests next actions', 'Controls your browser like a pro'],
  },
];

const privacyHighlights = [
  {
    title: 'Privacy-first memory',
    detail: 'All timelines, embeddings, and notes are encrypted and stored locally. Nothing leaves your device unless you say so.',
  },
  {
    title: 'Ask Probe anything',
    detail: '“Find that article about WebAssembly performance.” “Where did I compare AI browsers last week?”',
  },
];

export default function MemoryWeb({ reducedMotion }: MemoryWebProps) {
  const [searchActive, setSearchActive] = useState(false);
  const [graphVisible, setGraphVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [benefitsVisible, setBenefitsVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const graphScrollRef = useRef<HTMLDivElement>(null);
  const benefitsScrollRef = useRef<HTMLDivElement>(null);
  const ctaScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    if (sectionRef.current) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
              setSearchActive(true);
            }
          });
        },
        { threshold: 0.2 }
      );
      sectionObserver.observe(sectionRef.current);
      observers.push(sectionObserver);
    }

    if (graphScrollRef.current) {
      const graphObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && graphVisible) {
              setTextVisible(true);
            }
          });
        },
        { threshold: 0.3 }
      );
      graphObserver.observe(graphScrollRef.current);
      observers.push(graphObserver);
    }

    if (benefitsScrollRef.current) {
      const benefitsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setBenefitsVisible(true);
            }
          });
        },
        { threshold: 0.2 }
      );
      benefitsObserver.observe(benefitsScrollRef.current);
      observers.push(benefitsObserver);
    }

    if (ctaScrollRef.current) {
      const ctaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setCtaVisible(true);
            }
          });
        },
        { threshold: 0.5 }
      );
      ctaObserver.observe(ctaScrollRef.current);
      observers.push(ctaObserver);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, [graphVisible]);

  const handleSearch = useCallback(() => {
    setGraphVisible(true);
  }, []);

  return (
    <section
      id="memoryWeb"
      ref={sectionRef}
      className="memory-web relative min-h-screen overflow-hidden py-24"
    >
      {!reducedMotion && ctaVisible && (
        <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
          <div className="memory-web__grid" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 flex justify-center">
          <SearchBar active={searchActive} onSearch={handleSearch} reducedMotion={reducedMotion} />
        </div>

        {graphVisible && (
          <div ref={graphScrollRef} className="mb-24">
            <MemoryGraph
              visible={graphVisible}
              reducedMotion={reducedMotion}
              scale={benefitsVisible ? 0.9 : 1}
              opacity={benefitsVisible ? 0.8 : 1}
              translateX={benefitsVisible ? -40 : 0}
            />
          </div>
        )}

        {textVisible && <ExplanatoryText visible={textVisible} reducedMotion={reducedMotion} />}

        <div ref={benefitsScrollRef} className="mt-24">
          <BenefitsList visible={benefitsVisible} reducedMotion={reducedMotion} />
        </div>

        <div ref={ctaScrollRef} className="mt-32 flex justify-center">
          <CTAButton visible={ctaVisible} reducedMotion={reducedMotion} />
        </div>

        <div className="mt-32 space-y-16">
          <Reveal reducedMotion={reducedMotion} className="text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Deep dive</p>
            <h3 className="text-4xl font-semibold text-white">Memory Web — explained.</h3>
            <p className="text-lg text-slate-300">
              The ambient brain stays — and now it narrates every capability so teams understand exactly how Probe follows
              their flow.
            </p>
          </Reveal>

          <Reveal reducedMotion={reducedMotion} delay={0.08}>
            <TiltCard
              reducedMotion={reducedMotion}
              intensity={6}
              className="interactive-card memory-panel rounded-[36px] border border-white/10 bg-white/5 p-10 text-left shadow-[0_30px_90px_rgba(5,5,5,0.6)]"
            >
              <div className="grid gap-6 md:grid-cols-2">
                {memoryStory.map((item) => (
                  <div key={item.badge} className="memory-timeline__item border-white/10">
                    <div className="memory-timeline__badge">{item.badge}</div>
                    <p className="text-sm text-slate-300">{item.description}</p>
                  </div>
                ))}
              </div>
            </TiltCard>
          </Reveal>

          <Reveal reducedMotion={reducedMotion}>
            <div className="grid gap-6 md:grid-cols-2">
              {spacesPanels.map((panel) => (
                <TiltCard
                  key={panel.title}
                  reducedMotion={reducedMotion}
                  intensity={6}
                  className="interactive-card memory-card rounded-3xl border border-white/10 bg-white/5 p-6 text-left"
                >
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{panel.title}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {panel.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/40" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              ))}
            </div>
          </Reveal>

          <Reveal reducedMotion={reducedMotion}>
            <div className="grid gap-6 md:grid-cols-2">
              {privacyHighlights.map((card) => (
                <TiltCard
                  key={card.title}
                  reducedMotion={reducedMotion}
                  intensity={5}
                  className="interactive-card memory-cta border border-white/10 bg-gradient-to-br from-[#181818] via-[#0d0d0d] to-black p-8 text-left"
                >
                  <p className="text-sm uppercase tracking-[0.4em] text-slate-400">{card.title}</p>
                  <p className="mt-3 text-lg text-white">{card.detail}</p>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
