import { experienceSteps } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProductExperience() {
  return (
    <section id="experience" className="section-shell section-stack">
      <Reveal>
        <SectionHeader
          align="center"
          eyebrow="Scrollytelling Experience"
          title="A full day of wellness intelligence."
          description="The layout keeps the story clear with a sticky product visual and a calm timeline of daily moments."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="lg:sticky lg:top-24 h-fit">
          <Reveal>
            <Card className="overflow-hidden border border-border/60 bg-[linear-gradient(180deg,rgba(37,99,235,0.14),rgba(255,255,255,0.84))] p-6 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(37,99,235,0.16),rgba(15,23,42,0.92))]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-accent">
                Wellness story
              </p>
              <h3 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-[-0.05em] text-foreground">
                The product behaves like a calm companion throughout the day.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-muted">
                Each moment is paired with just enough context to feel helpful, not overwhelming.
              </p>

              <div className="mt-6 rounded-[30px] border border-border/60 bg-[linear-gradient(180deg,rgba(7,17,31,0.96),rgba(15,23,42,0.86))] p-4 text-white shadow-[0_24px_80px_rgba(2,8,23,0.28)]">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.32em] text-cyan-200/75">
                    Product preview
                  </p>
                  <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-slate-200">
                    Live
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <PreviewStat label="Sleep score" value="91" />
                  <PreviewStat label="Recovery" value="86%" />
                </div>

                <div className="mt-4 rounded-[24px] border border-white/10 bg-white/6 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                    Morning insight
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">
                    You are recovered enough for a focused start, but a lighter workout is smarter
                    than a high-intensity one.
                  </p>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 hidden w-px bg-gradient-to-b from-accent/40 via-cyan-300/55 to-transparent lg:block" />
          <div className="space-y-4 lg:pl-16">
            {experienceSteps.map((step, index) => (
              <Reveal key={step.period} delay={index * 85}>
                <article className="group relative overflow-hidden rounded-[30px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.74))] p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_24px_80px_rgba(37,99,235,0.12)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.78))]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_26%)] opacity-0 transition group-hover:opacity-100" />
                  <div className="relative flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-sm font-semibold tracking-[0.2em] text-accent">
                      0{index + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-accent">
                        {step.period}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PreviewStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
      <p className="text-[10px] uppercase tracking-[0.28em] text-slate-300">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-[-0.05em]">{value}</p>
    </div>
  );
}
