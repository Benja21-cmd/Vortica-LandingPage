import { CONTACT_LIMITS, validateContactForm, type ContactFormValues } from "./contact-validation";

/**
 * Lógica del envío del formulario (solo se usa en el servidor, desde /api/contact).
 * La URL del Apps Script / Google Sheets vive únicamente en la variable de entorno
 * GOOGLE_SCRIPT_URL: nunca llega al navegador.
 */

export type ContactResult = { status: number; body: { ok: boolean; error?: string } };

const RATE_LIMIT_MAX = 5; // envíos
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // por 10 minutos y por IP
const UPSTREAM_TIMEOUT_MS = 10_000;

const hits = new Map<string, number[]>();

/** Límite simple en memoria. En hosting serverless es "mejor esfuerzo" por instancia. */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 2000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

/** URL de implementación válida de una aplicación web de Apps Script (termina en /exec). */
export function isValidScriptUrl(url: string | undefined): url is string {
  // Solo en desarrollo se permite un servidor local de pruebas.
  if (
    url &&
    process.env["NODE_ENV"] !== "production" &&
    /^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(url)
  ) {
    return true;
  }
  return (
    !!url &&
    /^https:\/\/script\.google(usercontent)?\.com\/macros\/(u\/\d+\/)?s\/[\w-]+\/exec\/?$/.test(
      url.trim(),
    )
  );
}

/** Estado de la configuración, sin revelar la URL (para /api/contact en GET). */
export function contactConfigStatus(env: { GOOGLE_SCRIPT_URL?: string } = process.env) {
  const url = env.GOOGLE_SCRIPT_URL?.trim();
  return { configured: !!url, validUrl: isValidScriptUrl(url) };
}

export function resetRateLimit() {
  hits.clear();
}

export function clientKey(request: Request): string {
  const h = request.headers;
  return (
    h.get("x-nf-client-connection-ip") ??
    h.get("cf-connecting-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function asText(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function parseContactBody(raw: unknown): {
  values: ContactFormValues;
  honeypot: string;
  consent: boolean;
} {
  const data = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    honeypot: asText(data["website"], 200),
    consent: data["consent"] === true,
    values: {
      name: asText(data["name"], CONTACT_LIMITS.name),
      company: asText(data["company"], CONTACT_LIMITS.company),
      email: asText(data["email"], CONTACT_LIMITS.email),
      phone: asText(data["phone"], CONTACT_LIMITS.phone),
      area: asText(data["area"], CONTACT_LIMITS.area),
      message: asText(data["message"], CONTACT_LIMITS.message),
    },
  };
}

export async function handleContactSubmission(
  request: Request,
  env: { GOOGLE_SCRIPT_URL?: string } = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactResult> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { status: 400, body: { ok: false, error: "Solicitud inválida." } };
  }

  const { values, honeypot, consent } = parseContactBody(raw);

  // Campo trampa para bots: se responde "ok" sin enviar nada.
  if (honeypot) return { status: 200, body: { ok: true } };

  if (!consent) {
    return {
      status: 400,
      body: {
        ok: false,
        error: "Debes aceptar la política de privacidad para enviar el formulario.",
      },
    };
  }

  if (Object.keys(validateContactForm(values)).length > 0) {
    return { status: 400, body: { ok: false, error: "Revisa los datos del formulario." } };
  }

  if (isRateLimited(clientKey(request))) {
    return {
      status: 429,
      body: { ok: false, error: "Demasiados envíos seguidos. Intenta de nuevo en unos minutos." },
    };
  }

  const target = env.GOOGLE_SCRIPT_URL?.trim();
  if (!target) {
    console.error("[contact] Falta la variable de entorno GOOGLE_SCRIPT_URL");
    return { status: 503, body: { ok: false, error: "El envío no está disponible por ahora." } };
  }
  if (!isValidScriptUrl(target)) {
    console.error(
      "[contact] GOOGLE_SCRIPT_URL no es una URL de implementación válida (debe ser https://script.google.com/macros/s/…/exec, no la del editor).",
    );
    return { status: 503, body: { ok: false, error: "El envío no está disponible por ahora." } };
  }

  // Mismo formato que recibía el Apps Script antes (el área va dentro del mensaje).
  const payload = {
    name: values.name,
    company: values.company,
    email: values.email,
    phone: values.phone,
    message: values.area ? `[${values.area}] ${values.message}` : values.message,
  };

  try {
    const response = await fetchImpl(target, {
      method: "POST",
      // text/plain evita el preflight CORS que Apps Script no responde; el cuerpo sigue siendo JSON.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(`[contact] Apps Script respondió ${response.status}`);
      return { status: 502, body: { ok: false, error: "No pudimos registrar tu solicitud." } };
    }

    // Si el script responde JSON con un error explícito, se trata como fallo.
    const text = await response.text();
    // Una página de inicio de sesión o de error de Google significa que el script no es público
    // ("Cualquier persona") o que la implementación no existe: NO se registró nada.
    if (
      /accounts\.google\.com|ServiceLogin|Page Not Found|No se encontr[oó]|TypeError|ReferenceError|Exception:/i.test(
        text,
      ) &&
      /<html/i.test(text)
    ) {
      console.error(
        "[contact] Apps Script devolvió una página de error/inicio de sesión:",
        text.slice(0, 300),
      );
      return { status: 502, body: { ok: false, error: "No pudimos registrar tu solicitud." } };
    }
    try {
      const parsed = JSON.parse(text) as Record<string, unknown>;
      const failed =
        parsed["success"] === false ||
        parsed["ok"] === false ||
        parsed["result"] === "error" ||
        parsed["status"] === "error";
      if (failed) {
        console.error("[contact] Apps Script devolvió error:", text.slice(0, 300));
        return { status: 502, body: { ok: false, error: "No pudimos registrar tu solicitud." } };
      }
    } catch {
      // Respuesta no JSON (p. ej. HTML o texto): se considera enviada.
    }

    return { status: 200, body: { ok: true } };
  } catch (error) {
    console.error("[contact] Error al contactar Apps Script:", error);
    return { status: 502, body: { ok: false, error: "No pudimos registrar tu solicitud." } };
  }
}
