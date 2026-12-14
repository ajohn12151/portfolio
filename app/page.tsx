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
  SiRust,
  SiTauri,
  SiOnnx,
  SiEspressif,
  SiExpo,
} from "react-icons/si";
import { FaAws, FaLinkedin, FaJava } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import { FiArrowDown, FiArrowUpRight, FiAward, FiBookOpen, FiDownload, FiMapPin, FiPlay } from "react-icons/fi";
import ThemeToggle from "./components/theme-toggle";
import Reveal from "./components/reveal";
import SignalField from "./components/signal-field";
import Spotlight from "./components/spotlight";
import RoleCycler from "./components/role-cycler";
import CountUp from "./components/count-up";
import CopyEmail from "./components/copy-email";
import Gallery from "./components/gallery";
import PipelineDiagram from "./components/pipeline-diagram";
import CommandPalette, { PaletteHint, type Command } from "./components/command-palette";
import {
  awards,
  contact,
  heroPhrases,
  nav,
  principles,
  projects,
  stats,
  timeline,
  type Media,
  type Project,
} from "./data";

type Skill = { label: string; icon?: IconType };

const skills: { category: string; blurb: string; items: Skill[] }[] = [
  {
    category: "Languages",
    blurb: "Daily drivers and systems work",
    items: [
      { label: "Python", icon: SiPython },
      { label: "TypeScript", icon: SiTypescript },
      { label: "JavaScript", icon: SiJavascript },
      { label: "Java", icon: FaJava },
      { label: "C" },
      { label: "C++", icon: SiCplusplus },
      { label: "Rust", icon: SiRust },
      { label: "SQL" },
    ],
  },
  {
    category: "AI / ML",
    blurb: "Training, deploying and running models on-device",
    items: [
      { label: "PyTorch", icon: SiPytorch },
      { label: "TensorFlow", icon: SiTensorflow },
      { label: "ONNX Runtime", icon: SiOnnx },
      { label: "OpenCV", icon: SiOpencv },
      { label: "MediaPipe", icon: SiMediapipe },
      { label: "Scikit-learn", icon: SiScikitlearn },
      { label: "Claude API", icon: SiClaude },
      { label: "OpenAI API", icon: RiOpenaiFill },
      { label: "Gemini API", icon: SiGooglegemini },
    ],
  },
  {
    category: "Frameworks & backend",
    blurb: "Web, mobile and desktop apps end to end",
    items: [
      { label: "React", icon: SiReact },
      { label: "Next.js", icon: SiNextdotjs },
      { label: "React Native / Expo", icon: SiExpo },
      { label: "Tauri", icon: SiTauri },
      { label: "FastAPI", icon: SiFastapi },
      { label: "Flask", icon: SiFlask },
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    category: "Data & cloud",
    blurb: "Storage, realtime and deployment",
    items: [
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "Supabase", icon: SiSupabase },
      { label: "SQLite", icon: SiSqlite },
      { label: "Redis", icon: SiRedis },
      { label: "Snowflake", icon: SiSnowflake },
      { label: "AWS", icon: FaAws },
      { label: "Docker", icon: SiDocker },
    ],
  },
  {
    category: "Tools & hardware",
    blurb: "From CI pipelines to microcontrollers",
    items: [
      { label: "Git", icon: SiGit },
      { label: "GitHub Actions", icon: SiGithubactions },
      { label: "Linux", icon: SiLinux },
      { label: "Bash", icon: SiGnubash },
      { label: "ESP32 / embedded C", icon: SiEspressif },
      { label: "ElevenLabs", icon: SiElevenlabs },
    ],
  },
  {
    category: "AI coding tools",
    blurb: "Used daily, with review and tests",
    items: [
      { label: "Claude Code", icon: SiClaudecode },
      { label: "Cursor", icon: SiCursor },
      { label: "GitHub Copilot", icon: SiGithubcopilot },
      { label: "OpenAI Codex", icon: RiOpenaiFill },
      { label: "Windsurf", icon: SiWindsurf },
    ],
  },
];

const marquee: Skill[] = [
  { label: "Python", icon: SiPython },
  { label: "TypeScript", icon: SiTypescript },
  { label: "Rust", icon: SiRust },
  { label: "PyTorch", icon: SiPytorch },
  { label: "TensorFlow", icon: SiTensorflow },
  { label: "OpenCV", icon: SiOpencv },
  { label: "ONNX", icon: SiOnnx },
  { label: "React", icon: SiReact },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "FastAPI", icon: SiFastapi },
  { label: "Supabase", icon: SiSupabase },
  { label: "PostgreSQL", icon: SiPostgresql },
  { label: "Docker", icon: SiDocker },
  { label: "AWS", icon: FaAws },
  { label: "ESP32", icon: SiEspressif },
  { label: "Claude API", icon: SiClaude },
];

const commands: Command[] = [
  ...nav.map((n) => ({ id: `nav-${n.href}`, label: n.label, group: "Navigate" as const, href: n.href })),
  ...projects.map((p) => ({
    id: `p-${p.slug}`,
    label: p.name,
    group: "Projects" as const,
    href: `#${p.slug}`,
    keywords: p.stack.join(" "),
  })),
  ...projects.flatMap((p) =>
    p.links
      .filter((l) => l.primary)
      .map((l) => ({
        id: `l-${p.slug}`,
        label: `${p.name}: ${l.label}`,
        group: "Links" as const,
        href: l.href,
        external: true,
      }))
  ),
  { id: "resume", label: "Open résumé (PDF)", group: "Links", href: "/resume.pdf", external: true, keywords: "cv" },
  { id: "github", label: "GitHub", group: "Links", href: contact.github, external: true },
  { id: "linkedin", label: "LinkedIn", group: "Links", href: contact.linkedin, external: true },
  { id: "copy", label: "Copy email address", group: "Actions", action: "copy-email", keywords: "contact mail hire" },
  { id: "theme", label: "Toggle light / dark", group: "Actions", action: "toggle-theme", keywords: "theme dark light" },
];

/* ---------- small building blocks ---------- */

function SectionIntro({
  index,
  eyebrow,
  title,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 flex flex-col gap-4 md:mb-16">
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent uppercase">
        <span className="text-ink-faint">{index}</span>
        <span className="h-px w-8 bg-accent/60" />
        {eyebrow}
      </p>
      <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="max-w-2xl text-[1.02rem] leading-7 text-ink-soft">{subtitle}</p>}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-bg/40 px-2.5 py-1 font-mono text-[0.7rem] text-ink-soft">
      {children}
    </span>
  );
}

function SkillChip({ label, icon: Icon }: Skill) {
  return (
    <span className="flex items-center gap-2 rounded-full border border-border bg-bg/40 px-3 py-1.5 text-sm text-ink-soft transition-colors hover:border-accent/40 hover:text-ink">
      {Icon && <Icon className="text-accent" size={14} />}
      {label}
    </span>
  );
}

function ExtLink({
  href,
  children,
  primary,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        primary
          ? "bg-gradient-accent inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-sm font-semibold text-accent-ink transition-transform hover:scale-[1.03]"
          : "inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-display text-sm font-medium text-ink-soft transition-colors hover:border-accent/50 hover:text-ink"
      }
    >
      {children}
      <FiArrowUpRight size={14} />
    </a>
  );
}

function ProjectMedia({ media, name }: { media: Media; name: string }) {
  switch (media.kind) {
    case "gallery":
      return <Gallery shots={media.shots} />;
    case "pipeline":
      return <PipelineDiagram />;
    case "video":
      return (
        <figure className="flex flex-col gap-3">
          <div className={`relative overflow-hidden rounded-2xl border border-border bg-black ${media.aspect ?? "aspect-video"}`}>
            <video
              src={media.src}
              poster={media.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`${name}: ${media.caption}`}
              className="h-full w-full object-cover [image-rendering:pixelated]"
            />
            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[0.65rem] text-white backdrop-blur">
              <span className="blink h-1.5 w-1.5 rounded-full bg-accent" /> REPLAY
            </span>
          </div>
          <figcaption className="font-mono text-xs text-ink-faint">{media.caption}</figcaption>
        </figure>
      );
    case "youtube":
      return (
        <figure className="flex flex-col gap-3">
          <a
            href={`https://www.youtube.com/watch?v=${media.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-border bg-bg-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.youtube.com/vi/${media.id}/hqdefault.jpg`}
              alt={`${name} demo video thumbnail`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <span className="bg-gradient-accent absolute flex h-16 w-16 items-center justify-center rounded-full text-accent-ink shadow-2xl transition-transform group-hover:scale-110">
              <FiPlay size={22} className="translate-x-0.5" />
            </span>
          </a>
          <figcaption className="font-mono text-xs text-ink-faint">{media.caption}</figcaption>
        </figure>
      );
    case "image":
      return (
        <figure className="flex flex-col gap-3">
          <div className={`relative overflow-hidden rounded-2xl border border-border bg-bg-2 ${media.aspect ?? "aspect-video"}`}>
            <Image src={media.src} alt={media.alt} fill sizes="(min-width: 1024px) 600px, 92vw" className="object-cover object-top" />
          </div>
          <figcaption className="font-mono text-xs text-ink-faint">{media.caption}</figcaption>
        </figure>
      );
  }
}

function ProjectCase({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <Reveal>
      <article id={p.slug} className="scroll-mt-28">
        <Spotlight className="p-5 sm:p-8">
          <div className={`grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div className="flex flex-col gap-4 lg:sticky lg:top-28">
              <ProjectMedia media={p.media} name={p.name} />
              {p.diagram && <PipelineDiagram />}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {p.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-border bg-bg/40 px-3 py-3">
                    <p className="font-display text-lg font-semibold leading-tight text-ink">{m.value}</p>
                    <p className="mt-1 text-[0.7rem] leading-4 text-ink-faint">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-ink-faint">
                  {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs text-ink-faint">·</span>
                <span className="font-mono text-xs text-ink-faint">{p.year}</span>
                {p.badge && (
                  <span className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[0.7rem] text-accent">
                    <FiAward size={11} /> {p.badge}
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
                <p className="text-gradient mt-1 font-display text-[1.05rem] font-medium">{p.tagline}</p>
                <p className="mt-2 text-xs text-ink-faint">{p.context}</p>
              </div>
              <p className="text-[0.98rem] leading-7 text-ink-soft">{p.summary}</p>
              <ul className="flex flex-col gap-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[0.93rem] leading-6 text-ink-soft">
                    <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
              {p.links.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {p.links.map((l) => (
                    <ExtLink key={l.href} href={l.href} primary={l.primary}>
                      {l.label}
                    </ExtLink>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Spotlight>
      </article>
    </Reveal>
  );
}

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-[19rem] lg:max-w-sm">
      <div className="bg-gradient-accent absolute -inset-6 rounded-[2.5rem] opacity-20 blur-3xl" />
      <div className="relative rounded-[1.75rem] border border-border bg-panel p-2.5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
          <Image
            src="/IMG_0616.jpeg"
            alt="Alan John"
            fill
            sizes="(min-width: 1024px) 384px, 80vw"
            className="object-cover object-center"
            priority
          />
          {/* detection-box overlay, a nod to the CV work */}
          <div className="pointer-events-none absolute inset-[10%_12%_6%_12%]">
            <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-accent" />
            <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-accent" />
            <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-accent" />
            <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-accent" />
            <span className="absolute -top-7 left-0 rounded-md bg-accent px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-accent-ink">
              engineer · 0.99
            </span>
            <span className="scanline absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
          </div>
        </div>
        <div className="flex items-center justify-between px-2 pb-1 pt-3 font-mono text-[0.7rem] text-ink-faint">
          <span className="flex items-center gap-1.5">
            <FiMapPin size={11} /> {contact.location}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="blink h-1.5 w-1.5 rounded-full bg-ok" /> online
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip">
      <CommandPalette commands={commands} email={contact.email} />
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[1100px]" />

      {/* Nav */}
      <div className="sticky top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-6xl">
        <nav className="flex items-center justify-between gap-4 rounded-full border border-border bg-panel/75 py-2 pl-5 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold">
            <span className="bg-gradient-accent flex h-6 w-6 items-center justify-center rounded-md font-mono text-[0.65rem] font-bold text-accent-ink">
              AJ
            </span>
            {contact.name}
          </a>
          <div className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-[0.82rem] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <PaletteHint className="hidden sm:inline-flex" />
            <ThemeToggle />
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-accent flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-[0.8rem] font-semibold text-accent-ink"
            >
              <FiDownload size={13} /> Résumé
            </a>
          </div>
        </nav>
      </div>

      {/* Hero */}
      <header id="top" className="relative -mt-16 pt-16">
        <SignalField />
        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1.25fr_0.75fr] lg:pb-28">
          <div className="hero-in flex flex-col gap-6">
            <span className="flex w-fit items-center gap-2 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 font-mono text-[0.72rem] text-ok">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
              </span>
              Open to software &amp; ML engineering roles
            </span>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
              Alan John
              <span className="mt-3 block min-h-[3lh] text-2xl font-medium leading-snug tracking-normal text-ink-soft sm:min-h-[2lh] sm:text-[2.1rem]">
                I build <RoleCycler phrases={heroPhrases} />
              </span>
            </h1>
            <p className="max-w-[54ch] text-[1.08rem] leading-8 text-ink-soft">
              Software engineer and CS student at <span className="text-ink">Stony Brook University</span>.
              I take ideas from a hackathon weekend to software people can actually use: on-device
              computer vision in Rust, ML models ported to the browser, LLM-powered apps, and the
              hardware and sensors underneath.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="bg-gradient-accent group inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold text-accent-ink shadow-[0_10px_40px_-10px_var(--accent)] transition-transform hover:scale-[1.03]"
              >
                See my work
                <FiArrowDown className="transition-transform group-hover:translate-y-0.5" size={15} />
              </a>
              <CopyEmail email={contact.email} />
            </div>
            <div className="flex items-center gap-2 pt-1">
              {[
                { href: contact.github, label: "GitHub", Icon: SiGithub },
                { href: contact.linkedin, label: "LinkedIn", Icon: FaLinkedin },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink-soft transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Icon size={16} />
                </a>
              ))}
              <span className="ml-2 hidden font-mono text-xs text-ink-faint sm:inline">
                Tip: press <kbd className="rounded border border-border px-1">⌘K</kbd> /{" "}
                <kbd className="rounded border border-border px-1">Ctrl K</kbd> to jump anywhere
              </span>
            </div>
          </div>
          <div className="hero-in">
            <Portrait />
          </div>
        </div>

        {/* Stats */}
        <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-border bg-panel/60 backdrop-blur lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col gap-1 p-6 sm:p-8 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""} border-border`}
              >
                <p className="text-gradient font-display text-4xl font-semibold sm:text-5xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="font-display text-sm font-medium text-ink">{s.label}</p>
                <p className="font-mono text-[0.7rem] text-ink-faint">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee */}
        <div className="marquee-mask relative mx-auto mt-12 w-full max-w-6xl overflow-hidden">
          <div className="marquee flex w-max gap-3 py-2">
            {[...marquee, ...marquee].map((s, i) => (
              <span
                key={`${s.label}-${i}`}
                aria-hidden={i >= marquee.length}
                className="flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs text-ink-soft"
              >
                {s.icon && <s.icon className="text-accent" size={14} />}
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-6xl px-6 sm:px-8">
        {/* Principles */}
        <section aria-label="How I work" className="grid grid-cols-1 gap-4 pt-24 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <Spotlight className="h-full p-6">
                <p className="font-mono text-xs text-accent">0{i + 1}</p>
                <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{p.body}</p>
              </Spotlight>
            </Reveal>
          ))}
        </section>

        {/* Work */}
        <section id="work" className="py-24 sm:py-32">
          <Reveal>
            <SectionIntro
              index="01"
              eyebrow="Selected work"
              title={
                <>
                  Things I&apos;ve built, <span className="text-gradient">shipped and measured</span>.
                </>
              }
              subtitle="Five projects across on-device vision, embedded sensing, LLM apps, end-to-end driving and mobile. Most have a live demo or download you can try."
            />
          </Reveal>
          <div className="mb-10 flex flex-wrap gap-2">
            {projects.map((p) => (
              <a
                key={p.slug}
                href={`#${p.slug}`}
                className="rounded-full border border-border px-3.5 py-1.5 font-display text-xs font-medium text-ink-soft transition-colors hover:border-accent/50 hover:text-ink"
              >
                {p.name}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-8">
            {projects.map((p, i) => (
              <ProjectCase key={p.slug} p={p} i={i} />
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-24 sm:py-32">
          <Reveal>
            <SectionIntro
              index="02"
              eyebrow="Experience"
              title="Where I've worked."
              subtitle="Full-stack platforms, teaching hundreds of students, and distributed-systems research at Stony Brook."
            />
          </Reveal>
          <ol className="relative flex flex-col gap-6 border-l border-border pl-6 sm:pl-10">
            {timeline.map((job, i) => (
              <li key={job.role + job.date} className="relative">
                <span className="absolute -left-[1.85rem] top-8 flex h-3 w-3 items-center justify-center sm:-left-[2.85rem]">
                  <span className="bg-gradient-accent h-3 w-3 rounded-full ring-4 ring-bg" />
                </span>
                <Reveal delay={i * 80}>
                  <Spotlight className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div>
                        <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                        <p className="mt-1 text-sm text-accent">{job.org}</p>
                      </div>
                      <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-ink-soft">
                        {job.date}
                      </span>
                    </div>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-[0.95rem] leading-6 text-ink-soft">
                          <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent/70" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  </Spotlight>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-8">
            <Spotlight className="flex flex-wrap items-center justify-between gap-4 p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-bg/40 text-accent">
                  <FiBookOpen size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">Stony Brook University</h3>
                  <p className="text-sm text-ink-soft">B.S. Computer Science · GPA 3.6</p>
                </div>
              </div>
              <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-ink-soft">
                2023 – 2027
              </span>
            </Spotlight>
          </Reveal>
        </section>

        {/* Skills */}
        <section id="skills" className="py-24 sm:py-32">
          <Reveal>
            <SectionIntro
              index="03"
              eyebrow="Toolbox"
              title="The stack behind the projects."
              subtitle="Everything here has been used in something above: shipped, demoed or graded."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, i) => (
              <Reveal key={group.category} delay={(i % 3) * 80}>
                <Spotlight className="h-full p-6">
                  <h3 className="font-display text-base font-semibold">{group.category}</h3>
                  <p className="mt-1 text-xs text-ink-faint">{group.blurb}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <SkillChip key={item.label} {...item} />
                    ))}
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Recognition */}
        <section id="recognition" className="py-24 sm:py-32">
          <Reveal>
            <SectionIntro index="04" eyebrow="Recognition" title="Publications & awards." />
          </Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {awards.map((a, i) => {
              const body = (
                <Spotlight className="flex h-full flex-col gap-4 p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono text-xs text-accent uppercase">
                      {a.kind === "Publication" ? <FiBookOpen size={13} /> : <FiAward size={13} />}
                      {a.kind}
                    </span>
                    <span className="font-mono text-xs text-ink-faint">{a.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">{a.title}</h3>
                  <p className="mt-auto text-sm text-ink-soft">{a.detail}</p>
                  {a.href && (
                    <span className="flex items-center gap-1 text-sm text-accent">
                      Read on arXiv <FiArrowUpRight size={14} />
                    </span>
                  )}
                </Spotlight>
              );
              return (
                <Reveal key={a.title} delay={i * 80} className={a.kind === "Publication" ? "md:col-span-1" : ""}>
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-24 pt-12 sm:pb-32">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-panel px-6 py-16 text-center sm:px-12 sm:py-24">
              <div className="bg-gradient-accent absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl" />
              <div className="bg-grid absolute inset-0" />
              <div className="relative flex flex-col items-center gap-6">
                <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">05 · Contact</p>
                <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
                  Let&apos;s build something <span className="text-gradient">real</span>.
                </h2>
                <p className="max-w-lg text-[1.02rem] leading-7 text-ink-soft">
                  I&apos;m looking for software and ML engineering roles. If your team ships products
                  that touch cameras, sensors, models or users, I&apos;d love to talk.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="bg-gradient-accent rounded-full px-7 py-3.5 font-display text-sm font-semibold text-accent-ink shadow-[0_10px_40px_-10px_var(--accent)] transition-transform hover:scale-[1.03]"
                  >
                    Email me
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-panel px-6 py-3.5 font-display text-sm font-medium text-ink transition-colors hover:border-accent/50"
                  >
                    <FiDownload size={14} /> Résumé
                  </a>
                </div>
                <CopyEmail email={contact.email} />
                <div className="flex items-center gap-5 text-sm text-ink-soft">
                  <a className="flex items-center gap-2 hover:text-accent" href={contact.github} target="_blank" rel="noopener noreferrer">
                    <SiGithub size={15} /> ajohn12151
                  </a>
                  <a className="flex items-center gap-2 hover:text-accent" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                    <FaLinkedin size={15} /> alanjohn-cs
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-8 font-mono text-xs text-ink-faint sm:px-8">
        <span>© 2026 {contact.name}</span>
        <span>Built with Next.js &amp; Tailwind · press ⌘K</span>
      </footer>
    </div>
  );
}
