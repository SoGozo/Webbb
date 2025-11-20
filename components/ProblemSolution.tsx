'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import Reveal from './Reveal';

type SolutionProps = {
  reducedMotion: boolean;
};

type FeatureStory = {
  title: string;
  description: string;
  tags: string[];
  icon: () => JSX.Element;
  summary: string;
  demo: string;
};

const featureStories: FeatureStory[] = [
  {
    title: 'AI Debugging & Console',
    description: 'Probe watches every stack trace and suggests fixes inline with the console.',
    tags: ['AI coach', 'Autofix diff', 'Context aware'],
    summary: 'AI sits inside the console to explain and repair errors instantly.',
    demo: 'Console pulses as AI suggests a fix for a failing network call.',
    icon: () => (
      <svg viewBox="0 0 52 52" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="6" y="10" width="40" height="28" rx="4" />
        <path d="M12 18h28M20 26l4 4-4 4M28 26h10" />
        <circle cx="38" cy="34" r="4" />
      </svg>
    ),
  },
  {
    title: 'API Client & Network Inspector',
    description: 'Send, replay, and diff requests without leaving the tab.',
    tags: ['Schema aware', 'Realtime diff', 'Replay'],
    summary: 'Native API panes replace external clients and keep history attached to the tab.',
    demo: 'API response diff animates, highlighting changed fields and latency improvements.',
    icon: () => (
      <svg viewBox="0 0 52 52" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="8" y="12" width="36" height="28" rx="3" />
        <path d="M12 20h8l4 4h8l4-4h8" />
        <path d="M16 30h8M28 30h12" />
      </svg>
    ),
  },
  {
    title: 'Terminal & Workspace Mode',
    description: 'Built-in terminal plus project-aware layouts for side-by-side work.',
    tags: ['Split view', 'Command sharing', 'Workspace pins'],
    summary: 'Terminal, logs, and browser tabs live in one mode synced per project.',
    demo: 'Terminal panel slides in, sharing focus with the inspected page.',
    icon: () => (
      <svg viewBox="0 0 52 52" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="6" y="12" width="40" height="28" rx="4" />
        <path d="M12 20l6 6-6 6M26 32h12" />
        <path d="M6 20h40" />
      </svg>
    ),
  },
  {
    title: 'Command Palette & Memory Web',
    description: '⌘K opens a global search, and Memory Web links every action.',
    tags: ['⌘K everywhere', 'Memory graph', 'Cross-app'],
    summary: 'Universal command bar jumps between tabs, docs, and previously captured states.',
    demo: 'Command bar glows while Memory Web nodes connect to relevant sessions.',
    icon: () => (
      <svg viewBox="0 0 52 52" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="10" y="16" width="32" height="20" rx="4" />
        <path d="M18 26h16" />
        <circle cx="16" cy="36" r="4" />
        <circle cx="36" cy="36" r="4" />
        <path d="M20 34l12-10" />
      </svg>
    ),
  },
];

export default function ProblemSolution({ reducedMotion }: SolutionProps) {
  const [activeFeature, setActiveFeature] = useState<FeatureStory | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      setParallaxOffset(rect.top * 0.5);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reducedMotion]);

  return (
    <section id="solution" ref={sectionRef} className="section-padding relative isolate overflow-hidden bg-[#0D0D10]">
      <div
        className="solution-parallax"
        aria-hidden="true"
        style={!reducedMotion ? { transform: `translateY(${parallaxOffset * -0.2}px)` } : undefined}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal reducedMotion={reducedMotion} className="text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.6em] text-slate-400">Our solution</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Probe integrates every dev tool into one seamless environment.
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            No more context switching — AI, API clients, terminal, and command palette live alongside the page.
          </p>
        </Reveal>

        <div className="mt-10 overflow-x-auto no-scrollbar">
          <div className="flex gap-6 pr-6 snap-x snap-mandatory">
            {featureStories.map((feature, index) => (
              <Reveal
                key={feature.title}
                reducedMotion={reducedMotion}
                delay={index * 0.08}
                direction="right"
                className="snap-center"
              >
                <FeaturePanel
                  feature={feature}
                  reducedMotion={reducedMotion}
                  onOpen={() => setActiveFeature(feature)}
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-slate-400">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">In plain words</p>
          <ul className="mt-4 space-y-3">
            {featureStories.map((feature) => (
              <li key={feature.title} className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/40" />
                <span>{feature.summary}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {activeFeature && (
        <FeatureModal
          feature={activeFeature}
          reducedMotion={reducedMotion}
          onClose={() => setActiveFeature(null)}
        />
      )}
    </section>
  );
}

type FeaturePanelProps = {
  feature: FeatureStory;
  reducedMotion: boolean;
  onOpen: () => void;
};

function FeaturePanel({ feature, reducedMotion, onOpen }: FeaturePanelProps) {
  const [tiltStyle, setTiltStyle] = useState<CSSProperties | undefined>(undefined);
  const Icon = feature.icon;

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    const rotateX = (-y * 6).toFixed(2);
    const rotateY = (x * 6).toFixed(2);
    setTiltStyle({
      transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
    });
  };

  const resetTilt = () => setTiltStyle(undefined);

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="interactive-card group relative flex w-80 flex-shrink-0 flex-col gap-4 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#11111c] to-[#1b1b26] p-6 text-left text-white hover:border-white/40 hover:shadow-2xl hover:shadow-black/50"
      style={tiltStyle}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl">
          <Icon />
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xs uppercase tracking-[0.2em] text-slate-400 opacity-0 transition duration-200 group-hover:opacity-100">
          ▶
        </span>
      </div>
      <div>
        <h3 className="text-2xl font-semibold">{feature.title}</h3>
        <p className={`mt-3 text-sm text-slate-300 ${reducedMotion ? '' : 'typewriter'}`}>{feature.description}</p>
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        {feature.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}

type FeatureModalProps = {
  feature: FeatureStory;
  reducedMotion: boolean;
  onClose: () => void;
};

function FeatureModal({ feature, reducedMotion, onClose }: FeatureModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 py-10 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feature-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-[2rem] border border-white/10 bg-[#0b0b15] p-8 text-white"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400 transition hover:border-white hover:text-white"
        >
          Close
        </button>
        <h3 id="feature-modal-title" className="text-2xl font-semibold">
          {feature.title}
        </h3>
        <p className="mt-2 text-sm text-slate-300">{feature.demo}</p>
        <div className="mt-6 h-48 rounded-2xl border border-white/10 bg-gradient-to-br from-[#050910] to-[#141b2a] p-4">
          <div className={`feature-demo ${reducedMotion ? '' : 'feature-demo--active'}`} />
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-slate-500">
          Tap anywhere outside the card or press close to exit.
        </p>
      </div>
    </div>
  );
}
