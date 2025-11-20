import Reveal from './Reveal';

type WhatSectionProps = {
  reducedMotion: boolean;
};

const pillars = [
  {
    title: 'Signal Icons',
    description: 'Simple line symbols communicate state without a single word.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-12 w-12 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="24" cy="24" r="12" />
        <path d="M8 24h4M36 24h4M24 8v4M24 36v4" />
        <circle cx="24" cy="24" r="4" />
      </svg>
    ),
  },
  {
    title: 'Immersive Layers',
    description: 'Depth cues hint at where the probe travels (space, ocean, micro).',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-12 w-12 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 18 24 12l12 6-12 6z" />
        <path d="M12 24 24 18l12 6-12 6z" />
        <path d="M12 30 24 24l12 6-12 6z" />
      </svg>
    ),
  },
  {
    title: 'Universal Controls',
    description: 'Buttons and sliders rely on shape, color, and rhythm instead of paragraphs.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-12 w-12 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="10" y="12" width="28" height="6" rx="3" />
        <rect x="10" y="22" width="28" height="6" rx="3" />
        <rect x="10" y="32" width="28" height="6" rx="3" />
        <circle cx="24" cy="25" r="3" />
      </svg>
    ),
  },
];

export default function Vision({ reducedMotion }: WhatSectionProps) {
  return (
    <section
      id="about"
      className="section-padding relative z-10 mx-auto max-w-6xl rounded-[3rem] border border-white/10 bg-gradient-to-br from-[#050505] via-[#0b0b0b] to-[#121212] px-6 sm:px-10 lg:px-16"
    >
      <Reveal reducedMotion={reducedMotion} className="text-center">
        <p className="text-xs uppercase tracking-[0.6em] text-slate-400">What is Probe?</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Developer-first browser with exploration DNA.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {pillars.map((pillar, index) => (
          <Reveal reducedMotion={reducedMotion} key={pillar.title} delay={index * 0.1}>
            <article className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/40 hover:bg-white/[0.08]">
              <div className="flex items-center justify-between">
                {pillar.icon}
                <span className="text-xs uppercase tracking-[0.4em] text-slate-500">0{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm text-slate-300">{pillar.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
