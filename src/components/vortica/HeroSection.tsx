import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import heroArchitecture from "@/assets/hero-architecture.webp";

// El orden de entrada se define con --i (ver .vortica-enter en styles.css).
const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[35rem] flex-col justify-center overflow-hidden bg-obsidian text-obsidian-foreground lg:min-h-[min(92vh,42.5rem)]"
    >
      <img
        src={heroArchitecture}
        alt=""
        aria-hidden="true"
        width={1792}
        height={1008}
        fetchPriority="high"
        decoding="async"
        className="vortica-enter-fade pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-95"
      />
      <div aria-hidden="true" className="vortica-hero-veil pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-14 lg:pt-28">
        <div className="max-w-4xl">
          <p className="vortica-section-label vortica-enter mb-5 text-glacial" style={order(0)}>
            Consultoría estratégica · Branding y crecimiento
          </p>

          <h1
            className="vortica-display vortica-enter text-[2.15rem] font-bold leading-[1.08] text-obsidian-foreground sm:text-[3.25rem] lg:text-[4.1rem]"
            style={order(1)}
          >
            Transformamos marcas en <span className="text-glacial">potencias comerciales</span>
          </h1>

          <p
            className="vortica-enter mt-6 max-w-xl text-base leading-relaxed text-obsidian-muted sm:text-lg"
            style={order(2)}
          >
            Estrategia de negocio, arquitectura de marca y marketing de alta conversión en un solo
            equipo. Ordenamos tu operación comercial y construimos el sistema que acelera tus
            ventas.
          </p>

          <div
            className="vortica-enter mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
            style={order(3)}
          >
            <a href="#contacto" className="vortica-btn-glacial px-7 py-4 text-sm sm:text-base">
              Iniciar diagnóstico corporativo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#servicios"
              className="border-b border-glacial/55 pb-1 text-sm font-semibold text-obsidian-foreground transition-colors hover:border-glacial hover:text-glacial sm:text-base"
            >
              Explorar soluciones
            </a>
          </div>

          <p
            className="vortica-enter mt-6 text-xs tracking-wide text-obsidian-muted sm:text-sm"
            style={order(4)}
          >
            Desde Concepción acompañamos pymes, startups y empresas en expansión en todo Chile.
          </p>
        </div>
      </div>
    </section>
  );
}
