# Tareas

- [x] Revertir el difuminado y corregir la tipografía y el texto del rótulo de la portada.
- [x] Añadir una entrada suave y accesible a cada sección.
- [x] Crear la sección «Quiénes somos» con Misión, Visión y Propósito usando los textos entregados.
- [x] Quitar «Valores» del plan: se publican solo Misión, Visión y Propósito.
- [x] Verificar escritorio, celular, pruebas y compilación; guardar los cambios.
- [x] Eliminar la tipografía monoespaciada restante en botones, WhatsApp, navegación y rótulos; unificar todo con DM Sans.
- [x] Hacer claramente perceptible y suave la animación de entrada de cada sección.
- [x] Verificar visualmente los cambios en escritorio y móvil, ejecutar pruebas y guardar.
- [x] Tipografía: títulos y rótulos en Montserrat (coincide con el logotipo) y texto en Inter.
- [x] Animación de entrada al cargar (menú y portada) y aparición suave por elemento al hacer scroll, con contadores en las métricas; respeta «reducir movimiento» y nunca deja contenido oculto.

- [x] Limpieza de dependencias de la plantilla original (vite.config propio, logo local en `public/`, páginas de error en español).
- [x] Pantalla de entrada con isotipo girando (una vez por sesión, se puede saltar con un clic).
- [x] Animaciones también con "reducir movimiento" activado (solo fundidos suaves).
- [x] Formulario vía `/api/contact`: la URL de Google Sheets queda en variable de entorno `GOOGLE_SCRIPT_URL`.
- [ ] Pegar la URL de implementación (termina en /exec) del Apps Script en `GOOGLE_SCRIPT_URL` (Netlify) y probar un envío.
- [ ] Al comprar el dominio: política de privacidad, aviso de cookies (solo si se agrega analítica/píxeles) y tipografías autoalojadas.
- [x] Footer: se quitó la línea "Presencial, viajes y videollamada", "viajes" fuera de modalidades y copyright centrado.
- [x] Pantalla de entrada blanca con el isotipo girando como bola; correo abre Gmail en computador; F5 vuelve al inicio.
- [x] Cifras de impacto con animación (contador escalonado + línea de acento) y escala de escritorio al 90 % (`font-size: 90%` desde 1024 px en `styles.css`).
- [x] Menú: "El Ecosistema" antes de "Nosotros". Confirmación del formulario rediseñada con animación (check que se dibuja + pasos).
- [x] Apps Script nuevo (cuenta de Vórtica, acceso "Cualquiera") conectado a la hoja CONTACTOS VORTICA WEB; `GOOGLE_SCRIPT_URL` configurada en Netlify y envío verificado en producción.
- [x] Versión de muestra estática para GitHub Pages (`bun run build:pages`, rama `gh-pages`).
- [x] Preparado para somosvortica.cl: URL canónica y metadatos (og:image), sitemap/robots, tipografías autoalojadas (sin Google Fonts), política de privacidad (/privacidad) y casilla de consentimiento en el formulario.
- [x] Publicado en Netlify (vortica-consultora.netlify.app) con somosvortica.cl vía Netlify DNS (nameservers cambiados en NIC Chile; pendiente propagación/HTTPS).
- [x] URL limpia: los enlaces del menú (#contacto, #servicios…) hacen scroll suave sin dejar "#…" en la barra de direcciones (`InPageLinks.tsx`).
- [x] Preparado para indexar: se quitó la sección "Casos reales" (testimonios y cifras +120 / +38% / 98%) y el enlace "Casos" del menú; título, descripción y metadatos sociales sin cifras; datos estructurados (JSON-LD ProfessionalService) y `robots: index, follow`.
- [x] Footer: íconos de Instagram y LinkedIn (enlaces directos a los perfiles) y `sameAs` en los datos estructurados; badge 'Powered by Netlify' desactivado desde el panel de Netlify.
