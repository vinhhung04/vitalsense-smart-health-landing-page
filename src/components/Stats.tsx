import { trustStats } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Stats() {
  return (
    <section className="section-shell section-stack">
      <Reveal>
        <SectionHeader
          align="center"
          eyebrow="Trust Signals"
          title="Premium hardware should feel credible at a glance."
          description="These cards make the product feel established, polished, and easy to believe."
        />
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {trustStats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 80}>
            <article className="group h-full overflow-hidden rounded-[30px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.72))] p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_26px_80px_rgba(37,99,235,0.12)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.82))]">
              <div className="flex items-start justify-between">
                <StatMark index={index} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                  VitalSense
                </span>
              </div>

              <p className="mt-7 text-[clamp(2.5rem,5vw,3.5rem)] font-semibold tracking-[-0.06em] text-foreground">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                {stat.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">{stat.description}</p>

              <div className="mt-5 h-px bg-gradient-to-r from-accent/50 via-cyan-300/60 to-transparent" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StatMark({ index }: { index: number }) {
  const marks = ["01", "02", "03", "04"];

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-[10px] font-semibold tracking-[0.24em] text-accent">
      {marks[index] ?? "VS"}
    </div>
  );
}
