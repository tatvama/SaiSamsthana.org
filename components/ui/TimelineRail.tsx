"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function TimelineRail() {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the rail element relative to the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  // Smooth the scroll progress values using useSpring for a premium feel
  const scaleY = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 200,
    restDelta: 0.001,
  });

  return (
    <div
      ref={ref}
      className="absolute left-[14px] top-2 bottom-8 hidden w-[4px] bg-sand/50 rounded-full sm:block"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-top bg-gradient-to-b from-saffron-500 via-gold-400 to-saffron-600"
        style={{ scaleY }}
      />
    </div>
  );
}
