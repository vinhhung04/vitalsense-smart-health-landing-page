"use client";

import { useState } from "react";
import { dashboardTabs } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

type TabId = (typeof dashboardTabs)[number]["id"];

export function InteractiveDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>("sleep");
  const current = dashboardTabs.find((tab) => tab.id === activeTab) ?? dashboardTabs[0];

  return (
    <section id="insights" className="section-shell section-stack">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <SectionHeader
            eyebrow="Interactive Dashboard"
            title="A live Health OS that reacts as you explore it."
            description="This is the signature feature: a responsive dashboard with state changes, calm animation, and real product-feeling feedback."
          />
        </Reveal>

        <Reveal delay={120}>
          <article className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,17,31,0.98),rgba(15,23,42,0.96))] p-4 shadow-[0_30px_100px_rgba(2,8,23,0.28)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.24),transparent_24%)]" />
            <div className="relative grid gap-4 lg:grid-cols-[0.4fr_0.6fr]">
              <div className="rounded-[28px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-cyan-200/80">
                      Health OS
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-white">Live insights</h3>
                  </div>
                  <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-emerald-200">
                    Active
                  </div>
                </div>

                <div className="mt-5 grid gap-2" role="tablist" aria-label="Health dashboard tabs">
                  {dashboardTabs.map((tab) => {
                    const selected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex min-h-11 items-center justify-between rounded-2xl border px-4 py-3 text-left transition duration-300 ${
                          selected
                            ? "border-cyan-300/35 bg-white/12 text-white shadow-[0_16px_45px_rgba(37,99,235,0.15)]"
                            : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-300/20 hover:bg-white/10"
                        }`}
                      >
                        <span className="text-sm font-medium">{tab.label}</span>
                        <span
                          className={`text-xs uppercase tracking-[0.3em] ${
                            selected ? "text-white/70" : "text-slate-300/70"
                          }`}
                        >
                          {tab.status}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(2,6,23,0.8))] p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-cyan-200/75">
                      {current.metricLabel}
                    </p>
                    <p className="mt-2 text-[clamp(2.5rem,7vw,4.5rem)] font-semibold tracking-[-0.06em] text-white">
                      {current.metric}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-emerald-200">
                      {current.status}
                    </span>
                    <span className="text-xs uppercase tracking-[0.24em] text-slate-400">
                      AI interpreted
                    </span>
                  </div>
                </div>

                <div className="mt-5 rounded-[26px] border border-white/10 bg-white/6 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/75">
                    Insight
                  </p>
                  <p className="mt-2 text-lg leading-8 text-white/90">{current.insight}</p>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto]">
                  <DashboardChart values={current.chart} activeTab={activeTab} />
                  <div className="grid gap-3">
                    <MiniSignal label="Recovery" value="86%" />
                    <MiniSignal label="Focus" value="High" />
                    <MiniSignal label="Readiness" value="92" />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function DashboardChart({
  values,
  activeTab
}: {
  values: readonly number[];
  activeTab: TabId;
}) {
  const chartColor =
    activeTab === "sleep"
      ? "from-cyan-300 via-blue-400 to-emerald-300"
      : activeTab === "stress"
        ? "from-emerald-300 via-cyan-300 to-blue-400"
        : activeTab === "heart"
          ? "from-sky-300 via-cyan-300 to-indigo-300"
          : "from-cyan-300 via-emerald-300 to-blue-400";

  return (
    <div className="rounded-[26px] border border-white/10 bg-white/6 p-4">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-200/75">
          Trend
        </p>
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">7 days</p>
      </div>
      <div className="mt-4 flex h-44 items-end gap-2">
        {values.map((value, index) => (
          <div key={`${activeTab}-${index}`} className="flex-1">
            <div className="flex h-36 items-end rounded-2xl bg-white/5 p-2">
              <div
                className={`w-full rounded-full bg-gradient-to-t ${chartColor} shadow-[0_12px_30px_rgba(34,211,238,0.18)] transition-all duration-500`}
                style={{ height: `${value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniSignal({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-200/70">
        {label}
      </p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}
