import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/vortica/WhatsAppIcon";
import { CONTACT_CONFIG, LOGO_SRC, NAV_LINKS, SOCIAL_LINKS } from "@/data/vortica";
import { EmailLink } from "@/components/vortica/EmailLink";

const FOOTER_PILLARS = [
  "DIAGNÓSTICO SIN COSTO",
  "CONCEPCIÓN Y TODO CHILE",
  "ESTRATEGIA, MARCA Y GROWTH",
  "ENTREGABLES MEDIBLES",
] as const;

const FOOTER_NAV = [
  { label: "Inicio", href: "#inicio" },
  ...NAV_LINKS,
  { label: "Contacto", href: "#contacto" },
] as const;

const SOCIAL_ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-[1.15rem] w-[1.15rem]",
  "aria-hidden": true,
} as const;

function InstagramIcon() {
  return (
    <svg {...SOCIAL_ICON_PROPS}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg {...SOCIAL_ICON_PROPS}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  { label: "Instagram de Vórtica", href: SOCIAL_LINKS.instagram, Icon: InstagramIcon },
  { label: "LinkedIn de Vórtica", href: SOCIAL_LINKS.linkedin, Icon: LinkedinIcon },
] as const;

export function Footer() {
  return (
    <>
      <footer className="border-t-2 border-foreground bg-card text-foreground">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 gap-9 md:grid-cols-12 md:gap-10 lg:gap-16">
            <div className="md:col-span-4">
              <a href="#inicio" className="inline-flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-obsidian p-1.5">
                  <img
                    src={LOGO_SRC}
                    alt="Logo Vórtica"
                    width={320}
                    height={305}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </span>
                <div className="flex flex-col leading-none">
                  <span className="font-display text-lg font-extrabold tracking-[0.15em] text-foreground">
                    VÓRTICA
                  </span>
                  <span className="mt-1 font-sans text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                    Consultora estratégica
                  </span>
                </div>
              </a>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:mt-5">
                Consultora de Concepción dedicada al diseño estratégico, posicionamiento corporativo
                y arquitectura de marketing para acelerar el crecimiento comercial de tu empresa.
              </p>

              <ul className="mt-5 space-y-2 sm:mt-6 sm:space-y-2.5">
                {FOOTER_PILLARS.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-3 font-sans text-[0.7rem] tracking-[0.13em] text-foreground/80"
                  >
                    <span aria-hidden="true" className="h-px w-3.5 shrink-0 bg-foreground/60" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="border-b border-border pb-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-foreground">
                Navegación
              </h3>
              <ul className="divide-y divide-border/75">
                {FOOTER_NAV.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="block py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="border-b border-border pb-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-foreground">
                Contáctanos
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Respuesta garantizada en menos de{" "}
                <strong className="font-semibold text-foreground">24 horas hábiles</strong>.
                Conversemos sobre los objetivos comerciales de tu marca.
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{CONTACT_CONFIG.whatsappDisplay}</span>
                </a>
                <EmailLink className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{CONTACT_CONFIG.email}</span>
                </EmailLink>
              </div>

              <div className="mt-6">
                <a
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center border border-foreground px-7 py-3 font-sans text-sm font-semibold tracking-normal text-foreground transition-colors hover:bg-foreground hover:text-card sm:w-auto"
                >
                  WhatsApp
                </a>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {SOCIAL_ITEMS.map(({ label, href, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/70 text-foreground transition-colors hover:bg-foreground hover:text-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glacial"
                  >
                    <Icon />
                  </a>
                ))}
              </div>

              <div className="mt-7 border-t border-border pt-4 sm:mt-8">
                <p className="font-sans text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Modalidades de trabajo
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Planes mensuales · Proyectos cerrados · Concepción y videollamadas
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border pb-14 pt-5 text-center text-xs text-muted-foreground sm:mt-10 sm:pb-0 sm:pt-6">
            <span>© 2026 Vórtica Consultoría Estratégica · Todos los derechos reservados.</span>
            <span aria-hidden="true"> · </span>
            <Link
              to="/privacidad"
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Política de privacidad
            </Link>
          </div>
        </div>
      </footer>

      <a
        href={CONTACT_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glacial sm:bottom-5 sm:right-5 sm:h-13 sm:w-13"
      >
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </>
  );
}
