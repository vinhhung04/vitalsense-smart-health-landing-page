import { appBenefits } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

export function AppPreview() {
  return (
    <section id="app" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeader
        align="center"
        eyebrow="App Preview"
        title="A companion ecosystem that feels like a real product, not a mockup."
        description="This section balances a polished app preview with clear benefit blocks so the ecosystem story lands without feeling cluttered."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.04fr_0.96fr]">
        <Card className="relative overflow-hidden border border-border/60 bg-[linear-gradient(180deg,rgba(37,99,235,0.12),rgba(255,255,255,0.86))] p-6 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(37,99,235,0.16),rgba(15,23,42,0.94))]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(52,211,153,0.1),transparent_20%)]" />
          <div className="relative grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
            <div className="overflow-hidden rounded-[32px] border border-border/60 bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.82))] p-4 text-white shadow-2xl">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>VitalSense</span>
                <span>Today</span>
              </div>

              <div className="mt-4 rounded-[26px] border border-white/10 bg-white/6 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                  Personal dashboard
                </p>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-slate-300">Recovery</p>
                    <p className="mt-2 text-4xl font-semibold">92</p>
                  </div>
                  <div className="rounded-2xl border border-cyan-300/20 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.24),rgba(37,99,235,0.06))] px-4 py-2 text-right">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-cyan-100/75">
                      Weekly report
                    </p>
                    <p className="mt-1 text-sm text-slate-200">Sleep +8%</p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {["HR", "Sleep", "SpO2"].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/6 p-3">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">{item}</p>
                      <p className="mt-2 text-sm font-semibold">Live</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-[26px] border border-white/10 bg-white/6 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                    Habit tracking
                  </p>
                  <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-slate-300">
                    4 active
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    { label: "Sleep", progress: 84 },
                    { label: "Hydration", progress: 72 },
                    { label: "Movement", progress: 61 }
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>{item.label}</span>
                        <span>{item.progress}%</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-white/10">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {appBenefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="rounded-[26px] border border-border/60 bg-background/82 p-4 text-sm leading-7 text-muted shadow-soft"
                  >
                    {benefit}
                  </div>
                ))}
              </div>

              <div className="rounded-[30px] border border-border/60 bg-[linear-gradient(180deg,rgba(52,211,153,0.11),rgba(255,255,255,0.84))] p-6 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(52,211,153,0.14),rgba(15,23,42,0.9))]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-mint">
                  AI recommendations
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                  Simple guidance based on what your day actually looks like.
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  The app can suggest recovery windows, activity adjustments, and sleep habits that
                  fit a realistic work schedule.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[26px] border border-border/60 bg-background/82 p-4 shadow-soft">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-accent">
                    Connected devices
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground">
                    Band + app sync in real time.
                  </p>
                </div>
                <div className="rounded-[26px] border border-border/60 bg-background/82 p-4 shadow-soft">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-accent">
                    Weekly rhythm
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground">
                    One glance shows how the week is trending.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
