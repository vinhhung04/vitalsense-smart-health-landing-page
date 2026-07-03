import { featureCards } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const featureMarks = ["HR", "SS", "ST", "O2", "AT", "AI"] as const;

export function Features() {
  return (
    <section id="features" className="section-shell section-stack">
      <Reveal>
        <SectionHeader
          align="center"
          eyebrow="Key Features"
          title="A feature grid that feels designed, not assembled."
          description="The visuals lean into premium product storytelling instead of plain list cards."
        />
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featureCards.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 70}>
            <article className="group h-full overflow-hidden rounded-[30px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.76))] p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_26px_90px_rgba(37,99,235,0.12)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.8))]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.08),transparent_24%)] opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="relative flex h-full flex-col gap-5">
                <div className="flex items-center justify-between">
                  <FeatureMark accent={feature.accent} badge={featureMarks[index] ?? feature.badge} />
                  <div className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">
                    Live metric
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold tracking-[-0.04em] text-foreground sm:text-[1.35rem]">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-7 text-muted">{feature.description}</p>
                </div>

                <div className="mt-auto rounded-[24px] border border-border/60 bg-background/75 p-4 dark:bg-white/5">
                  <div className="grid grid-cols-5 gap-2">
                    {[20, 52, 38, 74, 61].map((value, barIndex) => (
                      <div key={`${feature.title}-${barIndex}`} className="flex h-16 items-end rounded-xl bg-white/55 p-1 dark:bg-white/10">
                        <div
                          className={`w-full rounded-full bg-gradient-to-t ${feature.accent}`}
                          style={{ height: `${value + index * 3}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeatureMark({ accent, badge }: { accent: string; badge: string }) {
  return (
    <div className={`relative h-14 w-14 rounded-[18px] bg-gradient-to-br ${accent} p-px shadow-glow`}>
      <div className="flex h-full w-full items-center justify-center rounded-[17px] bg-background/95">
        <span className="text-[11px] font-semibold tracking-[0.26em] text-foreground">{badge}</span>
      </div>
    </div>
  );
}
