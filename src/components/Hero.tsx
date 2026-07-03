import { ProductActions } from "@/components/ProductActions";
import { Reveal } from "@/components/Reveal";

const proofChips = [
  "AI insight UI",
  "Webhook-ready form",
  "Dark mode",
  "PageSpeed-ready"
] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-8 sm:pt-12 lg:pt-14">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_10%,rgba(37,99,235,0.26),transparent_22%),radial-gradient(circle_at_84%_14%,rgba(34,211,238,0.2),transparent_20%),radial-gradient(circle_at_76%_78%,rgba(52,211,153,0.16),transparent_18%)]" />
      <div className="absolute inset-x-0 top-10 -z-10 mx-auto h-[26rem] w-[min(70rem,92vw)] rounded-full bg-accent/15 blur-[120px]" />

      <div className="section-shell grid w-full items-center gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(420px,560px)] lg:gap-16 lg:py-24 xl:py-28">
        <div className="min-w-0 max-w-2xl">
          <Reveal>
            <div className="space-y-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/20 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-cyan-100 backdrop-blur-xl">
                Smart Health Tracker 2026
              </span>

              <div className="space-y-6">
                <h1 className="max-w-[12ch] text-[clamp(3.35rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-foreground">
                  Your health,{" "}
                  <span className="gradient-shift bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300 bg-clip-text text-transparent">
                    intelligently understood.
                  </span>
                </h1>
                <p className="max-w-xl text-lg leading-8 text-muted sm:text-xl">
                  VitalSense turns heart rate, sleep, stress, and activity data into clear AI-powered
                  wellness actions.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-accent via-blue-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(37,99,235,0.28)] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Get Early Access
              </a>
              <a
                href="#insights"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-border/70 bg-card/72 px-6 py-3 text-sm font-semibold text-foreground shadow-soft transition hover:-translate-y-0.5 hover:border-accent/30 hover:bg-card"
              >
                View Health OS Demo
              </a>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-6 flex flex-wrap gap-2">
              {proofChips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center rounded-full border border-border/60 bg-white/70 px-3 py-2 text-xs font-medium text-foreground shadow-soft backdrop-blur-xl dark:bg-white/6 dark:text-slate-100"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-6 max-w-2xl">
              <ProductActions />
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] min-w-0">
          <div className="absolute left-0 top-10 h-24 w-24 rounded-full bg-cyan-300/20 blur-3xl float" />
          <div className="absolute right-6 top-4 h-32 w-32 rounded-full bg-accent/20 blur-3xl glow-pulse" />

          <Reveal delay={120}>
            <div className="relative">
              <div className="border-shimmer absolute inset-0 rounded-[40px] bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0))] p-[1px]" />
              <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,17,31,0.92),rgba(15,23,42,0.84))] p-4 shadow-[0_32px_110px_rgba(2,8,23,0.4)] backdrop-blur-2xl sm:p-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.2),transparent_24%)]" />
                <div className="relative grid gap-4">
                  <div className="grid gap-4 lg:grid-cols-[1fr_0.82fr]">
                    <div className="rounded-[30px] border border-white/10 bg-white/6 p-4 text-white backdrop-blur-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-cyan-200/75">
                            Live Dashboard
                          </p>
                          <p className="mt-2 text-lg font-semibold">Recovery snapshot</p>
                        </div>
                        <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-emerald-200">
                          Synced
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-center">
                        <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-cyan-300/20 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.2),rgba(37,99,235,0.08)_58%,transparent_70%)] sm:h-44 sm:w-44">
                          <div className="absolute inset-4 rounded-full border border-white/10" />
                          <div className="absolute inset-7 rounded-full border border-cyan-300/20" />
                          <div className="absolute inset-0 rounded-full border border-cyan-300/10 glow-pulse" />
                          <div className="text-center">
                            <p className="text-[10px] uppercase tracking-[0.34em] text-cyan-100/70">
                              Sleep score
                            </p>
                            <p className="mt-2 text-5xl font-semibold tracking-[-0.06em]">91</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <MiniMetric label="Heart Rate" value="72 BPM" />
                        <MiniMetric label="Stress" value="Low" />
                        <MiniMetric label="SpO2" value="98%" />
                        <MiniMetric label="Recovery" value="86%" />
                      </div>
                    </div>

                    <div className="grid gap-4">
                      <div className="rounded-[30px] border border-white/10 bg-white/6 p-4 text-white backdrop-blur-xl">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                          Wearable band
                        </p>
                        <div className="mt-4 flex items-center justify-center">
                          <div className="flex h-28 w-full max-w-[18rem] items-center justify-between rounded-[999px] border border-white/10 bg-[linear-gradient(180deg,#111827,#050b18)] px-4 shadow-inner">
                            <div className="h-14 w-14 rounded-full border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.24),rgba(37,99,235,0.08))]" />
                            <div className="flex flex-col items-end">
                              <span className="text-[10px] uppercase tracking-[0.32em] text-slate-400">
                                VitalSense
                              </span>
                              <span className="mt-2 text-2xl font-semibold">98%</span>
                              <span className="text-xs text-slate-400">Battery optimized</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-[30px] border border-white/10 bg-white/6 p-4 text-white backdrop-blur-xl">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                          AI recommendation
                        </p>
                        <p className="mt-3 text-xl font-semibold tracking-[-0.03em]">
                          Train later today for a better recovery curve.
                        </p>
                        <p className="mt-3 text-sm leading-7 text-slate-300">
                          The system is nudging you toward a lighter morning and a stronger evening window.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <FloatingCard label="7-day battery" value="Trusted signal" />
                    <FloatingCard label="Privacy-first" value="Local saved state" />
                    <FloatingCard label="Mobile-ready" value="Touch-friendly" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="pointer-events-none absolute inset-x-10 top-14 hidden h-px bg-gradient-to-r from-transparent via-cyan-200/20 to-transparent xl:block" />
          <div className="pointer-events-none absolute -inset-x-4 bottom-2 hidden h-24 rounded-[48px] bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_65%)] blur-2xl xl:block" />
        </div>
      </div>
    </section>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
      <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/70">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">{value}</p>
    </div>
  );
}

function FloatingCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-background/82 p-4 text-foreground backdrop-blur-xl dark:bg-white/8 dark:text-white">
      <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-accent">{label}</p>
      <p className="mt-2 text-sm leading-6 text-foreground/90 dark:text-white/90">{value}</p>
    </div>
  );
}
