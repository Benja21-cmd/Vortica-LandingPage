// Tipografías alojadas en el propio sitio (sin pedir nada a Google Fonts).
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "@fontsource/montserrat/latin-800.css";
import inter400 from "@fontsource/inter/files/inter-latin-400-normal.woff2?url";
import montserrat700 from "@fontsource/montserrat/files/montserrat-latin-700-normal.woff2?url";
import montserrat800 from "@fontsource/montserrat/files/montserrat-latin-800-normal.woff2?url";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Splash } from "@/components/vortica/Splash";
import { InPageLinks } from "@/components/vortica/InPageLinks";

import appCss from "../styles.css?url";
import { Toaster } from "../components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o fue movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          No pudimos cargar esta página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo salió mal de nuestro lado. Puedes intentar recargar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Cada ruta de contenido define además su propio head(). No agregar og:image aquí: lo
    // heredarían todas las páginas que no tengan el suyo.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Vórtica · Consultora Estratégica" },
      {
        name: "description",
        content:
          "Consultoría estratégica, arquitectura de marca y performance marketing enfocado en acelerar el crecimiento comercial en Chile.",
      },
      { name: "author", content: "Vórtica Consultoría Estratégica" },
      { property: "og:title", content: "Vórtica · Consultora Estratégica" },
      {
        property: "og:description",
        content:
          "Consultoría estratégica, arquitectura de marca y performance marketing enfocado en acelerar el crecimiento comercial en Chile.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Se ejecuta antes de pintar: al recargar vuelve al inicio, activa los estados iniciales de las animaciones de scroll
    // (si la página no se hidrata en 6 s se retiran y todo queda visible) y decide si se
    // muestra la pantalla de entrada (solo la primera vez de cada sesión).
    scripts: [
      {
        children:
          "(function(d){var h=d.documentElement;h.classList.add('js');try{history.scrollRestoration='manual';var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){if(location.hash)history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0)}}catch(e){}try{if(!sessionStorage.getItem('vortica-splash')){sessionStorage.setItem('vortica-splash','1');h.classList.add('splash-active')}}catch(e){h.classList.add('splash-active')}setTimeout(function(){if(!h.classList.contains('reveal-ready'))h.classList.remove('js','splash-active')},6000)})(document)",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Tipografías del primer pantallazo: se piden desde el inicio en vez de esperar al CSS.
      ...[inter400, montserrat700, montserrat800].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href,
        crossOrigin: "anonymous" as const,
      })),
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.ico`, sizes: "48x48" },
      {
        rel: "icon",
        type: "image/png",
        href: `${import.meta.env.BASE_URL}favicon-96.png`,
        sizes: "96x96",
      },
      {
        rel: "icon",
        type: "image/png",
        href: `${import.meta.env.BASE_URL}favicon-192.png`,
        sizes: "192x192",
      },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png` },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <Splash />
        {children}
        {/* Muestra de inmediato los bloques que ya están en pantalla (sin esperar a que cargue
            todo el JavaScript); el resto sigue apareciendo al hacer scroll. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var h=window.innerHeight;document.querySelectorAll('.vortica-item').forEach(function(e){if(e.getBoundingClientRect().top<h*0.96)e.setAttribute('data-visible','true')})}catch(e){}})()",
          }}
        />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <InPageLinks />
      <Toaster position="bottom-right" />
    </QueryClientProvider>
  );
}
