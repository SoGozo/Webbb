import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { TiltCard } from './TiltCard';

type HeroProps = {
  reducedMotion: boolean;
};

const workflowSteps = [
  {
    id: '1',
    title: 'Ticket',
    description: 'Integrate Slack, Linear, and Jira',
    panel: {
      badge: 'Research',
      heading: 'Devin is scanning the codebase',
      body: 'Mapping dependencies and pending migrations before touching the ticket.',
      entries: [
        { text: 'HeaderWithMobileSidebar.tsx:497-500', subtext: 'web/src' },
        { text: 'api.py:519-554', subtext: 'webservers/webhooks' },
        { text: 'collect_data.py:1-80', subtext: 'ada' },
        { text: 'HeaderWithMobileSidebar.tsx:517-520', subtext: 'web/src' },
      ],
      footer: 'Findings sync back to your workspace automatically.',
    },
  },
  {
    id: '2',
    title: 'Plan',
    description: "Quickly review Devin's proposal",
    panel: {
      badge: 'Plan overview',
      heading: 'Proposed implementation outline',
      statusTag: 'Confidence: Medium',
      body: 'You stay in the loop before any change lands.',
      entries: [
        { text: 'Implement Redis pubsub in communicator.py' },
        { text: 'Add a new sessions.py cancellation endpoint' },
        { text: 'Run lint, tests, and open a PR' },
      ],
    },
  },
  {
    id: '3',
    title: 'Test',
    description: 'Devin tests changes by itself',
    panel: {
      badge: 'Automated tests',
      heading: 'Validating environments',
      body: 'Replay suites across browsers and services while capturing context.',
      entries: [
        { text: 'Replay integration suite on Chrome and Firefox' },
        { text: 'Capture flaky traces + attach to Linear ticket' },
        { text: 'Run load test for Slack + Jira bridges' },
      ],
      footer: 'Streaming logs available right inside the Probe hero.',
    },
  },
  {
    id: '4',
    title: 'PR',
    description: 'Review changes natively',
    panel: {
      badge: 'Review',
      heading: 'PR ready for handoff',
      body: 'Devin assembles context, impact, and follow-ups before you merge.',
      entries: [
        { text: 'Summaries + linked diffs for reviewers' },
        { text: 'Risk callouts plus mitigation notes' },
        { text: 'Preview links and dashboards embedded' },
      ],
      footer: 'Approve or request changes without context switching.',
    },
  },
];

const heroLayers = [
  { id: 'layer-1', depth: 0.15, className: 'hero-layer hero-layer--teal' },
  { id: 'layer-2', depth: 0.08, className: 'hero-layer hero-layer--violet' },
  { id: 'layer-3', depth: 0.22, className: 'hero-layer hero-layer--azure' },
];

export default function Hero({ reducedMotion }: HeroProps) {
  const motionActive = !reducedMotion;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [activeStep, setActiveStep] = useState(workflowSteps[1]?.id ?? workflowSteps[0].id);

  const activePanel = workflowSteps.find((step) => step.id === activeStep) ?? workflowSteps[0];

  useEffect(() => {
    if (!motionActive) return undefined;
    const handlePointer = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 18;
      setParallax({ x, y });
    };

    window.addEventListener('pointermove', handlePointer);
    return () => window.removeEventListener('pointermove', handlePointer);
  }, [motionActive]);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#020202] px-6 pb-20 pt-28 text-white sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(255,255,255,0.05),_transparent_60%)]" />
      {heroLayers.map((layer) => (
        <div
          key={layer.id}
          className={layer.className}
          style={
            motionActive
              ? { transform: `translate3d(${parallax.x * layer.depth}px, ${parallax.y * layer.depth}px, 0)` }
              : undefined
          }
          aria-hidden="true"
        />
      ))}
      <div
        className={`hero-particles ${motionActive ? 'hero-particles--animated' : 'hero-particles--static'}`}
        style={motionActive ? { transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` } : undefined}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-10 text-left">
          <Reveal reducedMotion={reducedMotion} className="space-y-6">
            <p className="text-xs uppercase tracking-[0.45em] text-slate-400">AI-first browser</p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-[3.5rem]">Probe</h1>
            <p className="text-lg text-slate-300 md:text-xl">
              AI browser that learns how you browse and build so you stay in flow.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#cta"
                className="interactive-button inline-flex items-center rounded-full border border-white/15 bg-white/10 px-8 py-3 text-sm font-semibold text-white"
              >
                Learn more
              </a>
              <a
                href="#solution"
                className="interactive-button interactive-button--ghost inline-flex items-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-slate-200"
              >
                Pre-register
              </a>
            </div>
          </Reveal>

          <Reveal reducedMotion={reducedMotion} delay={0.1}>
            <TiltCard
              reducedMotion={reducedMotion}
              intensity={6}
              className="interactive-card rounded-[32px] border border-white/10 bg-white/5 p-6 text-left shadow-[0_20px_60px_rgba(5,20,40,0.45)] backdrop-blur-xl"
            >
              <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.4em] text-slate-400">
                <span>Workflow</span>
                <span>Automated</span>
              </div>
              <ul className="space-y-3">
                {workflowSteps.map((step) => {
                  const isActive = step.id === activeStep;
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(step.id)}
                        className={`flex w-full items-center gap-4 rounded-2xl border border-white/5 p-4 text-left transition ${
                          isActive
                            ? 'bg-white/10 text-white shadow-[0_10px_25px_rgba(4,12,25,0.45)]'
                            : 'bg-transparent text-slate-400 hover:bg-white/5'
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 text-sm font-semibold ${
                            isActive ? 'bg-white/20 text-white' : 'bg-transparent text-slate-400'
                          }`}
                        >
                          {step.id}
                        </span>
                        <div>
                          <p className="text-base font-semibold text-white">{step.title}</p>
                          <p className="text-sm text-slate-400">{step.description}</p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </TiltCard>
          </Reveal>
        </div>

        <Reveal reducedMotion={reducedMotion} delay={0.18} className="flex-1 w-full">
          <TiltCard
            reducedMotion={reducedMotion}
            intensity={9}
            className="interactive-card relative rounded-[36px] border border-white/15 bg-gradient-to-b from-[#1c1c1c]/90 via-[#141414]/90 to-[#0c0c0c]/90 p-6 text-slate-100 shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
          >
            <div className="absolute -top-8 left-10 hidden h-16 w-16 rounded-full bg-white/10 blur-3xl lg:block" />
            <div className="space-y-6">
              <div className="rounded-3xl bg-black/60 p-5 shadow-inner border border-white/10">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                      {activePanel.id}
                    </span>
                    {activePanel.panel.badge}
                  </div>
                  {activePanel.panel.statusTag ? (
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white">
                      {activePanel.panel.statusTag}
                    </span>
                  ) : null}
                </div>
                <div className="rounded-2xl bg-[#080808] p-4 text-slate-100">
                  <p className="text-base font-semibold text-white">{activePanel.panel.heading}</p>
                  {activePanel.panel.body && (
                    <p className="mt-2 text-sm text-slate-400">{activePanel.panel.body}</p>
                  )}
                  <ul className="mt-4 space-y-2">
                    {activePanel.panel.entries.map((entry) => (
                      <li key={entry.text}>
                        {entry.subtext ? (
                          <div className="flex justify-between text-xs text-slate-500">
                            <span>{entry.text}</span>
                            <span className="text-slate-600">{entry.subtext}</span>
                          </div>
                        ) : (
                          <div className="flex items-start gap-2 text-sm text-slate-300">
                            <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-white/50" />
                            <span>{entry.text}</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                  {activePanel.panel.footer && (
                    <p className="mt-5 text-xs uppercase tracking-[0.3em] text-slate-500">{activePanel.panel.footer}</p>
                  )}
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>

      <div className="scroll-hint absolute bottom-6 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.4em] text-slate-600">
        <span className="scroll-hint__icon" aria-hidden="true">
          ↓
        </span>
        Scroll
      </div>
    </section>
  );
}
