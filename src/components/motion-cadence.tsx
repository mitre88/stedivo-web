"use client";

import {motion, useReducedMotion} from "framer-motion";

export function MotionCadence() {
  const reduceMotion = useReducedMotion();
  return (
    <div aria-hidden="true" className="relative h-8 w-full max-w-sm">
      <div className="absolute left-2 right-2 top-1/2 h-px bg-white/20" />
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-[#101313] bg-[#FF7840]"
          style={{left: `${index * 48 + 2}%`}}
          initial={false}
          whileInView={reduceMotion ? undefined : {scale: [1, 1.45, 1], opacity: [0.72, 1, 0.9]}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1]}}
        />
      ))}
    </div>
  );
}
