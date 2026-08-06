import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";

const services = [
  {
    title: "Web Development",
    description:
      "End-to-end development of scalable, secure, and highly performant web applications using modern stacks.",
  },
  {
    title: "AI Automation & Integrations",
    description:
      "Embedding intelligent logic, natural language processing, and automated workflows to operationalize business processes.",
  },
  {
    title: "UI/UX Craftsmanship",
    description:
      "Translating complex technical requirements into elegant, intuitive, and accessible user interfaces.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="divider-gold mx-auto w-full max-w-[1200px] scroll-mt-20 border-t px-6 py-20 md:px-8 md:py-32"
    >
      <div className="mb-16">
        <Reveal>
          <h2 className="font-serif uppercase tracking-[0.2em] text-gold">
            <SectionLabel>03. Capabilities</SectionLabel>
          </h2>
        </Reveal>
      </div>
      <div className="divider-gold flex flex-col border-t">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 0.1}>
            <div className="group flex flex-col border-b border-gold/20 py-10 px-4 -mx-4 transition-colors hover:bg-surface-high/30 md:flex-row md:items-center">
              <h3 className="font-serif text-3xl font-medium text-cream transition-colors group-hover:text-gold md:w-1/2">
                {service.title}
              </h3>
              <p className="mt-4 font-sans text-base leading-relaxed text-muted md:mt-0 md:w-1/2">
                {service.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
