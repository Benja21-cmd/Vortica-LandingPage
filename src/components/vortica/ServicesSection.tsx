import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/vortica";
import { RevealOnScroll } from "@/components/vortica/RevealOnScroll";

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="border-y border-obsidian-border bg-obsidian py-14 text-obsidian-foreground sm:py-16 lg:py-20"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="vortica-item max-w-2xl">
            <p className="vortica-section-label text-glacial">Qué hacemos</p>
            <h2 className="vortica-display mt-3 text-[1.65rem] font-bold leading-[1.15] text-obsidian-foreground sm:text-[2rem] lg:text-[2.35rem]">
              Seis áreas, una sola estrategia comercial
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-obsidian-muted">
              Contrata lo que necesitas hoy y suma áreas a medida que escalas. Todo trabaja
              conectado bajo una misma arquitectura.
            </p>
          </div>
          <div className="vortica-item self-start lg:self-end">
            <a href="#contacto" className="vortica-btn-glacial px-6 py-3.5 text-sm">
              Solicitar diagnóstico
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-11 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.code} className="vortica-item">
              <article className="vortica-service-card flex h-full flex-col justify-between rounded-lg p-6 sm:p-7">
                <div>
                  <p className="font-sans text-xs tracking-[0.14em] text-glacial">{service.code}</p>
                  <h3 className="vortica-display mt-3 text-xl font-bold leading-snug text-obsidian-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-obsidian-muted">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-obsidian-border pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-obsidian-foreground/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-glacial"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
