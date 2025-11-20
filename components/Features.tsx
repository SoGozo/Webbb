import Reveal from './Reveal';

type FeaturesProps = {
  reducedMotion: boolean;
};

const highlightCards = [
  {
    title: 'Tab Split View',
    description: 'Work side-by-side with UI and docs.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="8" y="12" width="32" height="24" rx="3" />
        <path d="M24 12v24" />
      </svg>
    ),
  },
  {
    title: 'Responsive Extensions',
    description: 'Run favorite tooling natively.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="10" y="10" width="28" height="28" rx="4" />
        <path d="M16 16h16v8H16zM16 28h8" />
      </svg>
    ),
  },
  {
    title: 'Smart Memory Web',
    description: 'Browser remembers builds.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="24" cy="24" r="12" />
        <path d="M24 12v6M24 30v6M12 24h6M30 24h6M17 17l4 4M27 27l4 4M27 17l4 4M17 27l4 4" />
      </svg>
    ),
  },
  {
    title: 'Cloud Sync',
    description: 'Shared sessions & realtime debug.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M16 28a8 8 0 1 1 8-8h8a6 6 0 1 1 2 11.7" />
        <path d="M12 32h20M20 36h16" />
      </svg>
    ),
  },
  {
    title: 'Tab Memory Monitor',
    description: 'See memory per tab.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="10" y="8" width="28" height="32" rx="4" />
        <path d="M18 16h12M18 22h12M18 28h12M24 34v6" />
      </svg>
    ),
  },
  {
    title: 'Command Palette ⌘K',
    description: 'Control browser like a pro.',
    icon: (
      <svg viewBox="0 0 48 48" className="icon-animated h-10 w-10 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="10" y="14" width="28" height="20" rx="5" />
        <path d="M18 22h12" />
      </svg>
    ),
  },
];

export default function Features({ reducedMotion }: FeaturesProps) {
  return (
    <section id="features" className="section-padding">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-white/10 bg-[#1E1E24] px-6 py-12 sm:px-10">
        <Reveal reducedMotion={reducedMotion} className="text-center">
          <p className="text-xs uppercase tracking-[0.6em] text-slate-400">Feature Highlights</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">A quick snapshot of what Probe can do.</h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlightCards.map((card, index) => (
            <Reveal key={card.title} reducedMotion={reducedMotion} delay={index * 0.1}>
              <article className="interactive-card group rounded-2xl border border-white/10 bg-[#16161b] p-6 hover:border-white/40 hover:shadow-xl hover:shadow-black/50">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
