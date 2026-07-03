import { footerLinks } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-border/60 bg-background/72 backdrop-blur-xl">
      <div className="section-shell grid gap-8 py-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-xl">
          <p className="text-lg font-semibold tracking-[-0.04em] text-foreground">VitalSense</p>
          <p className="mt-3 max-w-lg text-sm leading-7 text-muted">
            A premium smart health tracker for modern living, built to make wellness easier to
            understand and act on every day.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-2 sm:justify-end" aria-label="Footer">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-border/60 bg-card/70 px-4 py-2 text-sm font-medium text-muted transition hover:border-accent/30 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-border/60 px-4 py-5 text-center text-xs text-muted sm:px-6 lg:px-8">
        © {new Date().getFullYear()} VitalSense. Built for Vercel deployment.
      </div>
    </footer>
  );
}
