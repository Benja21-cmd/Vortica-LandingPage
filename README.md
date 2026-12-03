# Vórtica · Landing

Sitio de Vórtica Consultora Estratégica. TanStack Start (React 19) + Tailwind v4 + Vite.

## Comandos

```bash
bun install        # instalar dependencias
bun run dev        # desarrollo en http://localhost:5173 (o el puerto que indique)
bun run build      # compilar para producción (por defecto, preset de Netlify → carpeta dist/)
bun run test       # pruebas
```

Para compilar para otro hosting: `NITRO_PRESET=vercel bun run build` (o `node-server`, `cloudflare-module`, etc.).

## Formulario de contacto (Google Sheets)

El formulario envía a `/api/contact` (servidor), que reenvía al Apps Script de Google Sheets.
La URL del script **no está en el código ni llega al navegador**: se define como variable de entorno.

1. Desarrollo: copia `.env.example` a `.env.local` y pega la URL en `GOOGLE_SCRIPT_URL` (el `.env.local` está en `.gitignore`: no se sube a GitHub).
2. Producción (Netlify): *Site configuration → Environment variables → `GOOGLE_SCRIPT_URL`*.

**Diagnóstico:** abre `/api/contact` en el sitio (por ejemplo `https://tu-sitio.netlify.app/api/contact`); debe responder `{"configured":true,"validUrl":true}`. Si `validUrl` es `false`, la variable tiene la URL del editor en vez de la de implementación (`https://script.google.com/macros/s/…/exec`). Tras cambiar variables en Netlify hay que volver a desplegar.

Incluye validación en servidor, campo trampa anti-bots y límite de envíos por IP.

## Estructura útil

- `src/data/vortica.ts` — todos los textos y datos de contacto.
- `src/components/vortica/` — secciones de la página, pantalla de entrada (`Splash.tsx`) y animaciones.
- `src/styles.css` — tokens de diseño, tipografía y animaciones.
- `src/routes/api/contact.ts` + `src/lib/contact-submit.ts` — envío del formulario.
- `roadmap.md` — pendientes.

## Versión de muestra (GitHub Pages)

Sitio estático sin servidor (el formulario queda en modo muestra). Se genera con:

```bash
bun run build:pages        # deja el sitio en dist-pages/ (base /Vortica-LandingPage/)
```

El contenido de `dist-pages/` se publica en la rama `gh-pages`
(Settings → Pages → Deploy from a branch → `gh-pages` / root).
Link: https://benja21-cmd.github.io/Vortica-LandingPage/
