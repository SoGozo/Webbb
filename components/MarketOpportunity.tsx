import Reveal from './Reveal';
import CountUp from './CountUp';

type MarketProps = {
  reducedMotion: boolean;
};

const signals = [
  { label: 'Dev seats', value: 45, suffix: 'M+', prefix: '', detail: 'Global professional developers' },
  { label: 'Tool spend', value: 220, prefix: '$', suffix: 'B', detail: 'Annual dev productivity market' },
  { label: 'Time in browser', value: 6, suffix: 'h/day', prefix: '', detail: 'Average browser time' },
];

const comparison = [
  {
    label: 'Traditional browsers',
    items: ['General-purpose UI', 'Extension overload', 'Manual sharing', 'No context memory'],
  },
  {
    label: 'Probe platform',
    items: ['Dev-native UI', 'Built-in AI ops', 'One tap capsules', 'Persistent context'],
  },
];

export default function MarketOpportunity({ reducedMotion }: MarketProps) {
  return (
    <section id="market" className="section-padding">
      <Reveal reducedMotion={reducedMotion} className="text-center">
        <p className="text-xs uppercase tracking-[0.6em] text-slate-400">Market</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Probe meets developers where they already work.</h2>
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:grid-cols-3">
        {signals.map((signal, index) => (
          <Reveal reducedMotion={reducedMotion} key={signal.label} delay={index * 0.05}>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#080808] to-[#141414] p-5 text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">{signal.label}</p>
              <CountUp
                reducedMotion={reducedMotion}
                value={signal.value}
                prefix={signal.prefix}
                suffix={signal.suffix}
                className="mt-3 block text-3xl font-semibold text-white"
                duration={1100}
              />
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500">{signal.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal reducedMotion={reducedMotion} delay={0.2} className="mt-12 grid gap-6 md:grid-cols-2">
        {comparison.map((block) => (
          <article
            key={block.label}
            className={`rounded-[2rem] border bg-white/5 p-6 ${
              block.label === 'Probe platform' ? 'border-white/30' : 'border-white/15'
            }`}
          >
            <h3 className="text-sm uppercase tracking-[0.4em] text-slate-400">{block.label}</h3>
            <ul className="mt-4 space-y-3">
              {block.items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
