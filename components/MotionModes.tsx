import Reveal from './Reveal';

type MotionModesProps = {
  reducedMotion: boolean;
  onToggleMotion: () => void;
};

const modes = [
  {
    title: 'Full Motion',
    description: 'Depth parallax, layered glows, and staggered reveals guide the explorer.',
    bullets: ['Orbital gradients', 'Parallax cards', 'Animated graphs'],
  },
  {
    title: 'Reduced Motion',
    description: 'Subtle fades, static illustrations, and outline cues replace movement.',
    bullets: ['No parallax', 'Static data pillars', 'High-contrast focus states'],
  },
];

export default function MotionModes({ reducedMotion, onToggleMotion }: MotionModesProps) {
  return (
    <section className="section-padding">
      <Reveal reducedMotion={reducedMotion} className="text-center">
        <p className="text-xs uppercase tracking-[0.6em] text-slate-400">Motion versions</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Choose how the journey animates.</h2>
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2">
        {modes.map((mode, index) => (
          <Reveal reducedMotion={reducedMotion} key={mode.title} delay={index * 0.1}>
            <article
              className={`flex h-full flex-col gap-4 rounded-[2rem] border bg-white/5 p-6 ${
                mode.title === 'Full Motion'
                  ? 'border-white/30'
                  : 'border-white/15 ring-1 ring-white/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-white">{mode.title}</h3>
                <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {mode.title === 'Full Motion' ? 'Default' : 'Fallback'}
                </span>
              </div>
              <p className="text-sm text-slate-300">{mode.description}</p>
              <ul className="space-y-3">
                {mode.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-3 text-sm text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-white/30" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal reducedMotion={reducedMotion} className="mt-8 text-center">
        <button
          onClick={onToggleMotion}
          className="interactive-button rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white hover:border-white hover:text-white"
          aria-pressed={reducedMotion}
        >
          Toggle to {reducedMotion ? 'Full Motion' : 'Reduced Motion'}
        </button>
      </Reveal>
    </section>
  );
}
