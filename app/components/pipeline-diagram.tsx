/**
 * SurveiLens Desktop's detection pipeline: video source → three on-device
 * models → tracker and event engine → alerts, with the rule behind each alert.
 */
const models = [
  { y: 36, label: "RTMO-s", sub: "People and 17 keypoints" },
  { y: 100, label: "D-FINE", sub: "Guns and knives, every frame" },
  { y: 164, label: "X3D-M", sub: "Fight clip, about once a second" },
];

const events = [
  { label: "Weapon", rule: "4 of 6 frames" },
  { label: "Fight", rule: "2 clips in a row" },
  { label: "Fall", rule: "Down 1.5 s" },
  { label: "Zone", rule: "Inside 3 s" },
];

const F = "var(--font-archivo), Arial, sans-serif";

export default function PipelineDiagram() {
  return (
    <figure className="flex flex-col gap-3">
      <div className="overflow-x-auto border-t border-rule pt-5">
        <svg
          viewBox="0 0 640 200"
          className="w-full min-w-[560px]"
          role="img"
          aria-labelledby="pl-title"
        >
          <title id="pl-title">
            Video source feeds three ONNX models, then an IoU tracker and an event engine that raises
            weapon, fight, fall and zone alerts
          </title>

          <g fontFamily={F}>
            <text x="0" y="96" fontSize="15" fontWeight="700" fill="var(--ink)">Source</text>
            <text x="0" y="114" fontSize="11" fill="var(--mute)">Webcam, file, RTSP</text>
            <text x="0" y="128" fontSize="11" fill="var(--mute)">or any window</text>

            {models.map((m) => (
              <g key={m.label}>
                <path d={`M118 104 C 150 104, 150 ${m.y}, 182 ${m.y}`} stroke="var(--rule)" strokeWidth="1.5" fill="none" />
                <rect x="182" y={m.y - 22} width="168" height="44" fill="var(--bg-2)" />
                <text x="194" y={m.y - 3} fontSize="14" fontWeight="700" fill="var(--ink)">{m.label}</text>
                <text x="194" y={m.y + 13} fontSize="11" fill="var(--mute)">{m.sub}</text>
                <path d={`M350 ${m.y} C 380 ${m.y}, 380 100, 410 100`} stroke="var(--rule)" strokeWidth="1.5" fill="none" />
              </g>
            ))}

            <rect x="410" y="64" width="98" height="72" fill="var(--red)" />
            <text x="422" y="90" fontSize="14" fontWeight="700" fill="#fff">Event</text>
            <text x="422" y="107" fontSize="14" fontWeight="700" fill="#fff">engine</text>
            <text x="422" y="125" fontSize="11" fill="#fff" opacity="0.85">IoU tracker</text>
            <path d="M508 100 L 530 100" stroke="var(--red)" strokeWidth="2" />

            {events.map((e, i) => (
              <g key={e.label}>
                <line x1="530" x2="640" y1={30 + i * 44} y2={30 + i * 44} stroke="var(--rule)" />
                <text x="538" y={50 + i * 44} fontSize="13" fontWeight="700" fill="var(--ink)">{e.label}</text>
                <text x="538" y={64 + i * 44} fontSize="10.5" fill="var(--mute)">{e.rule}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className="text-sm text-mute">
        How it decides. Every model runs locally with ONNX Runtime and no frames leave the machine.
      </figcaption>
    </figure>
  );
}
