import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  date: string;
  href?: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Stars() {
  return (
    <div aria-hidden="true" className="flex gap-1 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="divider-gold w-full scroll-mt-20 border-t bg-surface/30 py-20 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <Reveal>
          <h2 className="font-serif uppercase tracking-[0.2em] text-gold">
            <SectionLabel>04. Testimonials</SectionLabel>
          </h2>
        </Reveal>
        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.15}>
              <div className="group flex h-full flex-col gap-6 border border-outline bg-surface p-8 transition-colors duration-300 hover:border-gold/40 hover:shadow-[0_0_40px_-8px_rgba(212,175,55,0.15)]">
                <div className="flex items-start justify-between">
                  <Stars />
                  <span
                    aria-hidden="true"
                    className="font-serif text-6xl leading-none text-gold/15 transition-colors duration-300 group-hover:text-gold/30"
                  >
                    &ldquo;
                  </span>
                </div>
                <p className="font-serif text-2xl italic leading-snug text-cream">
                  {t.quote}
                </p>
              <div className="divider-gold mt-auto flex items-center gap-4 border-t pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-high font-serif text-lg text-gold">
                  {t.name.charAt(0) || "?"}
                </div>
                <div>
                  <p className="font-sans font-medium text-cream">{t.name}</p>
                  {t.role && (
                    <p className="font-serif text-xs uppercase tracking-[0.2em] text-muted">
                      {t.role}
                    </p>
                  )}
                  <p className="mt-0.5 font-sans text-xs text-gold">
                    {t.href ? (
                      <a
                        href={t.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 border-b border-gold/40 transition-colors hover:text-gold-light"
                      >
                        {t.date}
                        <svg
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M7 17 17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </a>
                    ) : (
                      t.date
                    )}
                  </p>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
