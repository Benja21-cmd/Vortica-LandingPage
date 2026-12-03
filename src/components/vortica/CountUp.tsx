import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** Valor final tal como se muestra, p. ej. "+120", "+38%", "98%". */
  value: string;
  durationMs?: number;
};

const VALUE_PATTERN = /^(\D*)(\d+)(.*)$/;

/**
 * Cuenta desde 0 hasta el valor final al entrar en pantalla.
 * El texto final es el valor inicial (SSR / sin JS), y un
 * duplicado invisible reserva el ancho para que el diseño no se mueva.
 */
export function CountUp({ value, durationMs = 1700 }: CountUpProps) {
  const match = VALUE_PATTERN.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || typeof IntersectionObserver === "undefined") return;

    // Parte en 0 mientras el bloque aún está invisible, para que no haya salto al empezar.
    setCurrent(0);

    const target = Number(match[2]);
    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        // Pequeña espera para que el número arranque cuando el bloque ya se está viendo.
        const start = performance.now() + 250;
        const tick = (now: number) => {
          const progress = Math.min(Math.max((now - start) / durationMs, 0), 1);
          // Sale rápido y frena suave al llegar (easeOutExpo).
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          setCurrent(Math.round(target * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, durationMs]);

  if (!match) return <>{value}</>;

  const [, prefix, , suffix] = match;
  const shown = current === null ? value : `${prefix}${current}${suffix}`;

  return (
    <span ref={ref} className="inline-grid">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {shown}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
