"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 w-full origin-left bg-gold"
    />
  );
}
