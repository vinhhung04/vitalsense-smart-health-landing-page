import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  children?: ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  children
}: SectionHeaderProps) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "text-left";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <p className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/15 bg-accent/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.34em] text-accent">
        {eyebrow}
      </p>
      <div className="space-y-3">
        <h2 className="max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.04em] text-foreground">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
          {description}
        </p>
      </div>
      {children}
    </div>
  );
}
