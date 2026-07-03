import { experienceSteps } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

export function ProductExperience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeader
        align="center"
        eyebrow="Scrollytelling Experience"
        title="A product story that feels calm, emotional, and easy to follow."
        description="The section moves from morning recovery to evening reflection with a premium split layout instead of a generic step list."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="lg:sticky lg:top-24 h-fit">
          <Card className="overflow-hidden border border-border/60 bg-[linear-gradient(180deg,rgba(37,99,235,0.12),rgba(255,255,255,0.82))] p-6 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(37,99,235,0.14),rgba(15,23,42,0.92))]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-accent">
              Wellness story
            </p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
              From sleep recovery to evening balance.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted">
              VitalSense organizes the day into simple moments, making the experience feel guided
              instead of data-heavy.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[26px] border border-border/60 bg-background/80 p-4 shadow-soft">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
                  Morning
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  Wake up with a clear sleep score.
                </p>
              </div>
              <div className="rounded-[26px] border border-border/60 bg-background/80 p-4 shadow-soft">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
                  Workday
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  Catch stress before it becomes burnout.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[28px] border border-border/60 bg-[linear-gradient(180deg,rgba(17,24,39,0.94),rgba(17,24,39,0.76))] p-4 text-white shadow-2xl dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.86))]">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.32em] text-cyan-200/80">
                  Product preview
                </p>
                <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-slate-200">
                  Live
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-300">Sleep score</p>
                  <p className="mt-2 text-4xl font-semibold">91</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-300">Recovery</p>
                  <p className="mt-2 text-4xl font-semibold">92</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 hidden w-px bg-gradient-to-b from-accent/40 via-cyan-300/55 to-transparent lg:block" />
          <div className="space-y-4 lg:pl-16">
            {experienceSteps.map((step, index) => (
              <article
                key={step.period}
                className="group relative overflow-hidden rounded-[30px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.74))] p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_24px_80px_rgba(37,99,235,0.12)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.78))]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_26%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-sm font-semibold tracking-[0.2em] text-accent">
                    0{index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-accent">
                      {step.period}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{step.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
