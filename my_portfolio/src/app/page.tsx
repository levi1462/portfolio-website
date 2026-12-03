import { ArrowRight, ArrowUpRight, ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import { Nav } from "./components/Nav";
import { CopyEmail } from "./components/CopyEmail";
import { ApiCard } from "./components/ApiCard";
import { CountUp, RailDot, Reveal, Spotlight, TimelineRail } from "./components/motion";
import {
  certificate,
  education,
  experience,
  marquee,
  profile,
  sideProjects,
  skills,
  stats,
  work,
  type Role,
  type Work,
} from "./data";

export default function Home() {
  return (
    <div className="relative isolate">
      <HeroBackdrop />
      <Nav />
      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <Hero />
        <TechMarquee />
        <Experience />
        <SelectedWork />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- shared bits ---------- */

function SectionHeading({ index, title, id }: { index: string; title: string; id: string }) {
  return (
    <Reveal className="mb-10 border-t border-line pt-6 sm:mb-14">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-accent">{index}</span>
        <h2 id={`${id}-heading`} className="font-serif text-4xl tracking-tight sm:text-5xl">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md bg-ink/[0.045] px-2 py-0.5 font-mono text-[11px] leading-5 text-muted dark:bg-ink/[0.07]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-5 leading-relaxed text-ink/85 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-muted/60"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm text-accent underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

/* ---------- hero ---------- */

function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60rem] overflow-hidden">
      <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-48 left-[5%] h-[34rem] w-[34rem] animate-drift rounded-full bg-accent/25 blur-[120px] dark:bg-accent/20" />
      <div className="absolute -top-24 right-[0%] h-[30rem] w-[30rem] animate-drift-slow rounded-full bg-accent-2/25 blur-[120px] dark:bg-accent-2/15" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="pb-16 pt-14 sm:pb-20 sm:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <div className="flex animate-rise flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs text-ink/80 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to new roles
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {profile.location}
            </span>
          </div>
          <h1
            className="mt-6 animate-rise font-serif text-[3.25rem] leading-[1] tracking-tight sm:text-7xl"
            style={{ animationDelay: "60ms" }}
          >
            Levi Mickelson
          </h1>
          <p
            className="mt-3 animate-rise font-mono text-sm uppercase tracking-[0.14em] text-muted"
            style={{ animationDelay: "100ms" }}
          >
            {profile.title}
          </p>
          <p
            className="mt-7 max-w-xl animate-rise text-xl leading-snug text-ink/85 sm:text-[1.4rem]"
            style={{ animationDelay: "140ms" }}
          >
            I build products end to end, from database schema and APIs to web and mobile UI. Most
            of my recent work is in <span className="text-gradient">payments</span>,{" "}
            <span className="text-gradient">third-party integrations</span> and the{" "}
            <span className="text-gradient">APIs</span> that tie systems together.
          </p>
          <p
            className="mt-5 max-w-xl animate-rise leading-relaxed text-muted"
            style={{ animationDelay: "200ms" }}
          >
            I currently lead development across five connected products at Golf PDI / Junior Golf
            Hub. Before that, I helped move 80,000+ credit-union members onto a new digital banking
            platform at CFCU.
          </p>

          <div
            className="mt-9 flex animate-rise flex-wrap items-center gap-3"
            style={{ animationDelay: "260ms" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-5 py-2.5 text-sm font-medium backdrop-blur transition-all hover:-translate-y-0.5 hover:border-ink/40"
            >
              View résumé
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="ml-1 flex items-center gap-1">
              <IconLink href={profile.github} label="GitHub">
                <Github className="h-[18px] w-[18px]" />
              </IconLink>
              <IconLink href={profile.linkedin} label="LinkedIn">
                <Linkedin className="h-[18px] w-[18px]" />
              </IconLink>
            </div>
          </div>
        </div>

        <div className="animate-rise" style={{ animationDelay: "320ms" }}>
          <ApiCard />
        </div>
      </div>

      <dl
        className="mt-16 grid animate-rise grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-20 md:grid-cols-4"
        style={{ animationDelay: "400ms" }}
      >
        {stats.map((s) => (
          <div key={s.label} className="bg-bg/90 p-5 backdrop-blur sm:p-6">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-serif text-3xl tracking-tight sm:text-4xl">
                <CountUp value={s.value} />
              </span>
              <span className="mt-1 block text-sm leading-snug text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"
    >
      {children}
    </a>
  );
}

function TechMarquee() {
  return (
    <div
      aria-label={`Technologies I work with: ${marquee.join(", ")}`}
      role="img"
      className="group relative mb-24 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] sm:mb-32"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[...marquee, ...marquee].map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-8 whitespace-nowrap pr-8 font-mono text-sm text-muted"
          >
            {t}
            <span className="text-[10px] text-accent/60">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- experience ---------- */

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="pb-24 sm:pb-32">
      <SectionHeading index="01" title="Experience" id="experience" />
      <TimelineRail>
        <div className="space-y-20">
          {experience.map((c) => (
            <article
              key={c.company}
              className="relative grid gap-6 md:grid-cols-[200px_1fr] md:gap-10"
            >
              <RailDot />
              <Reveal className="md:sticky md:top-24 md:self-start">
                <h3 className="font-medium leading-snug">{c.company}</h3>
                <p className="mt-1 text-sm text-muted">{c.location}</p>
              </Reveal>
              <div className="space-y-12">
                {c.roles.map((r) => (
                  <Reveal key={r.title + r.dates}>
                    <RoleBlock role={r} />
                  </Reveal>
                ))}
              </div>
            </article>
          ))}
        </div>
      </TimelineRail>
    </section>
  );
}

function RoleBlock({ role }: { role: Role }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="font-serif text-xl tracking-tight sm:text-2xl">{role.title}</h4>
        <span className="font-mono text-xs text-muted">{role.dates}</span>
      </div>
      <div className="mt-5">
        <Bullets items={role.highlights} />
      </div>
      {role.more && role.more.length > 0 && (
        <details className="group mt-4">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm text-accent [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">More detail</span>
            <span className="hidden group-open:inline">Less detail</span>
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-4">
            <Bullets items={role.more} />
          </div>
        </details>
      )}
      {role.stack && (
        <div className="mt-5">
          <Chips items={role.stack} />
        </div>
      )}
    </div>
  );
}

/* ---------- selected work ---------- */

function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="pb-24 sm:pb-32">
      <SectionHeading index="02" title="Selected work" id="work" />
      <div className="grid gap-4 md:grid-cols-2">
        {work.map((w, i) => (
          <Reveal
            key={w.title}
            delay={w.featured ? 0 : (i % 2) * 0.1}
            className={w.featured ? "md:col-span-2" : ""}
          >
            <WorkCard work={w} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="mb-2 mt-20 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          Projects &amp; coursework
        </h3>
      </Reveal>
      <ul className="divide-y divide-line border-y border-line">
        {sideProjects.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={i * 0.06}
            y={16}
            className="grid gap-3 py-6 md:grid-cols-[220px_1fr] md:gap-10"
          >
            <div className="flex items-baseline justify-between gap-4 md:block">
              <p className="font-medium">{p.title}</p>
              <p className="font-mono text-xs text-muted md:mt-1">{p.when}</p>
            </div>
            <div className="space-y-3">
              <p className="leading-relaxed text-ink/85">{p.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Chips items={p.stack} />
                {p.link && <ExternalLink href={p.link.href}>{p.link.label}</ExternalLink>}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function WorkCard({ work: w }: { work: Work }) {
  return (
    <Spotlight className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/[0.07] sm:p-8">
      {w.featured && (
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-accent/20 to-accent-2/20 blur-3xl"
        />
      )}
      <p className="relative font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        {w.context}
      </p>
      <div
        className={`relative ${w.featured ? "mt-3 md:grid md:grid-cols-[1fr_1.15fr] md:gap-10" : "mt-3"}`}
      >
        <div>
          <h3 className="font-serif text-2xl tracking-tight sm:text-[1.75rem]">{w.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{w.summary}</p>
        </div>
        <div className={w.featured ? "mt-6 md:mt-1" : "mt-6"}>
          <Bullets items={w.points} />
        </div>
      </div>
      <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
        <Chips items={w.stack} />
        {w.link && <ExternalLink href={w.link.href}>{w.link.label}</ExternalLink>}
      </div>
    </Spotlight>
  );
}

/* ---------- skills & education ---------- */

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="pb-24 sm:pb-32">
      <SectionHeading index="03" title="Skills & education" id="skills" />
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((s, i) => (
          <Reveal
            key={s.group}
            delay={i * 0.05}
            y={14}
            className="grid gap-2 py-4 md:grid-cols-[220px_1fr] md:gap-10"
          >
            <dt className="text-sm text-muted">{s.group}</dt>
            <dd className="leading-relaxed">{s.items.join(" · ")}</dd>
          </Reveal>
        ))}
      </dl>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal>
          <Spotlight className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Education</p>
            <h3 className="mt-3 font-serif text-xl tracking-tight">{education.school}</h3>
            <p className="mt-1 text-sm text-muted">{education.college}</p>
            <p className="mt-4">
              {education.degree} <span className="text-muted">· {education.date}</span>
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              {education.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Spotlight>
        </Reveal>
        <Reveal delay={0.1}>
          <Spotlight className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Certification
            </p>
            <h3 className="mt-3 font-serif text-xl tracking-tight">{certificate.name}</h3>
            <p className="mt-4 text-sm text-muted">
              {certificate.issuer} · {certificate.date}
            </p>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="pb-24 sm:pb-32">
      <SectionHeading index="04" title="Contact" id="contact" />
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-12 text-bg sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -right-20 -top-32 h-80 w-80 animate-drift rounded-full bg-accent/50 blur-[100px]" />
            <div className="absolute -bottom-40 right-1/3 h-72 w-72 animate-drift-slow rounded-full bg-accent-2/40 blur-[100px]" />
          </div>
          <p className="max-w-xl font-serif text-3xl leading-tight tracking-tight sm:text-5xl">
            I&apos;m open to new full-stack and backend roles.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-bg/70">
            Email is the best way to reach me, and I&apos;m happy to talk through any of the work
            above.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-bg px-5 py-2.5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>
            <div className="[&_button:hover]:border-bg/60 [&_button:hover]:text-bg [&_button]:border-bg/25 [&_button]:text-bg/80 [&_svg]:text-current">
              <CopyEmail email={profile.email} />
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-bg/15 pt-6 text-sm">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-bg/80 hover:text-bg"
            >
              <Linkedin className="h-4 w-4" /> {profile.linkedinLabel}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-bg/80 hover:text-bg"
            >
              <Github className="h-4 w-4" /> {profile.githubLabel}
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-bg/80 hover:text-bg"
            >
              <ArrowUpRight className="h-4 w-4" /> Résumé (PDF)
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-5 py-8 text-sm text-muted sm:px-8">
        <p>© {new Date().getFullYear()} Levi Mickelson</p>
        <p>Built with Next.js &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
