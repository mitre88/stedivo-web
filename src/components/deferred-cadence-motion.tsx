"use client";

import dynamic from "next/dynamic";
import {useEffect, useRef, useState} from "react";

const MotionCadence = dynamic(
  () => import("./motion-cadence").then((module) => module.MotionCadence),
  {ssr: false}
);

export function DeferredCadenceMotion() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {rootMargin: "160px"}
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef} className="mt-8 min-h-8">{visible ? <MotionCadence /> : null}</div>;
}
