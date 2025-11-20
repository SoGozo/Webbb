import Reveal from './Reveal';

type AssetShowcaseProps = {
  reducedMotion: boolean;
};

const svgAssets = [
  {
    name: 'Pulse Radar',
    description: 'Stroke-based circular ping for live scans.',
    markup: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#d0d0d0" stroke-width="4">
      <circle cx="60" cy="60" r="12"/>
      <circle cx="60" cy="60" r="32" stroke-opacity="0.7"/>
      <circle cx="60" cy="60" r="52" stroke-opacity="0.4"/>
      <path d="M60 8v24M60 112V88M8 60h24M112 60H88" stroke-opacity="0.6"/>
    </svg>`,
  },
  {
    name: 'Dive Vector',
    description: 'Vector wedge for deep sea perspective.',
    markup: `<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" fill="url(#grad)">
      <defs>
        <linearGradient id="grad" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop stop-color="#0c0c0c" offset="0%"/>
          <stop stop-color="#1b1b1b" offset="50%"/>
          <stop stop-color="#050505" offset="100%"/>
        </linearGradient>
      </defs>
      <path d="M10 150 L100 10 L190 150 Z" />
      <circle cx="100" cy="80" r="22" fill="none" stroke="#d0d0d0" stroke-width="4"/>
    </svg>`,
  },
];

const lottieAssets = [
  {
    name: 'Launch Loop',
    description: 'Simple loop for the hero orb path.',
    json: {
      v: '5.7.6',
      fr: 30,
      ip: 0,
      op: 90,
      w: 200,
      h: 200,
      nm: 'LaunchLoop',
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: 'Orbit',
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 0, k: 0 },
            p: { a: 0, k: [100, 100, 0] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] },
          },
          shapes: [
            {
              ty: 'el',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [160, 160] },
              nm: 'Ellipse',
            },
            {
              ty: 'st',
              c: { a: 0, k: [0.85, 0.85, 0.85, 1] },
              w: { a: 0, k: 6 },
            },
            {
              ty: 'tm',
              s: { a: 1, k: [{ t: 0, s: 0 }, { t: 90, s: 100 }] },
              e: { a: 1, k: [{ t: 0, s: 30 }, { t: 90, s: 100 }] },
              o: { a: 0, k: 0 },
            },
          ],
        },
      ],
    },
  },
];

function encodeSvg(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function AssetShowcase({ reducedMotion }: AssetShowcaseProps) {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl">
        <Reveal reducedMotion={reducedMotion} className="text-center">
          <p className="text-xs uppercase tracking-[0.6em] text-slate-400">Asset kit</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Export-ready visuals for every surface.</h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2">
        {svgAssets.map((asset, index) => (
          <Reveal reducedMotion={reducedMotion} key={asset.name} delay={index * 0.05}>
            <article className="interactive-card flex h-full flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{asset.name}</h3>
                <a
                  className="text-xs uppercase tracking-[0.3em] text-slate-200 underline-offset-4 hover:underline"
                  href={encodeSvg(asset.markup)}
                  download={`${asset.name.replace(/\s+/g, '-').toLowerCase()}.svg`}
                >
                  Download SVG
                </a>
              </div>
              <p className="text-sm text-slate-300">{asset.description}</p>
              <div
                className="flex flex-1 items-center justify-center rounded-2xl border border-white/10 bg-black/30 p-4"
                role="img"
                aria-label={asset.description}
                dangerouslySetInnerHTML={{ __html: asset.markup }}
              />
            </article>
          </Reveal>
        ))}

        {lottieAssets.map((asset) => {
          const dataUrl = `data:application/json;utf8,${encodeURIComponent(JSON.stringify(asset.json))}`;
          return (
            <Reveal reducedMotion={reducedMotion} key={asset.name} delay={0.15}>
              <article className="interactive-card flex h-full flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">{asset.name}</h3>
                  <a
                    className="text-xs uppercase tracking-[0.3em] text-slate-200 underline-offset-4 hover:underline"
                    href={dataUrl}
                    download={`${asset.name.replace(/\s+/g, '-').toLowerCase()}.json`}
                  >
                    Download Lottie
                  </a>
                </div>
                <p className="text-sm text-slate-300">{asset.description}</p>
                <pre className="flex-1 overflow-auto rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-slate-200">
                  {JSON.stringify(asset.json, null, 2)}
                </pre>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
