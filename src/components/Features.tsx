import { featureCards } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

function FeatureMark({ accent, badge }: { accent: string; badge: string }) {
  return (
    <div className={`relative h-14 w-14 rounded-[18px] bg-gradient-to-br ${accent} p-px shadow-glow`}>
      <div className="flex h-full w-full items-center justify-center rounded-[17px] bg-background/95">
        <span className="text-[11px] font-semibold tracking-[0.26em] text-foreground">{badge}</span>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeader
        align="center"
        eyebrow="Key Features"
        title="A feature grid that feels designed, not assembled."
        description="Each module gets its own visual rhythm, making the product easier to scan and much harder to confuse with a template."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featureCards.map((feature) => (
          <Card
            key={feature.title}
            className="group relative overflow-hidden border border-border/60 transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_26px_90px_rgba(37,99,235,0.12)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.08),transparent_24%)] opacity-0 transition duration-300 group-hover:opacity-100" />
            <div className="relative flex h-full flex-col gap-5">
              <div className="flex items-center justify-between">
                <FeatureMark accent={feature.accent} badge={feature.badge} />
                <div className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">
                  Live metric
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground sm:text-[1.35rem]">
                  {feature.title}
                </h3>
                <p className="text-sm leading-7 text-muted">{feature.description}</p>
              </div>

              <div className="mt-auto h-px bg-gradient-to-r from-accent/45 via-cyan-300/60 to-transparent" />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
