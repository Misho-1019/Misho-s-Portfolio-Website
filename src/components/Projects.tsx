"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";

export interface Project {
  title: string;
  description: string;
  category: string;
  year: string;
  image: string;
  href?: string;
  featured?: boolean;
}

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  if (projects.length === 0) return null;

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p !== featured);

  return (
    <section
      id="projects"
      className="divider-gold w-full scroll-mt-20 border-t bg-surface/30 py-20 md:py-32"
    >
      <div className="mx-auto mb-16 w-full max-w-[1200px] px-6 md:px-8">
        <Reveal>
          <SectionLabel>02. Selected Works</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl font-medium text-cream md:text-4xl">
            Curated Portfolio
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-y-16 gap-x-8 px-6 md:grid-cols-12 md:px-8 md:gap-y-24">
        {/* Featured project (full width) */}
        <Reveal className="md:col-span-12">
        <motion.article
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3 }}
          className="group cursor-pointer"
        >
          <a href={featured.href} target="_blank" rel="noreferrer" className="block">
            <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden border border-outline bg-surface sm:aspect-[16/10] md:aspect-[1.79]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 768px) 100vw, 1136px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="divider-gold flex items-start justify-between gap-4 border-b pb-4">
              <div>
                <span className="mb-2 block font-serif text-xs uppercase tracking-[0.2em] text-gold">
                  {featured.category} • {featured.year}
                </span>
                <h3 className="font-serif text-2xl font-medium text-cream transition-colors group-hover:text-gold md:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-muted">
                  {featured.description}
                </p>
              </div>
              <span className="mt-1 shrink-0 text-muted transition-colors group-hover:text-gold">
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
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </div>
          </a>
        </motion.article>
        </Reveal>

        {/* Grid projects (2x2) */}
        {rest.map((project, i) => (
          <Reveal key={project.title} className="md:col-span-6" delay={(i % 2) * 0.15}>
          <motion.article
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group cursor-pointer"
          >
            <a href={project.href} target="_blank" rel="noreferrer" className="block">
              <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden border border-outline bg-surface md:aspect-[1.79]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="divider-gold flex flex-col border-b pb-4">
                <span className="mb-2 block font-serif text-xs uppercase tracking-[0.2em] text-gold">
                  {project.category} • {project.year}
                </span>
                <h3 className="font-serif text-xl font-medium text-cream transition-colors group-hover:text-gold md:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>
            </a>
          </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
