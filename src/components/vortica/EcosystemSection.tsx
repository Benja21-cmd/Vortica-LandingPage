import ecosystemEditorial from "@/assets/ecosystem-editorial.webp";
import { ECOSYSTEM_ASSETS } from "@/data/vortica";
import { RevealOnScroll } from "@/components/vortica/RevealOnScroll";

export function EcosystemSection() {
  return (
    <section id="ecosistema" className="bg-background py-14 text-foreground sm:py-16 lg:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="vortica-item">
              <p className="vortica-section-label text-primary">El Ecosistema Vórtica</p>
              <h2 className="vortica-display mt-3 text-[1.65rem] font-bold leading-[1.15] text-foreground sm:text-[2rem] lg:text-[2.35rem]">
                No entregamos recomendaciones. Entregamos sistemas que funcionan.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Cada proyecto culmina con activos corporativos tangibles que elevan de inmediato la
                valoración de tu marca y que tu equipo puede operar desde el primer día.
              </p>
            </div>

            <figure className="vortica-item mt-6 overflow-hidden rounded-lg border border-border bg-card">
              <img
                src={ecosystemEditorial}
                alt="Manual de marca corporativo y herramientas de arquitectura estratégica de Vórtica"
                className="aspect-[16/9] max-h-48 w-full object-cover object-center sm:max-h-56 lg:aspect-[4/3] lg:max-h-none"
                width={1400}
                height={1050}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7 lg:pl-6">
            <ol className="divide-y divide-border border-y border-border">
              {ECOSYSTEM_ASSETS.map((asset) => (
                <li
                  key={asset.index}
                  className="vortica-item grid grid-cols-1 gap-2.5 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-6 sm:py-7"
                >
                  <span className="font-sans text-sm font-medium tracking-widest text-primary">
                    {asset.index}
                  </span>
                  <div>
                    <h3 className="vortica-display text-xl font-bold text-foreground sm:text-2xl">
                      {asset.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {asset.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
