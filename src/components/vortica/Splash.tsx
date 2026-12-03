import { useEffect } from "react";
import { LOGO_SRC } from "@/data/vortica";

/**
 * Pantalla de entrada: el isotipo gira como una bola sobre fondo blanco, aparece "Vórtica · Consultora estratégica" y se
 * levanta para mostrar la página. La animación vive en CSS (styles.css); el script del
 * <head> decide si se muestra (una vez por sesión). Aquí solo se añade el "toca para saltar".
 */
export function Splash() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("splash-active")) return;

    const skip = () => root.classList.add("splash-skip");
    const el = document.getElementById("vortica-splash");
    el?.addEventListener("click", skip);

    // Respaldo: si algo falló, a los 4 s se retira del todo.
    const failsafe = window.setTimeout(() => root.classList.remove("splash-active"), 4000);
    return () => {
      el?.removeEventListener("click", skip);
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <div id="vortica-splash" className="vortica-splash" role="presentation" aria-hidden="true">
      <div className="vortica-splash__stage">
        <img
          src={LOGO_SRC}
          alt=""
          width={160}
          height={153}
          className="vortica-splash__mark"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="vortica-splash__text">
        <span className="vortica-splash__name">VÓRTICA</span>
        <span className="vortica-splash__tag">Consultora estratégica</span>
      </div>
    </div>
  );
}
