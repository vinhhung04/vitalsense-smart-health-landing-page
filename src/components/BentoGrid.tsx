import { bentoCards } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function BentoGrid() {
  return (
    <section className="section-shell section-stack">
      <SectionHeader
        eyebrow="Bento Overview"
        title="From raw signals to better decisions."
        description="The page moves from product value into a modular bento story so the design feels custom, premium, and easy to scan."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {bentoCards.map((card, index) => (
          <Reveal key={card.title} delay={index * 90}>
            <article className="group border-shimmer relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(255,255,255,0.72))] p-[1px] shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(37,99,235,0.16)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(15,23,42,0.8))]">
              <div className="relative h-full overflow-hidden rounded-[29px] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,250,252,0.9))] p-6 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(15,23,42,0.84))]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.1),transparent_24%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className={`inline-flex rounded-full bg-gradient-to-r ${card.accent} px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-white shadow-glow`}>
                      {card.chip}
                    </div>
                    <MiniGraph bars={card.graph} />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold tracking-[-0.04em] text-foreground">
                      {card.title}
                    </h3>
                    <p className="max-w-xl text-sm leading-7 text-muted">{card.description}</p>
                  </div>

                  <div className="mt-auto grid grid-cols-5 gap-2">
                    {card.graph.map((value, barIndex) => (
                      <div
                        key={`${card.title}-${barIndex}`}
                        className="flex h-20 items-end rounded-2xl border border-border/50 bg-background/70 p-2 dark:bg-white/5"
                      >
                        <div
                          className={`w-full rounded-full bg-gradient-to-t ${card.accent} shadow-[0_10px_30px_rgba(37,99,235,0.2)]`}
                          style={{ height: `${value}%` }}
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

function MiniGraph({ bars }: { bars: readonly number[] }) {
  return (
    <div className="flex items-end gap-1.5 rounded-full border border-border/50 bg-background/70 px-3 py-2 dark:bg-white/5">
      {bars.map((bar, index) => (
        <span
          key={`${bar}-${index}`}
          className="w-1.5 rounded-full bg-gradient-to-t from-accent via-cyan-300 to-emerald-300"
          style={{ height: `${Math.max(bar / 5, 8)}px` }}
        />
      ))}
    </div>
  );
}
