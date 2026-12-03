import { useEffect, useRef, type ReactNode } from "react";

type RevealOnScrollProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Anima cada elemento `.vortica-item` de forma individual cuando entra en pantalla.
 *
 * - Solo usa opacidad y desplazamiento (compuesto por GPU): no bloquea el scroll.
 * - Cada elemento se revela una sola vez; luego se deja de observar.
 * - Los elementos que aparecen a la vez se escalonan (máx. 4 pasos) para que
 *   nada espere más de ~0.3 s.
 * - Con "reducir movimiento" el CSS quita el desplazamiento y deja solo un fundido suave.
 * - Sin IntersectionObserver o si algo falla, todo se muestra de inmediato: el contenido
 *   nunca queda oculto.
 */
export function RevealOnScroll({ children, className }: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const items = Array.from(container.querySelectorAll<HTMLElement>(".vortica-item"));
    const showAll = () => items.forEach((el) => el.setAttribute("data-visible", "true"));

    if (typeof IntersectionObserver === "undefined") {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        entering.forEach((entry, index) => {
          const el = entry.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(index, 4) * 80}ms`;
          el.setAttribute("data-visible", "true");
          observer.unobserve(el);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -4% 0px" },
    );

    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
