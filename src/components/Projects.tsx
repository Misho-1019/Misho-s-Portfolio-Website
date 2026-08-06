"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { EASE } from "@/lib/motion";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";
import { WordReveal } from "./ui/WordReveal";

export interface Project {
  title: string;
  description: string;
  category: string;
  year: string;
  image: string;
  href?: string;
  tags?: string[];
  featured?: boolean;
}

interface ProjectsProps {
  projects: Project[];
}

const FILTERS = ["All", "Full-Stack", "Mobile", "E-Commerce", "AI"];

function ExternalPill() {
  return (
    <span className="absolute top-3 right-3 z-10 flex translate-y-1 items-center gap-1.5 border border-gold/40 bg-bg/70 px-3 py-1.5 font-serif text-[10px] uppercase tracking-[0.2em] text-gold opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
      Open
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
        <line x1="7" y1="17" x2="17" y2="7" />
        <polyline points="7 7 17 7 17 17" />
      </svg>
    </span>
  );
}

interface TiltCardProps {
  project: Project;
}

function TiltCard({ project }: TiltCardProps) {
  const reduce = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const rx = useSpring(rotateX, { stiffness: 150, damping: 18 });
  const ry = useSpring(rotateY, { stiffness: 150, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 5);
    rotateX.set(-py * 5);
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const onLeave = (e: React.MouseEvent<HTMLElement>) => {
    rotateX.set(0);
    rotateY.set(0);
    e.currentTarget.style.removeProperty("--spot-x");
    e.currentTarget.style.removeProperty("--spot-y");
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        reduce
          ? undefined
          : { rotateX: rx, rotateY: ry, transformPerspective: 900 }
      }
      className="group cursor-pointer"
    >
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} (opens in new tab)`}
        className="block"
      >
        <div className="project-spotlight gradient-border relative mb-6 aspect-[4/3] w-full overflow-hidden border border-outline bg-surface md:aspect-[1.79]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <ExternalPill />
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
  );
}

export function Projects({ projects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState("All");

  if (projects.length === 0) return null;

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p !== featured);
  const filtered =
    activeFilter === "All" ? rest : rest.filter((p) => p.tags?.includes(activeFilter));

  return (
    <section
      id="projects"
      className="divider-gold w-full scroll-mt-20 border-t bg-surface/30 py-20 md:py-32"
    >
      <div className="mx-auto mb-16 w-full max-w-[1200px] px-6 md:px-8">
        <Reveal>
          <SectionLabel>02. Selected Works</SectionLabel>
        </Reveal>
        <WordReveal
          className="mt-4 font-serif text-3xl font-medium text-cream md:text-4xl"
          text="Curated Portfolio"
        />
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`border px-5 py-2 font-serif text-xs uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? "border-gold bg-gold/5 text-gold"
                    : "border-outline bg-transparent text-muted hover:border-gold/50 hover:text-gold"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-y-16 gap-x-8 px-6 md:grid-cols-12 md:px-8 md:gap-y-24">
        {/* Featured project (full width, pinned) */}
        <Reveal className="md:col-span-12">
          <motion.article
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group cursor-pointer"
          >
            <a
              href={featured.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${featured.title} (opens in new tab)`}
              className="block"
            >
              <div className="project-spotlight gradient-border relative mb-6 aspect-[4/3] w-full overflow-hidden border border-outline bg-surface sm:aspect-[16/10] md:aspect-[1.79]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 1136px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <ExternalPill />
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

        {/* Grid projects (2x2, filterable) */}
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="md:col-span-6"
            >
              <TiltCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
