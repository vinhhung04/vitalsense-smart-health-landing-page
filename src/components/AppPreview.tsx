import { appPreviewCards } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AppPreview() {
  return (
    <section id="app" className="section-shell section-stack">
      <Reveal>
        <SectionHeader
          align="center"
          eyebrow="App Preview"
          title="One dashboard for your body, habits, and recovery."
          description="The companion app should feel like a real consumer product surface, not a static mockup."
        />
      </Reveal>

      <div className="mt-10 grid gap-5 xl:grid-cols-[1.06fr_0.94fr] xl:items-start">
        <Reveal>
          <Card className="relative overflow-hidden border border-border/60 bg-[linear-gradient(180deg,rgba(37,99,235,0.12),rgba(255,255,255,0.86))] p-5 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(37,99,235,0.16),rgba(15,23,42,0.94))]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(52,211,153,0.1),transparent_20%)]" />
            <div className="relative grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,17,31,0.98),rgba(15,23,42,0.88))] p-4 text-white shadow-[0_24px_80px_rgba(2,8,23,0.3)]">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>VitalSense</span>
                  <span>Today</span>
                </div>

                <div className="mt-4 rounded-[26px] border border-white/10 bg-white/6 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                    Personal dashboard
                  </p>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-300">Recovery</p>
                      <p className="mt-2 text-[clamp(2.5rem,5vw,3.75rem)] font-semibold tracking-[-0.06em]">
                        92
                      </p>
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

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <MetricPill label="Sleep Score" value="91" />
                  <MetricPill label="Stress" value="Low" />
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
                  {appPreviewCards.map((item, index) => (
                    <div
                      key={item.title}
                      className={`rounded-[26px] border border-border/60 p-4 shadow-soft ${
                        index === 1
                          ? "bg-[linear-gradient(180deg,rgba(52,211,153,0.12),rgba(255,255,255,0.82))] dark:bg-[linear-gradient(180deg,rgba(52,211,153,0.14),rgba(15,23,42,0.88))]"
                          : "bg-background/82 dark:bg-white/5"
                      }`}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-accent">
                        {item.title}
                      </p>
                      <p className="mt-2 text-[clamp(2rem,4vw,2.75rem)] font-semibold tracking-[-0.05em] text-foreground">
                        {item.value}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[30px] border border-border/60 bg-[linear-gradient(180deg,rgba(7,17,31,0.96),rgba(15,23,42,0.88))] p-5 text-white shadow-[0_24px_80px_rgba(2,8,23,0.28)]">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                      AI recommendations
                    </p>
                    <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-slate-200">
                      Adaptive
                    </span>
                  </div>
                  <h3 className="mt-3 max-w-[18ch] text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.05em]">
                    Simple guidance based on what your day actually looks like.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    The app can suggest recovery windows, activity adjustments, and sleep habits that
                    fit a realistic work schedule.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[26px] border border-border/60 bg-background/82 p-4 shadow-soft dark:bg-white/5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-accent">
                      Connected devices
                    </p>
                    <p className="mt-2 text-sm leading-6 text-foreground">
                      Band + app sync in real time.
                    </p>
                  </div>
                  <div className="rounded-[26px] border border-border/60 bg-background/82 p-4 shadow-soft dark:bg-white/5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-accent">
                      Privacy-first data
                    </p>
                    <p className="mt-2 text-sm leading-6 text-foreground">
                      Users can understand what is stored and why.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
      <p className="text-[10px] uppercase tracking-[0.28em] text-slate-300">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-white">{value}</p>
    </div>
  );
}
