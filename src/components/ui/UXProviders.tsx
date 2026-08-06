"use client";

import { MotionConfig } from "framer-motion";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./CustomCursor";
import { ScrollProgress } from "./ScrollProgress";
import { BackToTop } from "./BackToTop";

export function UXProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <BackToTop />
      {children}
    </MotionConfig>
  );
}
