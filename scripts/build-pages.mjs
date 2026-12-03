// Genera la versión de muestra ESTÁTICA para GitHub Pages en dist-pages/.
//   bun run build:pages                       (base por defecto: /Vortica-LandingPage/)
//   PAGES_BASE=/otro-repo/ bun run build:pages
// Compila el sitio, lo levanta un momento en local, guarda el HTML ya renderizado y copia
// los archivos estáticos. El formulario queda en "modo muestra" (no hay servidor en Pages).
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const base = (process.env.PAGES_BASE ?? "/Vortica-LandingPage/").replace(/\/?$/, "/");
const port = 4399;
const env = {
  ...process.env,
  PAGES_BASE: base,
  VITE_STATIC_DEMO: "true",
  NITRO_PRESET: "node-server",
  PORT: String(port),
};

rmSync(".output", { recursive: true, force: true });
rmSync("dist-pages", { recursive: true, force: true });

const build = spawnSync("npx", ["vite", "build"], { env, stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

const server = spawn("node", [".output/server/index.mjs"], { env, stdio: "ignore" });
try {
  let html = "";
  for (let i = 0; i < 40 && !html; i++) {
    await new Promise((r) => setTimeout(r, 250));
    try {
      const res = await fetch(`http://localhost:${port}${base}`);
      if (res.ok) html = await res.text();
    } catch {
      /* el servidor aún no está listo */
    }
  }
  if (!html.includes("Vórtica")) throw new Error("No se pudo renderizar la página de inicio.");

  const privacy = await fetch(`http://localhost:${port}${base}privacidad`).then((r) => r.text());

  mkdirSync("dist-pages", { recursive: true });
  cpSync(".output/public", "dist-pages", { recursive: true });
  writeFileSync("dist-pages/index.html", html);
  mkdirSync("dist-pages/privacidad", { recursive: true });
  writeFileSync("dist-pages/privacidad/index.html", privacy);
  writeFileSync("dist-pages/404.html", html); // enlaces desconocidos vuelven a la landing
  writeFileSync("dist-pages/.nojekyll", "");
  if (!existsSync("dist-pages/assets")) throw new Error("Faltan los assets compilados.");
  console.log(`\nListo: dist-pages/ (base ${base})`);
} finally {
  server.kill();
}
