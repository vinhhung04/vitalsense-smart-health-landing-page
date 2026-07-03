import { specRows } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

export function Specs() {
  return (
    <section id="specs" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <SectionHeader
          eyebrow="Technical Specifications"
          title="A clean spec grid that still feels premium."
          description="The information stays scannable, responsive, and polished without falling back to a basic table."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {specRows.map((row) => (
            <Card
              key={row.label}
              className="group relative overflow-hidden border border-border/60 transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_78px_rgba(37,99,235,0.1)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.1),transparent_26%)] opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex h-full flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-[10px] font-semibold tracking-[0.28em] text-accent">
                    {row.badge}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                    Spec
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
                    {row.label}
                  </p>
                  <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                    {row.value}
                  </p>
                </div>

                <div className="mt-auto h-px bg-gradient-to-r from-accent/45 via-cyan-300/55 to-transparent" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
