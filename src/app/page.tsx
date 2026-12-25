import { Header } from "../components/header";
import { ScrollReveal } from "../components/scroll-reveal";

const container = "mx-auto w-full max-w-[1320px] px-6 min-[1000px]:px-8";
const kicker = "text-[12px] font-bold uppercase tracking-[.08em] text-orange";
const heading = "font-display font-bold leading-[1.02] tracking-[-.045em]";
const button = "inline-flex min-h-11 items-center justify-center gap-3 px-5 text-[12px] font-semibold transition-colors";
const darkButton = `${button} bg-[#1d1d1b] text-white hover:bg-orange`;

const projects = [
  {
    image: "/assets/software.jpg",
    alt: "Laptop displaying software code",
    category: "Software Systems",
    title: "Novend POS",
    description: "Offline-first POS for retail businesses, inventory and multi-branch management.",
    tags: ["Next.js", "Convex", "Dexie"],
  },
  {
    image: "/assets/wearable.jpg",
    alt: "Smartwatch with a dark screen",
    category: "Health Tech",
    title: "Vital-Go",
    description: "Health technology solution with wearable integrations.",
    tags: ["IoT", "HealthTech", "APIs"],
  },
  {
    image: "/assets/telecom-reference.jpg",
    alt: "Telecommunications towers under a blue sky",
    category: "Telecom",
    title: "NetisTrackGh",
    description: "Telecom power monitoring and field engineering support.",
    tags: ["PWA", "Firebase", "Monitoring"],
  },
];

const expertise = [
  { icon: "code", title: "Software Engineering", text: "Web apps, APIs, SaaS solutions." },
  { icon: "chip", title: "Embedded Systems", text: "Microcontrollers, firmware, electronics." },
  { icon: "antenna", title: "IoT & Connectivity", text: "Connected devices, smart systems." },
  { icon: "bolt", title: "Electrical Engineering", text: "Power systems, field engineering." },
] as const;

const experience = [
  { date: "2023 – Present", company: "KeKaN Technologies", role: "Systems Designer", detail: "Engineering and technology collaboration across industrial systems." },
  { date: "2025", company: "Netis Ghana", role: "Field Engineer", detail: "Telecom power infrastructure and maintenance." },
  { date: "2025", company: "Vital-Go", role: "Co-Founder & CTO", detail: "Health technology and product development." },
];

const insights = [
  { image: "/assets/code.jpg", alt: "Code displayed on a computer screen", date: "Dec 31, 2024", title: "Building systems that work offline.", category: "Software Engineering", duration: "8 min read" },
  { image: "/assets/electronics.jpg", alt: "Electronic circuit board", date: "Dec 15, 2024", title: "Connecting microcontrollers for smart solutions.", category: "Embedded Systems", duration: "6 min read" },
  { image: "/assets/telecom-reference.jpg", alt: "Telecommunications towers", date: "Dec 02, 2024", title: "Lessons from telecom power infrastructure.", category: "Engineering", duration: "7 min read" },
];

function ExpertiseIcon({ name }: { name: (typeof expertise)[number]["icon"] }) {
  const common = { width: 52, height: 52, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "code") return <svg {...common}><path d="m16 10-13 14 13 14M32 10l13 14-13 14M28 5 20 43" /></svg>;
  if (name === "chip") return <svg {...common}><rect x="10" y="10" width="28" height="28" rx="3" /><rect x="15" y="15" width="18" height="18" rx="1" /><rect x="19" y="19" width="10" height="10" /><path d="M15 4v6m6-6v6m6-6v6m6-6v6M15 38v6m6-6v6m6-6v6m6-6v6M4 15h6m-6 6h6m-6 6h6m-6 6h6m28-18h6m-6 6h6m-6 6h6m-6 6h6" /></svg>;
  if (name === "antenna") return <svg {...common}><circle cx="24" cy="16" r="3" /><path d="M22 19 14 43m12-24 8 24M18 32h12M16 9a11 11 0 0 0 0 14M32 9a11 11 0 0 1 0 14M11 5a17 17 0 0 0 0 22M37 5a17 17 0 0 1 0 22" /></svg>;
  return <svg {...common} className="text-orange"><path d="M27 3 10 26h13l-2 19 17-25H25l2-17Z" fill="currentColor" stroke="none" /></svg>;
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className={kicker}><span className="mr-3">{number} <span className="ml-1">—</span></span>{children}</p>;
}

export default function Home() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <main>
        <section id="about" className="relative">
          <div className="relative min-[1100px]:before:absolute min-[1100px]:before:top-[-68px] min-[1100px]:before:right-0 min-[1100px]:before:bottom-0 min-[1100px]:before:w-1/4 min-[1100px]:before:bg-[#b95d29]">
          <div className="relative mx-auto max-w-[1440px] min-[1100px]:min-h-[432px]">
            <div className="hero-enter relative z-10 mx-auto max-w-[1440px] px-6 pt-12 pb-10 min-[1100px]:px-[5.7%] min-[1100px]:pt-[60px] min-[1100px]:pb-8">
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.08em] min-[1100px]:text-[13px]">
                Software &amp; Embedded Systems Engineer
                <span aria-hidden="true" className="hidden h-px w-[205px] bg-[#a99e94] min-[1100px]:block" />
              </p>
              <h1 className={`${heading} mt-4 text-[clamp(38px,7vw,62px)] leading-[1.02] min-[1100px]:text-[clamp(58px,5vw,72px)]`}>
                Engineering ideas.<br /><em className="text-orange">Building</em> solutions.
              </h1>
              <p className="mt-5 max-w-[610px] text-[16px] leading-relaxed text-[#242321] min-[1100px]:max-w-[min(610px,47vw)] min-[1100px]:text-[17px]">
                I&apos;m Asiedu Minta Kwaku, a software and embedded systems engineer working across software development, IoT, electronics, and innovation.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a className="inline-flex min-h-[46px] items-center gap-4 bg-[#1d1d1b] px-6 text-[12px] font-semibold uppercase text-white transition-colors hover:bg-orange" href="#projects">Explore Selected Work <span aria-hidden="true" className="text-lg">→</span></a>
                <a className="inline-flex min-h-[38px] items-center gap-3 border-b-2 border-orange text-[12px] font-semibold uppercase transition-colors hover:text-orange" href="#about">More About Me <span aria-hidden="true" className="text-lg">→</span></a>
              </div>
              </div>
            </div>
            <div className="pointer-events-none relative h-[360px] overflow-hidden bg-[linear-gradient(90deg,#eee4da_0%,#d1c5ba_90%,#b95d29_90%)] min-[1100px]:absolute min-[1100px]:top-[-68px] min-[1100px]:right-0 min-[1100px]:bottom-0 min-[1100px]:h-auto min-[1100px]:w-[58%] min-[1100px]:overflow-visible min-[1100px]:bg-[linear-gradient(90deg,transparent_0%,#e0d5ca_35%,#d1c5ba_90%,#b95d29_90%)]">
              <div className="absolute inset-0 opacity-50 [background:linear-gradient(130deg,transparent_43%,#8d8276_44%,transparent_47%)]" />
              <img className="hero-portrait-enter absolute right-0 bottom-0 h-full w-full object-contain object-bottom min-[1100px]:right-[5%] min-[1100px]:h-[105%] min-[1100px]:object-right-bottom" src="/assets/profile.webp" alt="Asiedu Minta Kwaku" />
              <div className="absolute top-[29%] right-[8%] hidden w-[150px] font-mono text-[12px] uppercase leading-[1.55] tracking-[.08em] min-[1200px]:block">
                <p className="border-b border-[#8b7f75] pb-2 font-semibold">Ghana / Global</p>
                <p className="pt-2">Engineering<br />Software<br />Systems</p>
                <span className="mt-4 block h-px w-9 bg-[#8b7f75]" />
              </div>
            </div>
          </div>
          <div className="relative z-10 bg-paper">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-6 py-2.5 font-mono text-[12px] uppercase tracking-[.06em] min-[1100px]:px-[5.7%]">
              <p><span className="mr-4">/</span>Based in Ghana <span>•</span> Working Globally</p>
              <p>01 / Introduction</p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#20211e] text-white">
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(#7772_1px,transparent_1px),linear-gradient(90deg,#7772_1px,transparent_1px)] [background-size:50px_50px]" />
          <div className={`${container} relative grid items-center gap-6 py-14 min-[1000px]:grid-cols-[1.1fr_1fr] min-[1000px]:gap-4 min-[1000px]:py-[62px]`}>
            <div data-reveal>
              <SectionLabel number="01">The Approach</SectionLabel>
              <h2 className={`${heading} mt-4 max-w-[650px] text-[clamp(32px,3.8vw,50px)]`}>Technology is only meaningful when it works beyond the screen.</h2>
              <p className="mt-5 max-w-[620px] text-[16px] leading-relaxed text-[#dedbd5]">My work brings together software engineering, electronics, and practical problem-solving to develop solutions for real-world environments.</p>
            </div>
            <div aria-hidden="true" className="pointer-events-none relative aspect-[506/195] w-full">
              <img className="absolute inset-y-0 left-0 h-full w-[77%] [mask-image:linear-gradient(to_right,black_90%,transparent)]" src="/assets/board-sketch.png" alt="" />
              <div className="absolute top-[28%] bottom-[15%] left-[77%] border-l border-[#ad7653]/60 pl-3 font-mono text-[10px] uppercase leading-none text-[#c8c0b5] after:absolute after:bottom-0 after:-left-px after:h-2 after:w-0.5 after:bg-orange min-[500px]:text-[11px]">
                <div className="flex flex-col items-start gap-1 min-[500px]:gap-3">
                  <span className="border-b border-orange pb-0.5 text-orange">Build</span><span>Innovate</span><span>Solve</span><span>Impact</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className={`${container} pt-9 pb-9`}>
          <div data-reveal className="mb-4 flex items-center justify-between gap-4">
            <SectionLabel number="02">Selected Work</SectionLabel>
            <a className="text-[12px] font-semibold uppercase tracking-wide hover:text-orange" href="#projects">View All Projects <span className="ml-2">→</span></a>
          </div>
          <div className="grid gap-5 min-[700px]:grid-cols-3 min-[1000px]:gap-7">
            {projects.map((project, index) => (
              <article key={project.title} data-reveal data-reveal-delay={index} className="min-w-0 border border-line">
                <img className="aspect-[1.6] w-full object-cover" src={project.image} alt={project.alt} />
                <div className="px-5 pt-4 pb-5">
                  <p className="text-[12px] font-bold uppercase text-orange">{project.category}</p>
                  <h3 className="mt-1 font-display text-[23px] font-bold leading-tight tracking-[-.04em]">{project.title}</h3>
                  <p className="mt-1 min-h-[44px] max-w-[300px] text-[15px] leading-relaxed text-[#353331]">{project.description}</p>
                  <a className="mt-3 inline-block text-[13px] font-bold text-orange hover:underline" href="#projects">View Case Study <span aria-hidden="true">→</span></a>
                  <ul className="mt-4 flex flex-wrap gap-x-3 text-[12px] text-muted">
                    {project.tags.map((tag, index) => <li key={tag}>{index > 0 && <span className="mr-3">•</span>}{tag}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="expertise" className={`${container} py-9`}>
          <SectionLabel number="03">Expertise</SectionLabel>
          <div className="mt-3 grid gap-8 min-[1000px]:grid-cols-[32%_1fr]">
            <div data-reveal>
              <h2 className={`${heading} text-[clamp(32px,3.4vw,44px)]`}>Engineering<br />across disciplines.</h2>
              <p className="mt-5 max-w-[360px] text-[16px] leading-relaxed text-[#48443f]">From software to hardware, I build complete solutions that bridge technology and real-world needs.</p>
              <a className={`${darkButton} mt-6`} href="#experience">Explore My Expertise <span aria-hidden="true">→</span></a>
            </div>
            <div className="grid grid-cols-2 gap-3 min-[700px]:grid-cols-4 min-[1000px]:gap-5">
              {expertise.map((item, index) => (
                <article key={item.icon} data-reveal data-reveal-delay={index} className="flex min-h-[250px] flex-col border border-line p-5">
                  <ExpertiseIcon name={item.icon} />
                  <h3 className="mt-4 max-w-[150px] text-[17px] font-semibold leading-[1.15]">{item.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{item.text}</p>
                  <a className="mt-auto pt-5 text-[13px] text-muted hover:text-orange" href="#expertise">Learn More <span className="ml-3" aria-hidden="true">→</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className={`${container} py-9`}>
          <SectionLabel number="04">Experience &amp; Journey</SectionLabel>
          <div className="mt-3 grid gap-9 min-[900px]:grid-cols-[48%_1fr]">
            <div data-reveal>
              <h2 className={`${heading} text-[clamp(32px,3.4vw,44px)]`}>A journey of<br />continuous growth.</h2>
              <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-[#48443f]">Building expertise through hands-on experience, collaboration and innovation.</p>
              <a className={`${darkButton} mt-5`} href="#experience">View Full Journey <span aria-hidden="true">→</span></a>
            </div>
            <div className="border-l border-[#c6b8a9]">
              {experience.map((item, index) => (
                <article key={item.company} data-reveal data-reveal-delay={index} className="relative grid gap-2 py-4 pl-7 min-[700px]:grid-cols-[125px_160px_1fr] min-[700px]:gap-4">
                  <span className="absolute top-[21px] -left-[4px] h-[7px] w-[7px] rounded-full bg-orange" />
                  <p className="text-[13px]">{item.date}</p>
                  <div><h3 className="text-[14px] font-bold">{item.company}</h3><p className="text-[13px] text-muted">{item.role}</p></div>
                  <p className="text-[14px] leading-relaxed text-muted">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="insights" className={`${container} py-9`}>
          <div className="grid gap-7 min-[900px]:grid-cols-[29%_1fr]">
            <div data-reveal>
              <SectionLabel number="05">Insights</SectionLabel>
              <h2 className={`${heading} mt-4 text-[clamp(32px,3.3vw,44px)]`}>Thoughts,<br />Lessons &amp; Ideas.</h2>
              <p className="mt-5 max-w-[270px] text-[16px] leading-relaxed text-[#48443f]">Technical articles, tutorials and insights from my engineering journey.</p>
              <a className={`${darkButton} mt-5 rounded-full`} href="#insights">Read All Articles <span aria-hidden="true">→</span></a>
            </div>
            <div className="grid gap-5 min-[700px]:grid-cols-3">
              {insights.map((item, index) => (
                <article key={item.title} data-reveal data-reveal-delay={index} className="border border-line">
                  <img className="aspect-[2.15] w-full object-cover" src={item.image} alt={item.alt} />
                  <div className="p-4">
                    <p className="text-[12px] text-muted">{item.date}</p>
                    <h3 className="mt-2 min-h-[40px] text-[15px] font-semibold leading-snug">{item.title}</h3>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-muted"><span className="bg-[#efdfd0] px-1.5 py-1 text-orange">{item.category}</span><span>{item.duration}</span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#20211e] text-white">
          <div className={`${container} grid gap-8 py-12 min-[850px]:grid-cols-[1fr_240px]`}>
            <div data-reveal>
              <h2 className={`${heading} text-[clamp(32px,3.2vw,44px)]`}>Let’s build something meaningful together.</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#d3d0c9]">Open to collaborations, projects, and opportunities in software, embedded systems, and technology innovation.</p>
              <a className={`${button} mt-5 rounded-md bg-orange text-white hover:bg-[#b94711]`} href="mailto:hello@amk.engineering">Start a Conversation <span aria-hidden="true">→</span></a>
            </div>
            <div data-reveal data-reveal-delay="1" className="text-[14px] text-[#dedbd5]">
              <p className="mb-4">✉ <span className="ml-3">hello@amk.engineering</span></p>
              <p>● <span className="ml-3">Ghana · Global</span></p>
              <div className="mt-6 flex items-center gap-5 text-[14px] font-bold">{[["LinkedIn", "in"], ["GitHub", "GH"], ["YouTube", "▶"], ["Instagram", "◎"]].map(([label, icon]) => <a key={label} href="#contact" aria-label={label} className="hover:text-orange">{icon}</a>)}</div>
            </div>
          </div>
        </section>
      </main>
      <footer className={`${container} flex flex-wrap items-center gap-x-6 gap-y-3 py-7 text-[12px] text-muted`}>
        <a className="font-display text-[26px] font-bold tracking-[-1.5px] text-ink" href="#">AMK<span className="text-orange">.</span></a>
        <p className="flex-1">Asiedu Minta Kwaku — Software &amp; Embedded Systems Engineer</p>
        <nav className="flex gap-5"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Sitemap</a></nav>
        <p>© 2026 AMK. All rights reserved.</p>
      </footer>
    </>
  );
}
