import { specRows } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Specs() {
  return (
    <section id="specs" className="section-shell section-stack">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Specifications"
            title="Engineered for daily health intelligence."
            description="These details stay readable and premium instead of collapsing into a flat table."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {specRows.map((row, index) => (
            <Reveal key={row.label} delay={index * 70}>
              <article className="group relative h-full overflow-hidden rounded-[28px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.74))] p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_78px_rgba(37,99,235,0.1)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.78))]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.1),transparent_26%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative flex h-full flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-[10px] font-semibold tracking-[0.28em] text-accent">
                      {row.badge}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                      Spec
                    </span>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
                      {row.label}
                    </p>
                    <p className="mt-3 text-lg font-semibold tracking-[-0.04em] text-foreground">
                      {row.value}
                    </p>
                  </div>

                  <div className="mt-auto h-px bg-gradient-to-r from-accent/45 via-cyan-300/55 to-transparent" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
