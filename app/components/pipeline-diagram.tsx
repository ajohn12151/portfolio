/**
 * SurveiLens Desktop's detection pipeline drawn as a live diagram:
 * video source → three on-device models → tracker → event engine → alerts.
 * Used until screenshots of the app are added.
 */
const models = [
  { y: 40, label: "RTMO-s", sub: "people + 17 keypoints" },
  { y: 100, label: "D-FINE weapon", sub: "gun · knife, every frame" },
  { y: 160, label: "X3D-M", sub: "fight clip, ~1×/s" },
];

const events = [
  { label: "WEAPON", conf: "4/6", tone: "accent" },
  { label: "FIGHT", conf: "2 clips", tone: "accent-2" },
  { label: "FALL", conf: "1.5 s", tone: "accent-2" },
  { label: "ZONE", conf: "3 s", tone: "ok" },
];

export default function PipelineDiagram() {
  return (
    <figure className="flex flex-col gap-3">
      <div className="relative overflow-x-auto rounded-2xl border border-border bg-bg-2 p-4">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <svg viewBox="0 0 600 200" className="relative w-full min-w-[540px]" role="img" aria-labelledby="pl-title">
          <title id="pl-title">
            Video source feeds three ONNX models, then an IoU tracker and an event engine that raises alerts
          </title>
          <defs>
            <linearGradient id="pl-g" x1="0" x2="1">
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>

          {/* source */}
          <g>
            <rect x="8" y="70" width="104" height="60" rx="10" fill="var(--panel)" stroke="var(--border-strong)" />
            <circle cx="24" cy="86" r="3.5" fill="var(--accent)" className="blink" />
            <text x="32" y="90" fontSize="9" fill="var(--ink-faint)" fontFamily="var(--font-mono)">LIVE</text>
            <text x="18" y="108" fontSize="11" fill="var(--ink)" fontFamily="var(--font-display)">Source</text>
            <text x="18" y="121" fontSize="8" fill="var(--ink-faint)" fontFamily="var(--font-mono)">cam · file · RTSP · window</text>
          </g>

          {/* models */}
          {models.map((m) => (
            <g key={m.label}>
              <path d={`M112 100 C 140 100, 140 ${m.y}, 168 ${m.y}`} stroke="url(#pl-g)" strokeWidth="1.5" fill="none" className="flow" />
              <rect x="168" y={m.y - 20} width="150" height="40" rx="9" fill="var(--panel)" stroke="var(--border-strong)" />
              <text x="180" y={m.y - 3} fontSize="11" fill="var(--ink)" fontFamily="var(--font-display)">{m.label}</text>
              <text x="180" y={m.y + 11} fontSize="8" fill="var(--ink-faint)" fontFamily="var(--font-mono)">{m.sub}</text>
              <path d={`M318 ${m.y} C 345 ${m.y}, 345 100, 372 100`} stroke="url(#pl-g)" strokeWidth="1.5" fill="none" className="flow" />
            </g>
          ))}

          {/* tracker + engine */}
          <g>
            <rect x="372" y="64" width="112" height="72" rx="10" fill="var(--panel)" stroke="url(#pl-g)" strokeWidth="1.5" />
            <text x="384" y="86" fontSize="11" fill="var(--ink)" fontFamily="var(--font-display)">Event engine</text>
            <text x="384" y="101" fontSize="8" fill="var(--ink-faint)" fontFamily="var(--font-mono)">IoU tracker</text>
            <text x="384" y="113" fontSize="8" fill="var(--ink-faint)" fontFamily="var(--font-mono)">k-of-n · hold · EMA</text>
            <text x="384" y="125" fontSize="8" fill="var(--ink-faint)" fontFamily="var(--font-mono)">cooldowns</text>
            <path d="M484 100 L 512 100" stroke="url(#pl-g)" strokeWidth="1.5" className="flow" />
          </g>

          {/* alerts */}
          <g>
            <rect x="512" y="40" width="80" height="120" rx="10" fill="var(--panel)" stroke="var(--border-strong)" />
            <text x="522" y="58" fontSize="8" fill="var(--ink-faint)" fontFamily="var(--font-mono)">EVENTS</text>
            {events.map((e, i) => (
              <g key={e.label}>
                <rect x="520" y={66 + i * 22} width="64" height="17" rx="4" fill={`color-mix(in srgb, var(--${e.tone}) 14%, transparent)`} />
                <text x="525" y={78 + i * 22} fontSize="7.5" fill={`var(--${e.tone})`} fontFamily="var(--font-mono)">{e.label}</text>
                <text x="580" y={78 + i * 22} fontSize="7" fill="var(--ink-faint)" textAnchor="end" fontFamily="var(--font-mono)">{e.conf}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className="font-mono text-xs text-ink-faint">
        Detection pipeline: every model runs locally with ONNX Runtime and no frames leave the machine
      </figcaption>
    </figure>
  );
}
