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
            <div className="group flex flex-col gap-6 border-b border-gold/20 py-10 md:flex-row md:items-center md:gap-12">
              <span className="font-serif text-5xl font-light text-gold/25 transition-colors duration-300 group-hover:text-gold/60 md:w-16">
                0{i + 1}
              </span>
              <h3 className="font-serif text-3xl font-medium text-cream transition-colors group-hover:text-gold md:w-1/2">
                {service.title}
              </h3>
              <p className="font-sans text-base leading-relaxed text-muted md:flex-1">
                {service.description}
              </p>
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="hidden shrink-0 text-gold/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold md:block"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
