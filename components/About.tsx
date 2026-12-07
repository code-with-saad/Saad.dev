import GitHubActivity from "@/components/GitHubActivity";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-[89px] py-20 min-[900px]:scroll-mt-8 min-[900px]:py-24"
    >
      <Reveal>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          <p className="eyebrow text-accent">01 / About</p>
        </div>

        <h2 id="about-title" className="section-title mt-6">
          Started with Flutter, now shipping for the web.
        </h2>
      </Reveal>

      <Reveal
        delay={90}
        className="mt-7 max-w-[660px] space-y-5 text-[19px] leading-[1.65] text-pretty text-muted"
      >
        <p>
          I started in 2022 with Dart and Flutter, moved through Python and
          Django, and settled on full stack JavaScript. Today I&apos;m a full stack
          developer intern at CheelTech LLC and a software engineering student at
          Aptech in Karachi.
        </p>
        <p>
          I like owning a feature{" "}
          <strong className="text-ink">from end to end</strong>: the schema, the
          API, the screens and the deploy. At work that means content sites on
          Astro and EmDash CMS. On my own, it means MERN and Next.js apps, from a
          restaurant POS to an AI color tool.
        </p>
        <p>
          I use AI coding tools every day, and I read and test what they write,
          because I only ship code I understand. I&apos;m open to{" "}
          <strong className="text-ink">
            full-time roles, internships and freelance projects
          </strong>
          .
        </p>
      </Reveal>

      <Reveal delay={140} className="mt-9">
        <GitHubActivity />
      </Reveal>
    </section>
  );
}
