import { useEffect } from "react";

/**
 * Los enlaces internos del menú (#contacto, #servicios…) hacen scroll suave a la sección
 * SIN escribir el "#…" en la barra de direcciones: la URL se queda limpia (somosvortica.cl).
 */
export function InPageLinks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.target === "_blank") return;

      const raw = anchor.getAttribute("href") ?? "";
      if (raw.length < 2) return;

      let id = raw.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // se usa el id tal cual
      }

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

      if (id === "inicio") {
        window.scrollTo({ top: 0, behavior });
      } else {
        target.scrollIntoView({ behavior, block: "start" });
      }

      // Accesibilidad: el foco pasa a la sección sin mover la pantalla otra vez.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });

      // Si la URL ya tenía un "#…" (por ejemplo de un enlace compartido), se limpia.
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
