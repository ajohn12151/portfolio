import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiFastapi,
  SiFlask,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
  SiSqlite,
  SiSnowflake,
  SiSupabase,
  SiDocker,
  SiRedis,
  SiPytorch,
  SiTensorflow,
  SiOpencv,
  SiScikitlearn,
  SiGit,
  SiLinux,
  SiGnubash,
  SiGithubactions,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiCursor,
  SiClaude,
  SiClaudecode,
  SiGithubcopilot,
  SiWindsurf,
  SiMediapipe,
  SiElevenlabs,
  SiGooglegemini,
  SiGithub,
} from "react-icons/si";
import { FaAws, FaLinkedin } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import { FiPlay } from "react-icons/fi";
import ThemeToggle from "./theme-toggle";
import Reveal from "./reveal";

const contact = {
  name: "Alan John",
  location: "Long Island, NY",
  email: "ajohn12151@gmail.com",
  linkedin: "https://linkedin.com/in/alanjohn-cs",
  github: "https://github.com/ajohn12151",
};

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

const timeline = [
  {
    role: "Software Developer",
    org: "Stony Brook University — NourishAI",
    date: "Jan 2025 – Present",
    bullets: [
      "Architected and shipped a full-stack platform that helps users locate free medical clinics via geolocation lookups over structured provider datasets.",
      "Designed FastAPI backend services and REST APIs powering clinic search, eligibility logic, and LLM-based user guidance; containerized with Docker and covered with integration tests for reliable releases.",
    ],
  },
  {
    role: "Undergraduate Teaching Assistant",
    org: "Stony Brook University — CSE 214, Data Structures",
    date: "Aug 2024 – Dec 2025",
    bullets: [
      "Led recitations and office hours for 200+ students on lists, trees, graphs, hashing, and runtime analysis; reviewed and debugged Java / C assignments with targeted feedback on correctness, efficiency, and design.",
    ],
  },
  {
    role: "Research Collaboration",
    org: "Stony Brook University",
    date: "2024",
    bullets: [
      "Implemented and evaluated Byzantine-resilient distributed consensus algorithms under simulated adversarial failures.",
    ],
  },
];

const projects = [
  {
    name: "WTW",
    tagline: '"What\'s the Word?" — group decision app for hangouts',
    date: "2026",
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "PostgreSQL"],
    bullets: [
      "Turns a group chat's endless 'what do you want to do?' into a structured flow: start a Pick, swipe Yes / Maybe / No on a shared pool of nearby spots, and land on one plan everyone's down for.",
      "Owned the decision engine and data model — Pick state, private per-user responses, ranking logic, tie-breaking, and result persistence.",
      "Backed by Supabase Auth + row-level security and Postgres Realtime for live, concurrent group sessions.",
      "CSE 416 Software Engineering team project at Stony Brook University, built with Mike, Josh, and Razin.",
    ],
    image: "/WTW_poster_v2.png",
    video: null as string | null,
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/wtw-whats-the-word/id6829039300" }],
  },
  {
    name: "WallSense",
    tagline: "Through-wall human detection",
    date: "2026",
    stack: ["ESP32-S3", "WiFi CSI", "Python", "PyTorch", "MediaPipe", "OpenCV"],
    bullets: [
      "Two ESP32-S3 boards extract WiFi CSI amplitude/phase across 64 subcarriers; a live dashboard shows Visible, Occluded, and Absent states.",
      "Fused MediaPipe pose tracking with WiFi sensing via a state machine — camera takes priority, CNN takes over behind walls.",
      "4-layer CNN (CSINet, ~147K params) reached 100% test accuracy on binary presence detection.",
      "Won Best Hardware Hack at HopperHacks 2026, 4-person team.",
    ],
    image: "https://img.youtube.com/vi/SA73YUYc4u4/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=SA73YUYc4u4",
    links: [{ label: "Demo video", href: "https://www.youtube.com/watch?v=SA73YUYc4u4" }, { label: "GitHub", href: "https://github.com/ajohn12151/WallSense-" }],
  },
  {
    name: "SurveiLens",
    tagline: "Real-time AI safety platform",
    date: "2025",
    stack: ["React", "FastAPI", "Computer Vision", "Gemini", "Snowflake"],
    bullets: [
      "Real-time computer vision system detecting violent behavior in live video streams.",
      "Tuned event pipelines to suppress false positives so alerts stay actionable.",
      "FastAPI backend wired into a React monitoring dashboard for live visualization and alert triage.",
      "Won Best Use of Snowflake API and Best Use of NeuralSeek at SBU Hacks 2025.",
    ],
    image: null,
    video: null as string | null,
    links: [{ label: "Website", href: "https://survei-lens-website.vercel.app" }],
  },
  {
    name: "Speaking-First AI Language Tutor",
    tagline: "Hands-free voice tutor",
    date: "2026",
    stack: ["Next.js", "TypeScript", "Claude API", "SQLite", "Web Speech API"],
    bullets: [
      "Hands-free voice tutor with streaming LLM conversation and spoken CEFR placement testing.",
      "Post-session analysis turns errors and missed vocabulary into spoken flashcards scheduled with FSRS-6.",
      "Pluggable LanguagePack / SpeechProvider abstractions — French is live, Spanish, Mandarin, and Hindi planned.",
    ],
    image: null,
    video: null as string | null,
    links: [{ label: "GitHub", href: "https://github.com/ajohn12151/french-tutor" }],
  },
  {
    name: "End-to-End Autonomous Driving",
    tagline: "Steering-angle prediction from raw camera input",
    date: "2025",
    stack: ["Python", "TensorFlow", "OpenCV"],
    bullets: [
      "End-to-end CNN (NVIDIA architecture) predicts steering angles directly from raw camera images.",
      "Full preprocessing / augmentation / class-balancing pipeline, closed-loop in the Udacity simulator.",
    ],
    image: null,
    video: null as string | null,
    links: [{ label: "GitHub", href: "https://github.com/ajohn12151/End-to-End-Autonomous-Driving-System" }],
  },
];

type Skill = { label: string; icon?: IconType };

const skills: { category: string; items: Skill[] }[] = [
  {
    category: "Languages",
    items: [
      { label: "Java" },
      { label: "C" },
      { label: "C++", icon: SiCplusplus },
      { label: "Python", icon: SiPython },
      { label: "JavaScript", icon: SiJavascript },
      { label: "TypeScript", icon: SiTypescript },
      { label: "SQL" },
    ],
  },
  {
    category: "Frameworks & backend",
    items: [
      { label: "React", icon: SiReact },
      { label: "Next.js", icon: SiNextdotjs },
      { label: "FastAPI", icon: SiFastapi },
      { label: "Flask", icon: SiFlask },
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Tailwind CSS", icon: SiTailwindcss },
      { label: "REST APIs" },
    ],
  },
  {
    category: "Data & cloud",
    items: [
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "SQLite", icon: SiSqlite },
      { label: "NoSQL" },
      { label: "Redis", icon: SiRedis },
      { label: "Snowflake", icon: SiSnowflake },
      { label: "AWS", icon: FaAws },
      { label: "Supabase", icon: SiSupabase },
      { label: "Docker", icon: SiDocker },
    ],
  },
  {
    category: "AI / ML",
    items: [
      { label: "PyTorch", icon: SiPytorch },
      { label: "TensorFlow", icon: SiTensorflow },
      { label: "OpenCV", icon: SiOpencv },
      { label: "Scikit-learn", icon: SiScikitlearn },
      { label: "MediaPipe", icon: SiMediapipe },
      { label: "Claude API", icon: SiClaude },
      { label: "OpenAI API", icon: RiOpenaiFill },
      { label: "Gemini API", icon: SiGooglegemini },
      { label: "Computer vision" },
      { label: "Multimodal systems" },
    ],
  },
  {
    category: "AI coding tools",
    items: [
      { label: "GitHub Copilot", icon: SiGithubcopilot },
      { label: "Claude Code", icon: SiClaudecode },
      { label: "Cursor", icon: SiCursor },
      { label: "OpenAI Codex", icon: RiOpenaiFill },
      { label: "Windsurf", icon: SiWindsurf },
    ],
  },
  {
    category: "Tools & hardware",
    items: [
      { label: "Git", icon: SiGit },
      { label: "Linux", icon: SiLinux },
      { label: "Bash", icon: SiGnubash },
      { label: "CI/CD", icon: SiGithubactions },
      { label: "ESP32 / embedded C" },
      { label: "ElevenLabs", icon: SiElevenlabs },
    ],
  },
];

const awards = [
  {
    text: 'S. Dubey & A. John, "The Feedback Hamiltonian is the Score Function: A Diffusion-Model Framework for Quantum Trajectory Reversal," arXiv:2604.21210 (quant-ph; cs.LG)',
    date: "Apr 2026",
  },
  { text: "HopperHacks 2026 — Best Hardware Hack, WallSense", date: "2026" },
  { text: "SBU Hacks 2025 — Best Use of NeuralSeek; Best Use of Snowflake API, SurveiLens", date: "2025" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-center font-display text-xs font-medium tracking-[0.2em] text-accent uppercase">
      {children}
    </p>
  );
}

function SectionIntro({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-14 flex flex-col items-center gap-4 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-3xl font-medium sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="max-w-lg text-[0.95rem] leading-6 text-ink-soft">{subtitle}</p>
      )}
    </div>
  );
}

function Panel({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-panel transition-colors duration-300 hover:border-accent/40 ${className}`}
    >
      {children}
    </div>
  );
}

function SkillChip({ label, icon: Icon }: Skill) {
  return (
    <span className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-ink-soft">
      {Icon && <Icon className="text-accent" size={14} />}
      {label}
    </span>
  );
}

function ProjectThumb({
  name,
  image,
  video,
}: {
  name: string;
  image: string | null;
  video: string | null;
}) {
  if (video && image) {
    return (
      <a
        href={video}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-border bg-bg"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={`${name} demo video`} className="h-full w-full object-cover" />
        <span className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/15" />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink">
          <FiPlay size={18} className="translate-x-0.5" />
        </span>
      </a>
    );
  }
  if (image) {
    return (
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-bg">
        <Image
          src={image}
          alt={`${name} preview`}
          fill
          sizes="(min-width: 640px) 420px, 90vw"
          className="object-cover object-top"
        />
      </div>
    );
  }
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="flex aspect-[16/9] items-center justify-center rounded-xl border border-dashed border-border bg-bg">
      <span className="font-display text-2xl text-ink-soft/50">{initials}</span>
    </div>
  );
}

function SignalTrace() {
  return (
    <svg
      viewBox="0 0 560 64"
      className="h-10 w-full max-w-md text-accent"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="signal-path"
        d="M0 32 L60 32 L72 14 L84 50 L96 32 L150 32 Q 170 32 170 42 Q 170 52 190 52 L 260 52 Q 280 52 280 32 L 340 32 L 352 12 L 364 52 L 376 32 L 430 32 Q 450 32 450 22 Q 450 12 470 12 L 560 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Nav */}
      <div className="sticky top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-4xl">
        <nav className="flex items-center justify-between gap-4 rounded-full border border-border bg-panel/90 px-5 py-2.5 backdrop-blur">
          <a href="#about" className="font-display text-sm font-semibold">
            {contact.name}
          </a>
          <div className="hidden items-center gap-5 md:flex">
            {nav.slice(0, -1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-[0.8rem] font-medium text-ink-soft hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle />
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-4 py-1.5 font-display text-[0.8rem] font-semibold text-accent-ink"
            >
              Résumé
            </a>
          </div>
        </nav>
      </div>

      <div className="mx-auto w-full max-w-4xl px-6 pt-20 sm:px-8">
        {/* Hero / About */}
        <section id="about" className="grid grid-cols-1 items-center gap-12 py-16 sm:py-24 md:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-5">
            <span className="w-fit rounded-full border border-border px-3 py-1 font-display text-[0.7rem] font-medium tracking-[0.15em] text-accent uppercase">
              Software Developer
            </span>
            <h1 className="font-display text-4xl font-medium leading-[1.1] sm:text-5xl">
              I build software, computer vision, and the hardware behind it.
            </h1>
            <p className="max-w-[48ch] text-[1.05rem] leading-7 text-ink-soft">
              Computer Science student at Stony Brook University. I build
              things because I want to use them — a WiFi sensor that detects
              people through walls, a real-time computer vision system for
              flagging unsafe behavior, an app a few friends and I built so
              group plans actually happen. Most of it started as a hackathon
              weekend or a &quot;this should exist&quot; idea.
            </p>
            <p className="max-w-[48ch] text-[1.05rem] leading-7 text-ink-soft">
              A couple of those projects went on to win Best Hardware Hack at
              HopperHacks and Best Use of Snowflake API at SBU Hacks. I&apos;ve
              also co-authored a paper on diffusion models for quantum
              trajectory reversal. I like projects that deal with the
              physical world, not just data — sensors, cameras, hardware.
              Open to software and ML engineering roles.
            </p>
            <SignalTrace />
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`mailto:${contact.email}`}
                className="rounded-full bg-accent px-5 py-2.5 font-display text-sm font-semibold text-accent-ink transition-transform hover:scale-[1.03]"
              >
                Get in touch
              </a>
              <div className="flex items-center gap-3">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink-soft hover:border-accent/40 hover:text-accent"
                >
                  <SiGithub size={16} />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink-soft hover:border-accent/40 hover:text-accent"
                >
                  <FaLinkedin size={16} />
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-xs flex-col gap-3 md:max-w-sm">
            <Panel className="w-full overflow-hidden p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src="/IMG_0616.jpeg"
                  alt="Alan John"
                  fill
                  sizes="(min-width: 768px) 320px, 80vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </Panel>
            <p className="text-center text-sm text-ink-soft">
              CS @ Stony Brook University · {contact.location}
            </p>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 sm:py-24">
          <Reveal>
            <SectionIntro
              eyebrow="Career journey"
              title="Experience"
              subtitle="Full-stack platforms, teaching, and distributed-systems research at Stony Brook."
            />
          </Reveal>
          <div className="flex flex-col">
            {timeline.map((job, i) => (
              <div key={job.role + job.date} className="flex gap-5">
                <div className="flex flex-col items-center pt-7">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                  {i < timeline.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
                </div>
                <Reveal className={`flex-1 ${i < timeline.length - 1 ? "mb-6" : ""}`}>
                  <Panel className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-lg font-medium">{job.role}</h3>
                      <span className="rounded-full border border-border px-3 py-1 text-xs text-ink-soft">
                        {job.date}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-accent">{job.org}</p>
                    <ul className="mt-4 flex flex-col gap-2 text-[0.95rem] leading-6 text-ink-soft">
                      {job.bullets.map((b) => (
                        <li key={b} className="pl-4 -indent-4">
                          · {b}
                        </li>
                      ))}
                    </ul>
                  </Panel>
                </Reveal>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 sm:py-24">
          <Reveal>
            <SectionIntro
              eyebrow="Selected work"
              title="Projects"
              subtitle="Hardware sensing, computer vision, and LLM systems built end to end. More images coming soon."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((p) => (
              <Reveal key={p.name}>
                <Panel className="flex h-full flex-col gap-4 p-6">
                  <ProjectThumb name={p.name} image={p.image} video={p.video} />
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-medium">{p.name}</h3>
                    <span className="shrink-0 text-xs text-ink-soft">{p.date}</span>
                  </div>
                  <p className="-mt-3 text-sm text-accent">{p.tagline}</p>
                  <ul className="flex flex-col gap-2 text-sm leading-6 text-ink-soft">
                    {p.bullets.map((b) => (
                      <li key={b} className="pl-4 -indent-4">
                        · {b}
                      </li>
                    ))}
                  </ul>
                  {p.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink transition-opacity hover:opacity-85"
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border px-2.5 py-1 text-xs text-ink-soft"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Panel>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 sm:py-24">
          <Reveal>
            <SectionIntro
              eyebrow="Technical stack"
              title="Skills"
              subtitle="Tools and frameworks used across full-stack, embedded, and ML work."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skills.map((group) => (
              <Reveal key={group.category}>
                <Panel className="p-6">
                  <h3 className="border-b border-border pb-3 font-display text-base font-medium">
                    {group.category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <SkillChip key={item.label} {...item} />
                    ))}
                  </div>
                </Panel>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="py-16 sm:py-24">
          <Reveal>
            <SectionIntro eyebrow="Academic background" title="Education" />
          </Reveal>
          <Reveal>
            <Panel className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 p-6">
              <div>
                <h3 className="font-display text-lg font-medium">Stony Brook University</h3>
                <p className="mt-1 text-sm text-accent">Bachelor of Science in Computer Science</p>
                <p className="mt-1 text-sm text-ink-soft">GPA: 3.6</p>
              </div>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-ink-soft">
                2023 – 2027
              </span>
            </Panel>
          </Reveal>
        </section>

        {/* Awards */}
        <section id="awards" className="py-16 sm:py-24">
          <Reveal>
            <SectionIntro eyebrow="Recognition" title="Publications & Awards" />
          </Reveal>
          <div className="flex flex-col gap-4">
            {awards.map((a) => (
              <Reveal key={a.text}>
                <Panel className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 p-5">
                  <span className="max-w-[52ch] text-sm leading-6 text-ink-soft">{a.text}</span>
                  <span className="shrink-0 rounded-full border border-border px-3 py-1 text-xs text-ink-soft">
                    {a.date}
                  </span>
                </Panel>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 sm:py-24">
          <Reveal>
            <SectionIntro
              eyebrow="Contact"
              title="Get in touch"
              subtitle="Open to software and ML engineering roles."
            />
          </Reveal>
          <Reveal>
            <Panel className="flex flex-col items-center gap-6 p-10 text-center">
              <a
                href={`mailto:${contact.email}`}
                className="rounded-full bg-accent px-6 py-3 font-display text-sm font-semibold text-accent-ink transition-transform hover:scale-[1.03]"
              >
                {contact.email}
              </a>
              <div className="flex items-center gap-4 text-sm text-ink-soft">
                <a
                  className="flex items-center gap-2 hover:text-accent"
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiGithub size={15} />
                  github.com/ajohn12151
                </a>
                <span>·</span>
                <a
                  className="flex items-center gap-2 hover:text-accent"
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin size={15} />
                  linkedin.com/in/alanjohn-cs
                </a>
              </div>
            </Panel>
          </Reveal>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center gap-2 border-t border-border py-10 text-center">
          <p className="font-display text-sm font-medium">{contact.name}</p>
          <p className="text-xs text-ink-soft">© 2026</p>
        </footer>
      </div>
    </div>
  );
}
