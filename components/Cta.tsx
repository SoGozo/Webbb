import Reveal from './Reveal';

type CtaProps = {
  reducedMotion: boolean;
};

export default function Cta({ reducedMotion }: CtaProps) {
  return (
    <section id="cta" className="cta-banner relative isolate overflow-hidden px-6 py-24 text-white">
      <div className="absolute inset-0 opacity-30">
        <div className="cta-particles" aria-hidden="true" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
        <Reveal reducedMotion={reducedMotion} className="space-y-4">
          <h2 className="text-4xl font-semibold tracking-tight text-white">Ready to build the future with Probe?</h2>
          <p className="text-base text-slate-300">Start your journey →</p>
        </Reveal>

        <Reveal reducedMotion={reducedMotion} delay={0.1}>
          <a
            href="#hero"
            className={`cta-banner__button inline-flex items-center justify-center rounded-full px-10 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white ${
              reducedMotion ? '' : 'cta-button--pulse'
            }`}
          >
            Launch Probe
          </a>
        </Reveal>
      </div>
    </section>
  );
}
