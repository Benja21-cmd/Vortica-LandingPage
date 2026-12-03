import { CASE_STUDIES, IMPACT_METRICS, METHODOLOGY_STEPS } from "@/data/vortica";
import { RevealOnScroll } from "@/components/vortica/RevealOnScroll";
import { CountUp } from "@/components/vortica/CountUp";

const STEP_ACCENT_BARS = ["bg-glacial", "bg-primary", "bg-steel", "bg-foreground"] as const;

export function MethodologyAndCasesSection() {
  return (
    <>
      <section id="metodologia" className="bg-secondary/65 py-14 text-foreground sm:py-16 lg:py-20">
        <RevealOnScroll className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="vortica-item max-w-2xl">
            <p className="vortica-section-label text-primary">Metodología de trabajo</p>
            <h2 className="vortica-display mt-3 text-[1.65rem] font-bold leading-[1.15] text-foreground sm:text-[2rem] lg:text-[2.35rem]">
              Cuatro etapas, de la claridad al crecimiento sostenido
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
              Un enfoque metódico y transparente con checkpoints semanales que da certidumbre a cada
              peso invertido.
            </p>
          </div>

          <ol className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-11 lg:grid-cols-4 lg:gap-7">
            {METHODOLOGY_STEPS.map((item, idx) => (
              <li key={item.step} className="vortica-item flex flex-col">
                <div
                  aria-hidden="true"
                  className={`vortica-bar h-[3px] w-full ${STEP_ACCENT_BARS[idx] ?? "bg-primary"}`}
                />
                <span className="vortica-display mt-5 text-3xl font-extrabold tabular-nums text-primary sm:text-4xl">
                  {item.step}
                </span>
                <h3 className="vortica-display mt-3 text-lg font-bold text-foreground sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </RevealOnScroll>
      </section>

      <section id="casos" className="bg-background py-14 text-foreground sm:py-16 lg:py-20">
        <RevealOnScroll className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="vortica-item max-w-xl">
              <p className="vortica-section-label text-primary">Casos reales &amp; trayectoria</p>
              <h2 className="vortica-display mt-3 text-[1.65rem] font-bold leading-[1.15] text-foreground sm:text-[2rem] lg:text-[2.35rem]">
                Empresas que ya escalaron su estrategia con Vórtica
              </h2>
            </div>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-5 sm:grid-cols-4 lg:border-t-0 lg:pt-0">
              {IMPACT_METRICS.map((metric) => (
                <div key={metric.label} className="vortica-item flex flex-col">
                  <dd className="vortica-display text-3xl font-bold leading-none tabular-nums text-foreground sm:text-[2.25rem]">
                    <CountUp value={metric.value} />
                  </dd>
                  <span
                    aria-hidden="true"
                    className="vortica-bar mt-3 block h-[3px] w-9 rounded-full bg-primary"
                  />
                  <dt className="mt-2.5 text-xs leading-snug text-muted-foreground">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 lg:mt-11 lg:grid-cols-3">
            {CASE_STUDIES.map((item) => (
              <figure
                key={item.author}
                className="vortica-item flex flex-col justify-between rounded-lg border border-border bg-card p-6 sm:p-7"
              >
                <div>
                  <div className="border-b border-border pb-4">
                    <span className="font-sans text-xs uppercase tracking-[0.12em] text-muted-foreground">
                      {item.sector}
                    </span>
                  </div>
                  <p className="vortica-display mt-4 text-lg font-bold text-primary sm:text-xl">
                    {item.outcome}
                  </p>
                  <blockquote className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-[0.95rem]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-display text-sm font-bold text-foreground">{item.author}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.role} · {item.sector}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
