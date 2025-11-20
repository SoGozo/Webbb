import Reveal from './Reveal';

type ProblemDeckProps = {
  reducedMotion: boolean;
};

const painCards = [
  {
    title: 'Too many contexts',
    detail: 'Windows everywhere — tabs, IDE, terminals, API clients.',
    icon: (
      <svg viewBox="0 0 56 56" className="icon-animated h-12 w-12 text-slate-400 group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="6" y="10" width="24" height="16" rx="2" />
        <rect x="26" y="20" width="24" height="16" rx="2" />
        <rect x="10" y="32" width="20" height="14" rx="2" />
      </svg>
    ),
  },
  {
    title: 'Consumer browsers',
    detail: 'No built-in dev tools tuned for creation.',
    icon: (
      <svg viewBox="0 0 56 56" className="icon-animated h-12 w-12 text-slate-400 group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="8" y="10" width="40" height="28" rx="3" />
        <path d="M12 18h32M20 26h10" />
        <path d="M32 36l6 8" />
        <path d="M38 36l-6 8" />
      </svg>
    ),
  },
  {
    title: 'Disconnected workflow',
    detail: 'No continuity between browsing, coding, shipping.',
    icon: (
      <svg viewBox="0 0 56 56" className="icon-animated h-12 w-12 text-slate-400 group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 24 24 12" />
        <path d="m32 32 12 12" />
        <path d="M20 36a8 8 0 1 1 11.3-11.3" />
      </svg>
    ),
  },
];

function FragmentedIllustration() {
  return (
    <div
      className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#13131a] to-[#0d0d12] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
      role="img"
      aria-label="Illustration showing fragmented tabs, windows, and terminals"
    >
      <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
        <div className="h-4 w-16 rounded-full bg-white/10" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#181820] p-3">
            <div className="h-2 w-20 rounded bg-white/15" />
            <div className="mt-2 h-2 w-24 rounded bg-white/10" />
            <div className="mt-4 h-16 rounded-lg border border-white/10 bg-black/30" />
          </div>
          <div className="rounded-xl border border-white/10 bg-[#181820] p-3">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-white/10" />
              <div className="h-3 w-3 rounded-full bg-white/15" />
              <div className="h-3 w-3 rounded-full bg-white/20" />
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-2 w-full rounded bg-white/5" />
              <div className="h-2 w-3/4 rounded bg-white/5" />
              <div className="h-2 w-2/3 rounded bg-white/5" />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#181820] p-3 sm:col-span-2">
            <div className="h-2 w-16 rounded bg-white/20" />
            <div className="mt-3 flex gap-2">
              <div className="h-10 flex-1 rounded bg-[#101018]" />
              <div className="h-10 flex-1 rounded bg-[#101018]" />
              <div className="h-10 flex-1 rounded bg-[#101018]" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -right-6 top-4 hidden rounded-2xl border border-white/20 bg-[#06060d] p-4 shadow-lg shadow-black/40 sm:block">
        <div className="h-2 w-12 rounded-full bg-white/30" />
        <div className="mt-2 h-12 w-24 rounded-xl border border-white/10 bg-black/30" />
      </div>
    </div>
  );
}

export default function ProblemDeck({ reducedMotion }: ProblemDeckProps) {
  return (
    <section id="problem" className="section-padding">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-white/10 bg-[#1A1A20] px-6 py-12 sm:px-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <Reveal reducedMotion={reducedMotion} direction="left">
            <div>
              <p className="text-xs uppercase tracking-[0.5em] text-slate-400">The problem</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Developers juggle endless tools.</h2>
              <p className="mt-3 text-sm text-slate-300">
                Browser, IDE, terminal, API clients — context switching eats hours, and nothing feels built for creation.
              </p>
              <div className="mt-8">
                <FragmentedIllustration />
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {painCards.map((card, index) => (
              <Reveal key={card.title} reducedMotion={reducedMotion} delay={index * 0.15}>
                <article className="interactive-card group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#121217] p-5 text-left hover:border-white/40 hover:shadow-lg hover:shadow-black/50">
                  {card.icon}
                  <div>
                    <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                    <p className="text-sm text-slate-400">{card.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
