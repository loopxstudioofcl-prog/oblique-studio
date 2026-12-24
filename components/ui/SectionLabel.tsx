import type { ReactNode } from "react";

type SectionLabelProps = {
  index: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
};

export function SectionLabel({ index, children, dark = false, className = "" }: SectionLabelProps) {
  return (
    <div
      className={`label-mono flex items-center gap-3 ${
        dark ? "text-paper/60" : "text-muted"
      } ${className}`}
    >
      <span className="text-accent">({index})</span>
      <span className={`h-px w-7 ${dark ? "bg-paper/25" : "bg-ink/25"}`} />
      <span>{children}</span>
    </div>
  );
}
