import { createFileRoute } from "@tanstack/react-router";
import { contactConfigStatus, handleContactSubmission } from "@/lib/contact-submit";

// Recibe el formulario y lo reenvía a Google Sheets desde el servidor, así la URL del
// Apps Script nunca se expone en el navegador. Se configura con GOOGLE_SCRIPT_URL.
export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      // Diagnóstico: abre /api/contact en el navegador para ver si el servidor tiene la
      // variable configurada (no muestra la URL).
      GET: async () =>
        Response.json(contactConfigStatus(), { headers: { "Cache-Control": "no-store" } }),
      POST: async ({ request }) => {
        const { status, body } = await handleContactSubmission(request);
        return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
      },
    },
  },
});
