// Guarda como archivos estáticos las páginas fijas del sitio, después de `vite build`.
//   bun run build   →   vite build && node scripts/prerender.mjs
// Netlify sirve primero los archivos estáticos (preferStatic) y solo usa la función del
// servidor para lo que no existe como archivo (por ejemplo /api/contact). Así la portada y
// la política de privacidad salen directo de la red de Netlify, sin armarse en cada visita.
// Si algo falla, el sitio sigue funcionando igual: simplemente se arma en el servidor.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ssrEntry = resolve(".netlify/functions-internal/server/_ssr/ssr.mjs");
if (!existsSync(ssrEntry) || !existsSync("dist")) {
  console.log("[prerender] Sin salida de Netlify (otro destino): se omite.");
  process.exit(0);
}

const SITE = "https://somosvortica.cl";
const ROUTES = ["/", "/privacidad"];

try {
  const mod = await import(pathToFileURL(ssrEntry).href);
  const app = mod.default ?? mod;
  for (const route of ROUTES) {
    const res = await app.fetch(new Request(`${SITE}${route}`));
    const html = await res.text();
    if (res.status !== 200 || !html.includes("<!DOCTYPE html>") || !html.includes("Vórtica")) {
      throw new Error(`${route}: respuesta inesperada (${res.status})`);
    }
    // "/" → dist/index.html; "/privacidad" → dist/privacidad.html (sin carpeta: así Netlify la
    // sirve en /privacidad sin redirigir a /privacidad/).
    const file = route === "/" ? "dist/index.html" : `dist${route}.html`;
    mkdirSync("dist", { recursive: true });
    writeFileSync(file, html);
    console.log(`[prerender] ${route} → ${file} (${Math.round(html.length / 1024)} KB)`);
  }
} catch (error) {
  console.warn("[prerender] No se pudo generar el HTML estático; se usará el servidor.", error);
}
