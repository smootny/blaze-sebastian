"use client";

import { useEffect, useState } from "react";

const BASE = "/blaze-sebastian";

const LINKS = {
  linkedin: "https://www.linkedin.com/in/sebastian-b%C5%82a%C5%BCejewski/",
  github: "https://github.com/smootny/",
  x: "https://x.com/blazejewski_dev",
  cv: `${BASE}/assets/files/sebastian_blazejewski.pdf`,
};

type Project = {
  name: string;
  tagline: string;
  description: string;
  icon: string;
  screens: string[];
  tags: string[];
  appStore?: string;
  code: string;
  glow: string;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    name: "Training Tools",
    tagline: "Water, notes, diet & progress",
    description:
      "Stay on top of everyday workouts and habits: time your sets, track water intake, count calories, compare progress photos, write notes and save personal bests. Light/dark themes and EN/PL support included. Migrated from an earlier Angular/Ionic app to a fully native React Native build for better performance.",
    icon: `${BASE}/assets/icons/training-tools.png`,
    screens: Array.from({ length: 9 }, (_, i) => `${BASE}/assets/screens/tt-${String(i + 1).padStart(2, "0")}.webp`),
    tags: ["React Native", "TypeScript", "AsyncStorage", "Animated API"],
    appStore: "https://apps.apple.com/app/id6754339713",
    code: "https://github.com/smootny/TrainingTools",
    glow: "rgba(34, 197, 94, 0.28)",
    accent: "#22c55e",
  },
  {
    name: "Who Pays?!",
    tagline: "A fun decision-making game",
    description:
      "Splitting the bill when paying separately is impossible? Pick a theme, everyone places a finger on the screen and a random picker animation decides who pays. Built with React Native and Expo, with Lottie animations and a fully custom design.",
    icon: `${BASE}/assets/icons/who-pays.png`,
    screens: Array.from({ length: 7 }, (_, i) => `${BASE}/assets/screens/wp-${String(i + 1).padStart(2, "0")}.webp`),
    tags: ["React Native", "Expo", "TypeScript", "Lottie"],
    appStore: "", // TODO: paste the App Store link for Who Pays?!
    code: "https://github.com/smootny/WhoPays",
    glow: "rgba(255, 90, 95, 0.26)",
    accent: "#ff5a5f",
  },
];

const EXPERIENCE = [
  {
    role: "React Native Developer",
    company: "Efigence",
    period: "06/2025 - Present",
    project: "Riyad Bank · mobile banking app",
    points: [
      "Own frontend delivery of complex banking features, from acceptance criteria, BRDs, UI designs and API contracts to implementation plans, component structures and Redux state flows.",
      "Built AlFursan loyalty features: dynamic bonus banners, reward progress, card activation, membership journeys and a miles calculator with business-rule validation.",
      "Delivered a manual income-entry fallback and referral-code support for credit card applications: dynamic forms, document uploads, resumable drafts and CMS feature flags.",
      "Resolved SIT/UAT defects and production hotfixes across React Native components, Redux state, navigation flows and REST integrations.",
    ],
    tags: ["React Native", "TypeScript", "Redux", "REST APIs"],
  },
  {
    role: "Frontend Developer",
    company: "Atos / Eviden",
    period: "02/2021 - 06/2025",
    project: "Volkswagen Group · Recruitment Tracker",
    points: [
      "Volkswagen automotive infotainment app (~2.5 years): reusable Angular components and reactive data flows with NgRx and RxJS.",
      "Implemented multilingual support, Bluetooth connectivity and notification systems; adapted the UI to three screen sizes and wrote Jest tests.",
      "Internal HR recruitment tracker in Vue.js 2 and Vuex (~1.5 years): searchable dropdowns, drag-and-drop uploads and in-app file previews.",
    ],
    tags: ["Angular", "NgRx", "RxJS", "Vue.js 2", "Jest"],
  },
];

const DEVICON = `${BASE}/assets/stack`;
const STACK = [
  { name: "React Native", icon: `${DEVICON}/react-original.svg` },
  { name: "Expo", icon: `${DEVICON}/expo-original.svg`, invert: true },
  { name: "TypeScript", icon: `${DEVICON}/typescript-original.svg` },
  { name: "JavaScript", icon: `${DEVICON}/javascript-original.svg` },
  { name: "React Navigation", icon: `${DEVICON}/reactnavigation-original.svg` },
  { name: "Redux", icon: `${DEVICON}/redux-original.svg` },
  { name: "Angular", icon: `${DEVICON}/angular-original.svg` },
  { name: "NgRx", icon: `${DEVICON}/ngrx-original.svg` },
  { name: "RxJS", icon: `${DEVICON}/rxjs-original.svg` },
  { name: "Vue.js", icon: `${DEVICON}/vuejs-original.svg` },
  { name: "Jest", icon: `${DEVICON}/jest-plain.svg` },
  { name: "Xcode", icon: `${DEVICON}/xcode-original.svg` },
  { name: "Android Studio", icon: `${DEVICON}/androidstudio-original.svg` },
  { name: "Git", icon: `${DEVICON}/git-original.svg` },
  { name: "GitLab", icon: `${DEVICON}/gitlab-original.svg` },
];

function ScreenMarquee({ images, name, glow, reverse }: { images: string[]; name: string; glow: string; reverse?: boolean }) {
  const loop = [...images, ...images];
  return (
    <div className="marquee-mask relative w-full overflow-hidden py-6">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: glow }}
      />
      <ul
        className="screens-track relative flex w-max gap-5"
        style={{ animationDuration: `${images.length * 4.5}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {loop.map((src, k) => (
          <li key={k} aria-hidden={k >= images.length} className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={k < images.length ? `${name} App Store screenshot ${k + 1}` : ""}
              loading="lazy"
              className="aspect-[1290/2796] w-[160px] rounded-[22px] object-cover shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10 sm:w-[185px]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function XIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

function AppleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.37 12.73c-.03-2.6 2.13-3.86 2.22-3.92-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.82 0-2.07-.92-3.4-.89-1.75.03-3.36 1.02-4.26 2.58-1.82 3.15-.46 7.82 1.3 10.38.87 1.25 1.9 2.65 3.25 2.6 1.31-.05 1.8-.84 3.38-.84 1.58 0 2.02.84 3.4.82 1.4-.03 2.29-1.27 3.15-2.53.99-1.45 1.4-2.86 1.42-2.93-.03-.01-2.73-1.05-2.77-4.17ZM13.78 5.1c.72-.87 1.2-2.08 1.07-3.29-1.04.04-2.29.69-3.03 1.56-.67.77-1.25 2-1.09 3.19 1.15.09 2.33-.59 3.05-1.46Z" />
    </svg>
  );
}

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div id="top" className="relative overflow-x-hidden">
      {/* NAV */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${scrolled || menuOpen ? "nav-glass" : "border border-transparent"}`}>
          <div className="flex items-center gap-8">
            <a href="#top" aria-label="Sebastian Błażejewski home" className="block h-10 w-10 transition-transform hover:-rotate-6 hover:scale-110">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/assets/icons/avatar.png`} alt="Sebastian Błażejewski avatar" className="h-10 w-10 object-contain" />
            </a>
            <ul className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
              <li><a className="hover:text-white" href="#projects">Projects</a></li>
              <li><a className="hover:text-white" href="#experience">Experience</a></li>
              <li><a className="hover:text-white" href="#stack">Stack</a></li>
              <li><a className="hover:text-white" href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="flex items-center gap-4">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-zinc-300 hover:text-white">
              <GithubIcon />
            </a>
            <a href={LINKS.cv} download className="btn-ghost rounded-full px-4 py-1.5 text-sm font-medium">
              Resume
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
            >
              <span className={`h-0.5 w-5 rounded bg-white transition ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`h-0.5 w-5 rounded bg-white transition ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="nav-glass mx-auto mt-2 max-w-6xl rounded-2xl p-2 md:hidden">
            {[
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Stack", "#stack"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-base text-zinc-200 hover:bg-white/5"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section className="hero relative flex min-h-screen items-center overflow-hidden">
          <div className="cobalt" aria-hidden="true">
            <span className="orb orb-1" />
            <span className="orb orb-2" />
            <span className="orb orb-3" />
            <div className="horizon">
              <div className="horizon-shine" />
            </div>
            <div className="grid-lines" />
          </div>
          <div className="hero-fade" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32">
            <span className="pill inline-block rounded-full px-3 py-1 text-[13px] font-medium uppercase tracking-[0.12em] text-zinc-200">
              React Native Developer
            </span>
            <h1 className="mt-5 max-w-xl text-5xl font-bold leading-[1.08] tracking-[-0.03em] md:text-[64px]">
              Hi, I am Sebastian Błażejewski
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-snug text-zinc-300">
              5+ years building web and mobile apps. Today I deliver mobile banking features in React Native
              and ship my own apps to the App Store.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-primary rounded-full px-7 py-3 font-semibold">
                Work with me
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost rounded-full px-7 py-3 font-semibold">
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="reveal mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-2">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">From idea to the App Store</h2>
            <p className="text-lg leading-relaxed text-zinc-400">
              I started on the web with Angular and Vue, then moved to mobile and fell in love with React Native.
              I like owning a feature end to end: from business requirements and solution design to implementation,
              API integration and debugging. In my free time I build apps that solve my own everyday problems and take
              them all the way to the App Store. Outside of code I&apos;m into graffiti, e-sports and AI.
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20">
          <div className="reveal mb-12">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Shipped to the App Store</h2>
            <p className="mt-3 text-zinc-400">Side projects I actually build, maintain and use.</p>
          </div>

          <div className="space-y-10">
            {PROJECTS.map((p, i) => (
              <article key={p.name} className="reveal card grid items-center gap-8 overflow-hidden rounded-3xl p-6 sm:p-8 md:grid-cols-[1fr_1.25fr] md:p-12">
                <div className={`min-w-0 ${i % 2 ? "md:order-2" : ""}`}>
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.icon} alt={`${p.name} app icon`} className="h-16 w-16 rounded-2xl shadow-lg" />
                    <div>
                      <h3 className="text-2xl font-bold">{p.name}</h3>
                      <p className="text-sm text-zinc-400">{p.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-6 leading-relaxed text-zinc-300">{p.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="pill rounded-full px-3 py-1 text-xs font-medium text-zinc-300">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      {...(p.appStore ? { href: p.appStore, target: "_blank", rel: "noopener noreferrer" } : { "aria-disabled": true })}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
                    >
                      <AppleIcon /> App Store
                    </a>
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
                      <GithubIcon className="h-4 w-4" /> Source code
                    </a>
                  </div>
                </div>
                <div className={`-mx-6 min-w-0 sm:-mx-8 md:mx-0 ${i % 2 ? "md:order-1" : ""}`}>
                  <ScreenMarquee images={p.screens} name={p.name} glow={p.glow} reverse={i % 2 === 1} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20">
          <h2 className="reveal text-3xl font-bold tracking-tight md:text-4xl">Experience</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EXPERIENCE.map((e) => (
              <div key={e.company} className="reveal card flex flex-col rounded-3xl p-6 sm:p-8">
                <p className="text-sm text-zinc-500">{e.period}</p>
                <h3 className="mt-2 text-xl font-semibold">{e.role}</h3>
                <p className="text-zinc-300">{e.company}</p>
                <p className="mt-1 text-sm" style={{ color: "var(--accent-soft)" }}>{e.project}</p>
                <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-zinc-400">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2 pt-1">
                  {e.tags.map((t) => (
                    <li key={t} className="pill rounded-full px-3 py-1 text-xs font-medium text-zinc-300">{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* STACK MARQUEE */}
        <section id="stack" className="scroll-mt-28 py-14 md:py-20">
          <div className="reveal mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">My stack</h2>
            <p className="mt-3 text-zinc-400">Tools I use every day to ship fast and reliable apps.</p>
          </div>
          <div className="marquee-mask mt-12 overflow-hidden">
            <ul className="marquee">
              {[...STACK, ...STACK].map((s, i) => (
                <li key={i} className="mx-8 flex items-center gap-3 whitespace-nowrap text-lg font-medium text-zinc-400" aria-hidden={i >= STACK.length}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" className={`h-9 w-9 ${s.invert ? "invert" : ""}`} />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20">
          <div className="reveal card flex flex-col items-start justify-between gap-8 rounded-3xl p-6 sm:p-10 md:flex-row md:items-center md:p-12">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Get in touch</h2>
              <p className="mt-3 max-w-xl text-zinc-400">
                Open to new React Native roles, remote or in Wrocław. Grab my resume or drop me a message on LinkedIn.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={LINKS.cv} download className="btn-primary rounded-full px-7 py-3 font-semibold">
                Download CV
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost rounded-full px-7 py-3 font-semibold">
                Message me
              </a>
            </div>
          </div>
        </section>

        {/* FOLLOW */}
        <section className="reveal mx-auto max-w-6xl px-6 pb-24 pt-8 text-center">
          <h2 className="text-2xl font-bold">Follow me on</h2>
          <div className="mt-8 flex justify-center gap-5">
            {[
              { href: LINKS.github, label: "GitHub", Icon: GithubIcon },
              { href: LINKS.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
              { href: LINKS.x, label: "X", Icon: XIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="card flex h-24 w-24 items-center justify-center rounded-2xl text-zinc-200 transition hover:-translate-y-1 hover:text-white"
              >
                <Icon className="h-8 w-8" />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-8 text-sm text-zinc-500 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Sebastian Błażejewski. All rights reserved.</p>
          <p>Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
