import type {ReactNode} from "react";

export function MotionReveal({
  children,
  className,
  delay = 0
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={className} style={delay ? {animationDelay: `${delay}s`} : undefined}>
      {children}
    </div>
  );
}
