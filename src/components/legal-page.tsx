import type {ReactNode} from "react";

export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  children
}: {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="section-shell py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-6 text-pretty text-lg leading-8 text-[var(--ink-secondary)]">{intro}</p>
        <p className="mt-5 font-mono text-xs text-[var(--ink-secondary)]">{updated}</p>
        <article className="legal-copy mt-12 border-t border-[var(--divider)]">{children}</article>
      </div>
    </div>
  );
}
