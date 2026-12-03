import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleContactSubmission, resetRateLimit } from "@/lib/contact-submit";

const GOOD = {
  name: "Macarena Rojas",
  company: "Andes Retail",
  email: "macarena@andesretail.cl",
  phone: "+56 9 8765 4321",
  area: "Branding",
  message: "Queremos reordenar nuestra identidad de marca.",
  consent: true,
};

const SCRIPT = "https://script.google.com/macros/s/AKfycbEJEMPLO-123_x/exec";

function req(body: unknown, ip = "1.1.1.1") {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("/api/contact", () => {
  beforeEach(() => resetRateLimit());

  it("reenvía al Apps Script con el formato esperado", async () => {
    const fetchImpl = vi.fn(async () => new Response('{"result":"success"}', { status: 200 }));
    const res = await handleContactSubmission(req(GOOD), { GOOGLE_SCRIPT_URL: SCRIPT }, fetchImpl);
    expect(res).toEqual({ status: 200, body: { ok: true } });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(SCRIPT);
    expect(JSON.parse(init.body as string)).toEqual({
      name: GOOD.name,
      company: GOOD.company,
      email: GOOD.email,
      phone: GOOD.phone,
      message: "[Branding] " + GOOD.message,
    });
  });

  it("exige aceptar la política de privacidad", async () => {
    const fetchImpl = vi.fn();
    const res = await handleContactSubmission(
      req({ ...GOOD, consent: false }),
      { GOOGLE_SCRIPT_URL: SCRIPT },
      fetchImpl as unknown as typeof fetch,
    );
    expect(res.status).toBe(400);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("rechaza datos inválidos sin llamar al script", async () => {
    const fetchImpl = vi.fn();
    const res = await handleContactSubmission(
      req({ ...GOOD, email: "mal" }),
      { GOOGLE_SCRIPT_URL: SCRIPT },
      fetchImpl as unknown as typeof fetch,
    );
    expect(res.status).toBe(400);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("ignora en silencio a los bots que llenan el campo trampa", async () => {
    const fetchImpl = vi.fn();
    const res = await handleContactSubmission(
      req({ ...GOOD, website: "http://spam.example" }),
      { GOOGLE_SCRIPT_URL: SCRIPT },
      fetchImpl as unknown as typeof fetch,
    );
    expect(res).toEqual({ status: 200, body: { ok: true } });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("responde 503 si falta GOOGLE_SCRIPT_URL", async () => {
    const res = await handleContactSubmission(req(GOOD), {}, vi.fn() as unknown as typeof fetch);
    expect(res.status).toBe(503);
  });

  it("informa error si el script falla o responde error", async () => {
    const down = vi.fn(async () => new Response("x", { status: 500 }));
    expect(
      (await handleContactSubmission(req(GOOD), { GOOGLE_SCRIPT_URL: SCRIPT }, down)).status,
    ).toBe(502);
    resetRateLimit();
    const soft = vi.fn(async () => new Response('{"result":"error"}', { status: 200 }));
    expect(
      (await handleContactSubmission(req(GOOD), { GOOGLE_SCRIPT_URL: SCRIPT }, soft)).status,
    ).toBe(502);
  });

  it("limita los envíos repetidos desde la misma IP", async () => {
    const ok = vi.fn(async () => new Response("ok", { status: 200 }));
    const statuses: number[] = [];
    for (let i = 0; i < 7; i++) {
      statuses.push(
        (await handleContactSubmission(req(GOOD), { GOOGLE_SCRIPT_URL: SCRIPT }, ok)).status,
      );
    }
    expect(statuses.slice(0, 5)).toEqual([200, 200, 200, 200, 200]);
    expect(statuses[5]).toBe(429);
  });

  it("rechaza cuerpos que no son JSON", async () => {
    const res = await handleContactSubmission(
      req("no-json"),
      { GOOGLE_SCRIPT_URL: SCRIPT },
      vi.fn() as unknown as typeof fetch,
    );
    expect(res.status).toBe(400);
  });

  it("rechaza la URL del editor de Apps Script (no es la de implementación)", async () => {
    const fetchImpl = vi.fn();
    const editor =
      "https://script.google.com/u/0/home/projects/15H50xBvZDjH40OSdSnm3i1H31sCIyWCE5wmdU-1GQ1qiO2SrVjK-WW-G/edit";
    const res = await handleContactSubmission(
      req(GOOD),
      { GOOGLE_SCRIPT_URL: editor },
      fetchImpl as unknown as typeof fetch,
    );
    expect(res.status).toBe(503);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("no da por enviada una página de inicio de sesión de Google", async () => {
    const login = vi.fn(
      async () =>
        new Response("<html><body>accounts.google.com ServiceLogin</body></html>", { status: 200 }),
    );
    const res = await handleContactSubmission(req(GOOD), { GOOGLE_SCRIPT_URL: SCRIPT }, login);
    expect(res.status).toBe(502);
  });
});
