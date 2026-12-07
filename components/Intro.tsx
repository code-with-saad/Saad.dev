import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";

const STATS = [
  { value: 12, suffix: "+", label: "PROJECTS SHIPPED" },
  { value: 1, suffix: "+", label: "Year of Working Experience" },
  { value: 2, suffix: "+", label: "TEAM SUBMISSIONS" },
];

export default function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="scroll-mt-[89px] pt-8 pb-20 min-[900px]:scroll-mt-8 min-[900px]:pb-24"
    >
      <Reveal>
        <p className="eyebrow text-accent">
          Muhammad Saad · Full Stack Developer @ CheelTech LLC · Karachi
        </p>

        <h2 id="intro-title" className="hero-title mt-7">
          I design and build{" "}
          <span className="accent-underline">fast, reliable web products</span>,{" "}
          <span className="accent-underline">end to end</span>.
        </h2>
      </Reveal>

      <Reveal delay={120}>
        <p className="mt-7 max-w-[620px] text-[19px] leading-[1.65] text-pretty text-muted">
          Full stack developer at CheelTech LLC in Karachi and a software
          engineering student at Aptech. I build complete web apps with MERN,
          Next.js, Astro and Postgres, from login and database to admin panel and
          deployment. At CheelTech I rebuilt Kanwal Quran Academy on EmDash CMS
          (98 desktop, 100 mobile on PageSpeed), designed and built an animated
          awards microsite, and revamped the website for SignSolution, the
          company&apos;s own product. I also shipped three CodeAlpha internship projects and two team
          submissions. Open to full-time roles, internships and freelance
          projects.
        </p>

        <ul className="mt-10 grid grid-cols-3 gap-6">
          {STATS.map((stat) => (
            <li key={stat.label}>
              <CountUp
                value={stat.value}
                suffix={stat.suffix}
                className="block font-display text-[2.5rem] font-extrabold leading-none tracking-[-0.03em] text-ink"
              />
              <span className="mt-2 block font-mono text-[10px] leading-relaxed tracking-[0.14em] text-muted">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-12 max-w-[620px] border-t border-line pt-6">
          <p className="font-mono text-xs leading-relaxed text-muted">
            <span className="tracking-[0.16em] text-accent">CURRENTLY:</span>{" "}
            building my second EmDash CMS site at CheelTech, with editor-managed
            image galleries, and Palettero, an AI color tool, on the side.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
