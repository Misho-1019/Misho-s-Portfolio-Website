"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [active, setActive] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.documentElement.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "a, button, [role='button'], input, textarea, label",
      );
      setActive(!!target);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        style={{ x, y }}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100]"
      >
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-gold" />
      </motion.div>
      <motion.div
        style={{ x: ringX, y: ringY }}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100]"
      >
        <motion.div
          animate={{ scale: active ? 1.7 : 1, opacity: active ? 0.9 : 0.5 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`-ml-[18px] -mt-[18px] h-9 w-9 rounded-full border ${
            active ? "border-gold" : "border-gold/50"
          }`}
        />
      </motion.div>
    </>
  );
}
