import { heroMetrics } from "@/lib/constants";
import { ProductActions } from "@/components/ProductActions";

const heroPillStats = [
  { label: "Wellness focus", value: "Sleep + recovery" },
  { label: "Design language", value: "Glass + depth" },
  { label: "Launch ready", value: "Vercel deploy" }
] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip pt-8 sm:pt-12 lg:pt-14">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,rgba(37,99,235,0.18),transparent_24%),radial-gradient(circle_at_90%_12%,rgba(34,211,238,0.15),transparent_22%),radial-gradient(circle_at_70%_80%,rgba(52,211,153,0.11),transparent_18%)] dark:bg-[radial-gradient(circle_at_10%_10%,rgba(37,99,235,0.26),transparent_24%),radial-gradient(circle_at_90%_12%,rgba(34,211,238,0.18),transparent_22%),radial-gradient(circle_at_70%_80%,rgba(52,211,153,0.14),transparent_18%)]" />
      <div className="absolute inset-x-0 top-12 -z-10 mx-auto h-[28rem] w-[min(64rem,92vw)] rounded-full bg-accent/10 blur-[140px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(420px,560px)] lg:gap-16 lg:px-8 lg:py-24 xl:gap-20 xl:py-28">
        <div className="min-w-0 flex flex-col justify-center gap-8">
          <div className="space-y-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/18 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-accent">
              Smart Health Tracker 2026
            </span>

            <div className="space-y-6">
              <h1 className="max-w-[640px] text-[clamp(3rem,6.2vw,5.5rem)] font-semibold leading-[0.96] tracking-tight text-foreground">
                Your health, intelligently understood.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-muted sm:text-xl">
                VitalSense helps you track your body, sleep, stress, and daily activity with
                real-time AI-powered wellness insights.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-accent via-blue-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(37,99,235,0.28)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Get Early Access
            </a>
            <a
              href="#features"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border/70 bg-card/70 px-6 py-3 text-sm font-semibold text-foreground shadow-soft transition hover:-translate-y-0.5 hover:border-accent/30 hover:bg-card"
            >
              Explore Features
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {heroPillStats.map((item) => (
              <div key={item.label} className="rounded-[24px] border border-border/60 bg-card/75 p-4 shadow-soft">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground/90">{item.value}</p>
              </div>
            ))}
          </div>

          <ProductActions />
        </div>

        <div className="relative min-w-0 justify-self-center lg:justify-self-end">
          <div className="absolute left-2 top-20 h-24 w-24 rounded-full bg-mint/20 blur-3xl sm:left-6" />
          <div className="absolute right-4 top-8 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative w-full max-w-[560px]">
            <div className="rounded-[40px] border border-border/65 bg-card/76 p-4 shadow-[0_32px_90px_rgba(7,17,31,0.15)] backdrop-blur-2xl sm:p-5 dark:shadow-[0_34px_100px_rgba(0,0,0,0.38)]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent" />
              <div className="relative overflow-hidden rounded-[32px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(255,255,255,0.34))] p-4 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,0.62))]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.14),transparent_26%),radial-gradient(circle_at_80%_18%,rgba(37,99,235,0.15),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent)]" />

                <div className="relative grid gap-4">
                  <div className="relative overflow-hidden rounded-[30px] border border-border/65 bg-[#081423] p-4 text-white shadow-[0_24px_80px_rgba(2,8,23,0.35)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.2),transparent_36%),radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.24),transparent_28%)]" />
                    <div className="relative flex h-full min-h-[30rem] flex-col justify-between gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-cyan-200/80">
                            Live dashboard
                          </p>
                          <p className="mt-2 text-lg font-semibold">Recovery snapshot</p>
                        </div>
                        <div className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-slate-200">
                          Synced
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-[0.92fr_1.08fr]">
                        <div className="rounded-[28px] border border-white/10 bg-white/6 p-4 backdrop-blur-md">
                          <div className="flex items-center justify-between text-xs text-slate-300">
                            <span>Today&apos;s readiness</span>
                            <span>91%</span>
                          </div>
                          <div className="mt-4 flex items-center justify-center">
                                <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-cyan-300/18 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.18),rgba(37,99,235,0.08)_60%,transparent_70%)] sm:h-40 sm:w-40">
                              <div className="absolute inset-4 rounded-full border border-white/10" />
                              <div className="absolute inset-8 rounded-full border border-cyan-300/25" />
                              <div className="text-center">
                                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                                  Sleep score
                                </p>
                                <p className="mt-2 text-4xl font-semibold">91</p>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 h-2 rounded-full bg-white/10">
                            <div className="h-2 w-[91%] rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300" />
                          </div>
                        </div>

                        <div className="grid gap-3">
                          <div className="rounded-[28px] border border-white/10 bg-white/6 p-4 backdrop-blur-md">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                                  Morning pulse
                                </p>
                                <p className="mt-2 text-2xl font-semibold">72 BPM</p>
                              </div>
                              <div className="h-12 w-12 rounded-2xl border border-cyan-300/25 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.24),rgba(37,99,235,0.08))]" />
                            </div>
                            <div className="mt-4 grid grid-cols-4 gap-2">
                              {[38, 52, 46, 64].map((height) => (
                                <div
                                  key={height}
                                  className="flex h-20 items-end rounded-2xl bg-white/5 p-2"
                                >
                                  <div
                                    className="w-full rounded-full bg-gradient-to-t from-cyan-300 to-blue-400"
                                    style={{ height: `${height}%` }}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="rounded-[28px] border border-white/10 bg-white/6 p-4 backdrop-blur-md">
                            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                              Smart band
                            </p>
                            <div className="mt-4 flex items-center justify-center">
                              <div className="relative flex h-24 w-full max-w-[19rem] items-center justify-between rounded-[999px] border border-white/10 bg-[linear-gradient(180deg,#111827,#050b18)] px-4 shadow-inner sm:h-28">
                                <div className="h-14 w-14 rounded-full border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.2),rgba(37,99,235,0.04))] sm:h-16 sm:w-16" />
                                <div className="flex flex-col items-end">
                                  <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                                    VitalSense
                                  </span>
                                  <span className="mt-2 text-2xl font-semibold text-white">
                                    98%
                                  </span>
                                  <span className="text-xs text-slate-400">SpO2 stable</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 backdrop-blur-md">
                          <div className="flex items-center justify-between text-xs text-slate-300">
                            <span>Stress level</span>
                            <span>Low</span>
                          </div>
                          <div className="mt-3 h-2 rounded-full bg-white/10">
                            <div className="h-2 w-[36%] rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300" />
                          </div>
                        </div>
                        <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 backdrop-blur-md">
                          <div className="flex items-center justify-between text-xs text-slate-300">
                            <span>Battery</span>
                            <span>7 days</span>
                          </div>
                          <div className="mt-3 h-2 rounded-full bg-white/10">
                            <div className="h-2 w-[84%] rounded-full bg-gradient-to-r from-blue-400 to-cyan-300" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                      <div className="rounded-[30px] border border-border/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(255,255,255,0.56))] p-4 shadow-soft backdrop-blur-md dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,0.8))]">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
                              Weekly report
                            </p>
                            <p className="mt-2 text-xl font-semibold text-foreground">Data that feels calm</p>
                          </div>
                          <div className="rounded-2xl border border-border/60 bg-background/80 px-3 py-2 text-xs text-muted">
                            7 days
                          </div>
                        </div>
                        <div className="mt-4 grid grid-cols-4 gap-2">
                          {[42, 58, 70, 92].map((height) => (
                            <div key={height} className="flex h-24 items-end rounded-2xl bg-background/70 p-2">
                              <div
                                className="w-full rounded-full bg-gradient-to-t from-accent to-cyan-300"
                                style={{ height: `${height}%` }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-[30px] border border-border/65 bg-[linear-gradient(180deg,rgba(52,211,153,0.12),rgba(255,255,255,0.68))] p-4 shadow-soft backdrop-blur-md dark:bg-[linear-gradient(180deg,rgba(52,211,153,0.14),rgba(15,23,42,0.9))]">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-mint">
                          AI recommendations
                        </p>
                        <p className="mt-2 text-xl font-semibold text-foreground">
                          Small nudges, right on time.
                        </p>
                        <p className="mt-3 text-sm leading-7 text-muted">
                          VitalSense points out recovery windows, smarter training timing, and better
                          sleep cues without overwhelming the user.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {heroMetrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-[26px] border border-border/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.72))] p-4 shadow-soft backdrop-blur-md dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.72))]"
                        >
                          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-accent">
                            {metric.label}
                          </p>
                          <p className="mt-2 text-2xl font-semibold text-foreground">{metric.value}</p>
                          <p className="mt-1 text-sm leading-6 text-muted">{metric.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative mt-4 grid gap-3 md:grid-cols-3">
                  {[
                    { label: "Trusted signal", value: "7-day battery" },
                    { label: "Privacy-first", value: "Local saved state" },
                    { label: "Mobile ready", value: "Touch-friendly" }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[24px] border border-border/60 bg-background/80 p-4 shadow-soft backdrop-blur-md"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute left-4 top-10 hidden xl:block">
              <FloatingMetric label="Heart Rate" value="72 BPM" />
            </div>
            <div className="pointer-events-none absolute right-4 top-16 hidden xl:block">
              <FloatingMetric label="Sleep Score" value="91" />
            </div>
            <div className="pointer-events-none absolute left-6 bottom-20 hidden xl:block">
              <FloatingMetric label="SpO2" value="98%" />
            </div>
            <div className="pointer-events-none absolute right-6 bottom-10 hidden xl:block">
              <FloatingMetric label="Stress" value="Low" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="w-36 rounded-[24px] border border-border/60 bg-card/86 p-3.5 shadow-soft backdrop-blur-xl">
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">{label}</p>
      <p className="mt-2 text-lg font-semibold text-foreground">{value}</p>
    </div>
  );
}
