import { METHODOLOGY_STEPS } from "@/data/vortica";
import { RevealOnScroll } from "@/components/vortica/RevealOnScroll";

const STEP_ACCENT_BARS = ["bg-glacial", "bg-primary", "bg-steel", "bg-foreground"] as const;

export function MethodologySection() {
  return (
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
  );
}
