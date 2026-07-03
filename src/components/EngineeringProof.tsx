import { engineeringProofCards } from "@/lib/constants";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EngineeringProof() {
  return (
    <section id="proof" className="section-shell section-stack">
      <Reveal>
        <SectionHeader
          eyebrow="Engineering Proof"
          title="Built like a real product, not a static mockup."
          description="This section connects the visual polish to the technical execution behind it."
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {engineeringProofCards.map((card, index) => (
          <Reveal key={card.title} delay={index * 80}>
            <article className="group h-full rounded-[28px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.74))] p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_80px_rgba(37,99,235,0.12)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(15,23,42,0.82))]">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-[10px] font-semibold tracking-[0.28em] text-accent">
                  {card.mark}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                  Proof
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.04em] text-foreground">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
              <div className="mt-5 h-px bg-gradient-to-r from-accent/50 via-cyan-300/60 to-transparent" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
