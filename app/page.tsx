import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiC, SiClaude, SiClaudecode, SiCplusplus, SiCursor, SiDocker, SiElevenlabs, SiEspressif, SiExpo, SiFastapi, SiFlask,
  SiGit, SiGithubactions, SiGithubcopilot, SiGnubash, SiGooglegemini, SiJavascript, SiLinux, SiMediapipe,
  SiNextdotjs, SiNodedotjs, SiOnnx, SiOpencv, SiPostgresql, SiPython, SiPytorch, SiReact, SiRedis, SiRust,
  SiScikitlearn, SiSnowflake, SiSqlite, SiSupabase, SiTailwindcss, SiTauri, SiTensorflow, SiTypescript, SiWindsurf,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import { TbSql } from "react-icons/tb";
import Gallery from "./components/gallery";
import PipelineDiagram from "./components/pipeline-diagram";
import { awards, contact, nav, projects, stats, timeline, type Media, type Project } from "./data";

type Skill = [label: string, icon?: IconType];

const skills: { category: string; items: Skill[] }[] = [
  {
    category: "Languages",
    items: [["Python", SiPython], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["Java", FaJava], ["C", SiC], ["C++", SiCplusplus], ["Rust", SiRust], ["SQL", TbSql]],
  },
  {
    category: "AI and ML",
    items: [
      ["PyTorch", SiPytorch], ["TensorFlow", SiTensorflow], ["ONNX Runtime", SiOnnx], ["OpenCV", SiOpencv], ["MediaPipe", SiMediapipe],
      ["Scikit-learn", SiScikitlearn], ["Claude API", SiClaude], ["OpenAI API", RiOpenaiFill], ["Gemini API", SiGooglegemini],
    ],
  },
  {
    category: "Apps and backend",
    items: [
      ["React", SiReact], ["Next.js", SiNextdotjs], ["React Native / Expo", SiExpo], ["Tauri", SiTauri],
      ["FastAPI", SiFastapi], ["Flask", SiFlask], ["Node.js", SiNodedotjs], ["Tailwind CSS", SiTailwindcss],
    ],
  },
  {
    category: "Data and cloud",
    items: [["PostgreSQL", SiPostgresql], ["Supabase", SiSupabase], ["SQLite", SiSqlite], ["Redis", SiRedis], ["Snowflake", SiSnowflake], ["AWS", FaAws], ["Docker", SiDocker]],
  },
  {
    category: "Tools and hardware",
    items: [["Git", SiGit], ["GitHub Actions", SiGithubactions], ["Linux", SiLinux], ["Bash", SiGnubash], ["ESP32 and embedded C", SiEspressif], ["ElevenLabs", SiElevenlabs]],
  },
  {
    category: "AI coding tools",
    items: [["Claude Code", SiClaudecode], ["Cursor", SiCursor], ["GitHub Copilot", SiGithubcopilot], ["OpenAI Codex", RiOpenaiFill], ["Windsurf", SiWindsurf]],
  },
];

/* ---------- pieces ---------- */

function Rail({ children }: { children: React.ReactNode }) {
  return <div className="text-[15px] leading-6 text-mute md:col-span-3">{children}</div>;
}

function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="wrap pt-20 sm:pt-28">
      <div className="grid grid-cols-1 gap-6 border-t-[3px] border-ink pt-5 md:grid-cols-12 md:gap-8">
        <h2 className="wide text-[15px] font-bold md:col-span-3">{label}</h2>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}

function Button({
  href,
  children,
  solid,
}: {
  href: string;
  children: React.ReactNode;
  solid?: boolean;
}) {
  const ext = href.startsWith("http") || href.endsWith(".pdf");
  return (
    <a
      href={href}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center gap-2 px-5 text-[15px] font-semibold transition-colors ${
        solid
          ? "bg-red text-white hover:bg-red-ink"
          : "border border-rule text-ink hover:border-ink"
      }`}
    >
      {children}
      {ext && <span aria-hidden="true">↗</span>}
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
          <div className={`relative overflow-hidden bg-black ${media.aspect ?? "aspect-video"}`}>
            <video
              src={media.src}
              poster={media.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`${name}: ${media.caption}`}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="text-sm text-mute">{media.caption}</figcaption>
        </figure>
      );
    case "youtube":
      return (
        <figure className="flex flex-col gap-3">
          <a
            href={`https://www.youtube.com/watch?v=${media.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex aspect-video items-center justify-center overflow-hidden bg-bg-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.youtube.com/vi/${media.id}/hqdefault.jpg`}
              alt={`${name} demo video`}
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="relative flex h-16 w-16 items-center justify-center bg-red text-white transition-transform group-hover:scale-105">
              <svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true">
                <path d="M2 1 L19 11 L2 21 Z" fill="currentColor" />
              </svg>
              <span className="sr-only">Play the demo on YouTube</span>
            </span>
          </a>
          <figcaption className="text-sm text-mute">{media.caption}</figcaption>
        </figure>
      );
    case "image":
      return (
        <figure className="flex flex-col gap-3">
          <div className={`relative overflow-hidden bg-bg-2 ${media.aspect ?? "aspect-video"}`}>
            <Image src={media.src} alt={media.alt} fill sizes="(min-width: 1240px) 900px, 92vw" className="object-cover object-top" />
          </div>
          <figcaption className="text-sm text-mute">{media.caption}</figcaption>
        </figure>
      );
  }
}

function ProjectRow({ p, first }: { p: Project; first: boolean }) {
  return (
    <article
      id={p.slug}
      className={`grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8 ${first ? "" : "mt-20 border-t border-rule pt-8 sm:mt-28"}`}
    >
      <Rail>
        <p className="display text-[44px] text-rule md:text-[56px]">{p.year.slice(0, 4)}</p>
        <p className="mt-4">{p.context}</p>
        {p.badge && <p className="mt-2 font-semibold text-red-ink">{p.badge}</p>}
      </Rail>

      <div className="flex flex-col gap-8 md:col-span-9">
        <header>
          <h3 className="display text-[40px] sm:text-[56px]">{p.name}</h3>
          <p className="mt-3 max-w-[40ch] text-[21px] leading-snug text-mute">{p.tagline}</p>
        </header>

        <ProjectMedia media={p.media} name={p.name} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="flex flex-col gap-6">
            <p className="max-w-[62ch] text-[18px] leading-relaxed">{p.summary}</p>
            <ul className="flex max-w-[62ch] flex-col gap-3 text-mute">
              {p.highlights.map((h) => (
                <li key={h} className="grid grid-cols-[18px_minmax(0,1fr)]">
                  <span aria-hidden="true" className="mt-[11px] h-[5px] w-[5px] bg-red" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            {p.links.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {p.links.map((l) => (
                  <Button key={l.href} href={l.href} solid={l.primary}>
                    {l.label}
                  </Button>
                ))}
              </div>
            )}
          </div>

          <aside className="flex flex-col">
            <dl className="grid grid-cols-2 lg:grid-cols-1">
              {p.metrics.map((m) => (
                <div key={m.label} className="border-t border-rule py-3 pr-3">
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="wide text-[26px] font-extrabold leading-tight">{m.value}</dd>
                  <dd className="text-sm text-mute">{m.label}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-rule pt-3 text-sm leading-6 text-mute">{p.stack.join(", ")}</p>
          </aside>
        </div>

        {p.diagram && <PipelineDiagram />}
      </div>
    </article>
  );
}

/* ---------- page ---------- */

export default function Home() {
  return (
    <>
      <div className="h-2 bg-red" />

      <header className="sticky top-0 z-50 border-b border-rule bg-bg/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#top" className="wide text-[17px] font-extrabold">
            Alan John
          </a>
          <nav className="flex items-center gap-6 text-[15px]">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hidden text-mute transition-colors hover:text-ink sm:inline">
                {n.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center bg-red px-4 font-semibold text-white transition-colors hover:bg-red-ink"
            >
              Résumé
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="wrap pt-12 sm:pt-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="flex flex-col md:col-span-7">
              <p className="text-[17px] text-mute">Software and ML engineer · Long Island, NY</p>
              <h1 className="display mt-6 text-[clamp(64px,12vw,176px)]">
                Alan
                <br />
                John
              </h1>
              <p className="mt-8 max-w-[34ch] text-[clamp(20px,2.1vw,26px)] leading-snug">
                I&apos;m finishing a CS degree at Stony Brook University. Most of what I build works
                with cameras, sensors or speech, and I like taking a hackathon idea all the way to
                something people can install.
              </p>
              <p className="mt-5 text-[17px] text-mute">
                Open to software and ML engineering roles.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href="#work" solid>
                  See the work
                </Button>
                <a href={`mailto:${contact.email}`} className="link">
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-2">
                <Image
                  src="/IMG_0616.jpeg"
                  alt="Portrait of Alan John"
                  fill
                  sizes="(min-width: 1240px) 480px, (min-width: 768px) 40vw, 92vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="mt-3 flex gap-5 text-[15px]">
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="link">
                  GitHub
                </a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 border-t border-rule sm:mt-20 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`border-rule py-6 pr-4 ${i % 2 === 1 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:pl-6" : ""} ${
                  i % 2 === 1 ? "border-l" : ""
                } ${i < 2 ? "border-b lg:border-b-0" : ""}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="display text-[clamp(44px,6vw,72px)]">{s.value}</dd>
                <dd className="mt-2 text-[15px] text-mute">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Work */}
        <Section id="work" label="Selected work">
          <p className="max-w-[40ch] text-[clamp(22px,2.4vw,30px)] leading-snug">
            Five projects, most with a demo or a download you can try.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {projects.map((p) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="text-mute transition-colors hover:text-ink">
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <div className="wrap mt-14">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} first={i === 0} />
          ))}
        </div>

        {/* Experience */}
        <Section id="experience" label="Experience">
          <ol className="flex flex-col">
            {timeline.map((job, i) => (
              <li
                key={job.role + job.date}
                className={`grid grid-cols-1 gap-2 py-6 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8 ${i ? "border-t border-rule" : "pt-0"}`}
              >
                <p className="text-[15px] text-mute">{job.date}</p>
                <div>
                  <h3 className="wide text-[24px] font-extrabold leading-tight">{job.role}</h3>
                  <p className="mt-1 text-mute">{job.org}</p>
                  <ul className="mt-4 flex max-w-[64ch] flex-col gap-2">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            <li className="grid grid-cols-1 gap-2 border-t border-rule py-6 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8">
              <p className="text-[15px] text-mute">2023 – 2027</p>
              <div>
                <h3 className="wide text-[24px] font-extrabold leading-tight">B.S. Computer Science</h3>
                <p className="mt-1 text-mute">Stony Brook University · GPA 3.6</p>
              </div>
            </li>
          </ol>
        </Section>

        {/* Skills */}
        <Section id="skills" label="Skills">
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 lg:grid-cols-3">
            {skills.map((g) => (
              <div key={g.category} className="border-t border-rule pt-3">
                <h3 className="font-bold">{g.category}</h3>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {g.items.map(([label, Icon]) => (
                    <li key={label} className="flex items-center gap-2.5 text-mute sm:gap-3">
                      <span aria-hidden className="grid size-5 shrink-0 place-items-center text-ink">
                        {Icon ? <Icon className="size-[18px]" /> : null}
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Recognition */}
        <Section id="recognition" label="Publications and awards">
          <ol className="flex flex-col">
            {awards.map((a, i) => (
              <li
                key={a.title}
                className={`grid grid-cols-1 gap-2 py-6 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8 ${i ? "border-t border-rule" : "pt-0"}`}
              >
                <p className="text-[15px] text-mute">
                  {a.date} · {a.kind}
                </p>
                <div>
                  <h3 className="max-w-[48ch] text-[20px] font-bold leading-snug">
                    {a.href ? (
                      <a href={a.href} target="_blank" rel="noopener noreferrer" className="link">
                        {a.title}
                      </a>
                    ) : (
                      a.title
                    )}
                  </h3>
                  <p className="mt-1 text-mute">{a.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* Contact */}
        <section id="contact" className="mt-24 bg-red text-white sm:mt-32">
          <div className="wrap py-16 sm:py-24">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <p className="wide text-[15px] font-bold md:col-span-3">Contact</p>
              <div className="md:col-span-9">
                <h2 className="display text-[clamp(44px,7vw,96px)]">Hiring for software or ML?</h2>
                <p className="mt-6 max-w-[46ch] text-[20px] leading-snug">
                  Email is the fastest way to reach me. My résumé has the full details.
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="wide mt-10 inline-block break-all text-[clamp(24px,3.6vw,44px)] font-extrabold underline decoration-white/40 decoration-[3px] underline-offset-8 transition-colors hover:decoration-white"
                >
                  {contact.email}
                </a>
                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[17px] font-semibold">
                  {[
                    { href: "/resume.pdf", label: "Résumé (PDF)" },
                    { href: contact.github, label: "GitHub" },
                    { href: contact.linkedin, label: "LinkedIn" },
                  ].map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/40 decoration-2 underline-offset-4 hover:decoration-white"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap flex flex-wrap justify-between gap-3 py-8 text-sm text-mute">
        <span>© 2026 {contact.name}</span>
        <span>Long Island, NY</span>
      </footer>
    </>
  );
}
