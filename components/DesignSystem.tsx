import Reveal from './Reveal';

type DesignSystemProps = {
  reducedMotion: boolean;
};

const palette = [
  { name: 'Midnight', value: '#050505' },
  { name: 'Graphite', value: '#101010' },
  { name: 'Slate', value: '#1b1b1b' },
  { name: 'Steel', value: '#2a2a2a' },
  { name: 'Mist', value: '#3a3a3a' },
];

const icons = ['Orbit', 'Beacon', 'Sonar', 'Capsule'];
const spacing = ['8px micro', '24px rhythm', '64px section', '120px hero'];

const animationGuidelines = [
  'Duration: 0.6s ease-out for reveals.',
  'Delay: 0.05s stagger between cards.',
  'Hover: 0.2s color/scale micro-interaction.',
  'Reduced motion: static state + fades only.',
];

export default function DesignSystem({ reducedMotion }: DesignSystemProps) {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl">
        <Reveal reducedMotion={reducedMotion} className="text-center">
          <p className="text-xs uppercase tracking-[0.6em] text-slate-400">Design system</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Rules that keep Probe consistent.</h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2">
        <Reveal reducedMotion={reducedMotion} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Palette</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {palette.map((color) => (
              <div key={color.name} className="flex items-center gap-4 rounded-2xl border border-white/10 p-3">
                <span className="h-12 w-12 rounded-xl" style={{ backgroundColor: color.value }} />
                <div>
                  <p className="text-sm font-semibold text-white">{color.name}</p>
                  <p className="text-xs text-slate-400">{color.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal reducedMotion={reducedMotion} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Typography & Grid</h3>
          <p className="mt-3 text-sm text-slate-300">
            Display: Space Grotesk (tracking tight). Body: Inter. Grid: 12-column, 120px margins at desktop, 20px on mobile.
          </p>
          <div className="mt-6 grid gap-3">
            {spacing.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal reducedMotion={reducedMotion} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Icon language</h3>
          <p className="mb-4 text-sm text-slate-300">1.5px stroke, rounded caps, geometric primitives.</p>
          <div className="flex flex-wrap gap-4">
            {icons.map((icon) => (
              <div
                key={icon}
                className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-xs uppercase tracking-[0.2em] text-white"
              >
                <span className="text-[0.55rem]">{icon}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal reducedMotion={reducedMotion} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Animation system</h3>
          <ul className="mt-4 grid gap-3">
            {animationGuidelines.map((guideline) => (
              <li key={guideline} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-200">
                {guideline}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
