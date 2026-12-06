import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LOGO_SRC, NAV_LINKS } from "@/data/vortica";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`vortica-nav-enter fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-obsidian/94 backdrop-blur-md border-b border-obsidian-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#inicio"
          className="group flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-glacial"
        >
          <img
            src={LOGO_SRC}
            alt="Logo Vórtica"
            width={320}
            height={305}
            className="h-10 w-10 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(127,221,230,0.22)] transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-[0.15em] text-obsidian-foreground sm:text-[1.25rem]">
              VÓRTICA
            </span>
            <span className="mt-1 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-glacial/85">
              Consultora estratégica
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-obsidian-muted transition-colors hover:text-obsidian-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#contacto" className="vortica-btn-glacial px-5 py-2.5 text-sm">
            Agendar consultoría
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-obsidian-foreground lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-obsidian-border bg-obsidian px-5 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-obsidian-foreground transition-colors hover:text-glacial"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="vortica-btn-glacial mt-2 w-full py-3.5 text-sm"
            >
              Agendar consultoría
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
