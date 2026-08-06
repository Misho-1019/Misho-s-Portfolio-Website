"use client";

import { useEffect, useState } from "react";

export const SECTION_IDS = [
  "hero",
  "about",
  "projects",
  "services",
  "testimonials",
  "contact",
];

export function useActiveSection(ids: string[] = SECTION_IDS): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
