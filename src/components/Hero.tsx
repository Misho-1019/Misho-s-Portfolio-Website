"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { UPWORK_URL } from "@/data/content";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], reduceMotion ? [0, 0] : [0, 120]);
  const contentY = useTransform(scrollY, [0, 800], reduceMotion ? [0, 0] : [0, -40]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] w-full scroll-mt-20 flex-col justify-center px-6 py-24 md:px-8 md:py-32"
    >
      {/* Code background with parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/55 to-bg" />
        <Image
          src="/workspace-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover opacity-30"
        />
      </motion.div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 md:grid-cols-12"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex flex-col gap-6 md:col-span-7"
        >
          <motion.p
            variants={item}
            className="font-serif text-xs uppercase tracking-widest text-gold"
          >
            Based in Sofia, Bulgaria — Available Globally
          </motion.p>
          <motion.h1
            variants={item}
            className="font-serif text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-cream sm:text-5xl md:text-7xl"
          >
            Misho <span className="font-medium italic text-gold">Todorov</span>
          </motion.h1>
          <motion.h2
            variants={item}
            className="border-l border-gold/50 pl-6 font-serif text-2xl font-medium text-muted sm:text-3xl md:text-4xl"
          >
            Full-Stack Web Developer
          </motion.h2>
          <motion.p
            variants={item}
            className="max-w-xl font-sans text-base leading-relaxed text-cream/70 sm:text-lg"
          >
            Building modern web applications and AI-powered automation
            systems.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            <a
              href={UPWORK_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost border border-gold px-7 py-3 font-serif text-xs uppercase tracking-[0.2em] text-gold"
            >
              Hire Me on Upwork
            </a>
            <a
              href="#contact"
              className="border-b border-gold/50 pb-1 font-serif text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-gold"
            >
              Start a Conversation
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="relative flex justify-center md:col-span-5 md:justify-end"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
            className="profile-glow relative h-64 w-64 rounded-full bg-gradient-to-br from-gold/80 to-gold/10 p-[1px] md:h-96 md:w-96"
          >
            <Image
              src="/profile.webp"
              alt="Misho Todorov"
              fill
              sizes="(max-width: 768px) 256px, 384px"
              priority
              className="rounded-full object-cover grayscale-[20%] sepia-[10%]"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="mx-auto mt-24 flex w-full max-w-[1200px] items-center gap-4 font-serif text-xs uppercase tracking-[0.2em] text-muted">
        <span>Scroll</span>
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </motion.svg>
        <div className="h-px w-16 bg-gold/40" />
      </div>
    </section>
  );
}
