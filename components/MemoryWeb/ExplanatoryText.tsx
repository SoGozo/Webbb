'use client';

type ExplanatoryTextProps = {
  visible: boolean;
  reducedMotion: boolean;
};

const textLines = [
  { id: 'line1', text: 'Probe builds a living graph of your browsing context — intent, state, and ritual captured locally.' },
  { id: 'line2', text: 'Memory nodes resurface when you return: “Here’s the repo you forked, the API you debugged, the note you left.”' },
  { id: 'line3', text: 'Ask Probe in natural language to relaunch a whole session or summarize yesterday’s research.' },
];

export function ExplanatoryText({ visible, reducedMotion }: ExplanatoryTextProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {textLines.map((line, index) => (
        <div
          key={line.id}
          id={`textLine${index + 1}`}
          className="text-lg text-[#ffffff] leading-relaxed"
          style={{
            opacity: visible ? 1 : 0,
            transform: reducedMotion ? 'none' : `translateY(${visible ? 0 : 40}px)`,
            transition: 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)',
            transitionDelay: `${index * 150}ms`,
            willChange: visible ? 'transform, opacity' : 'auto',
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
}
