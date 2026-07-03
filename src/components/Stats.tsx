import { trustStats } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Stats() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        align="center"
        eyebrow="Trust Signals"
        title="Premium hardware should feel credible at a glance."
        description="These cards keep the proof simple, legible, and visually strong so the page earns trust without making users work for it."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {trustStats.map((stat) => (
          <article
            key={stat.label}
            className="group relative overflow-hidden rounded-[30px] border border-border/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.72))] p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_26px_80px_rgba(37,99,235,0.12)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.82))]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.14),transparent_26%)] opacity-0 transition group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-xs font-semibold tracking-[0.24em] text-accent">
                {stat.marker}
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                VitalSense
              </span>
            </div>

            <p className="relative mt-7 text-4xl font-semibold tracking-tight text-foreground">
              {stat.value}
            </p>
            <p className="relative mt-2 text-sm font-medium uppercase tracking-[0.24em] text-accent">
              {stat.label}
            </p>
            <p className="relative mt-3 text-sm leading-7 text-muted">{stat.description}</p>

            <div className="relative mt-5 h-px bg-gradient-to-r from-accent/50 via-cyan-300/60 to-transparent" />
          </article>
        ))}
      </div>
    </section>
  );
}
