import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "ExpressJS",
  "RESTful API",
  "PostgreSQL",
  "Automation",
  "Automated Workflow",
  "n8n",
  "ChatGPT API",
  "Claude API",
  "AI/LLM Integrations",
];

export function About() {
  return (
    <section
      id="about"
      className="divider-gold mx-auto w-full max-w-[1200px] scroll-mt-20 border-t px-6 py-20 md:px-8 md:py-32"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <SectionLabel>01. The Ethos</SectionLabel>
        </Reveal>
        <div className="flex flex-col gap-8 md:col-span-8">
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl font-medium text-cream md:text-4xl">
              Bridging technical architecture with refined aesthetics.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-sans text-lg leading-relaxed text-cream">
              My approach to software engineering bridges the gap between
              sophisticated aesthetics and robust technical architecture. I
              build comprehensive digital ecosystems, from sleek user
              interfaces to resilient backend services and cutting-edge AI
              language model integrations.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-4 flex flex-wrap gap-4">
              {skills.map((skill) => {
                const isGold = skill === "AI/LLM Integrations";
                return (
                  <span
                    key={skill}
                    className={
                      isGold
                        ? "border border-gold/30 bg-gold/5 px-4 py-2 font-serif text-xs uppercase tracking-[0.2em] text-gold"
                        : "border border-outline bg-surface px-4 py-2 font-serif text-xs uppercase tracking-[0.2em] text-muted"
                    }
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
