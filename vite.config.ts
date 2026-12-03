import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Dónde se publica: Netlify por defecto. Para otro destino define NITRO_PRESET
// (por ejemplo "vercel", "cloudflare-module" o "node-server") al compilar.
const DEPLOY_PRESET = process.env["NITRO_PRESET"] ?? "netlify";

export default defineConfig(({ command, mode }) => {
  // Hace que las variables privadas de `.env` / `.env.local` (sin prefijo VITE_) lleguen al
  // código del servidor en desarrollo. Las variables reales del sistema tienen prioridad.
  Object.assign(process.env, { ...loadEnv(mode, process.cwd(), ""), ...process.env });

  return {
    resolve: {
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        // src/server.ts envuelve el servidor para mostrar una página de error propia.
        server: { entry: "server" },
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
      }),
      ...(command === "build" ? [nitro({ preset: DEPLOY_PRESET })] : []),
      viteReact(),
    ],
  };
});
