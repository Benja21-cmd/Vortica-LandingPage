import { describe, expect, it } from "vitest";
import { validateContactForm, type ContactFormValues } from "@/components/vortica/ContactForm";
import { CONTACT_CONFIG } from "@/data/vortica";

const VALID_BASE: ContactFormValues = {
  name: "Macarena Rojas",
  company: "Andes Retail",
  email: "macarena@andesretail.cl",
  phone: "+56 9 8765 4321",
  area: "Consultoría estratégica & procesos",
  message: "Queremos reordenar nuestra identidad de marca y la pauta digital.",
};

describe("Vórtica contact form validation", () => {
  it("accepts a complete executive diagnostic request", () => {
    expect(validateContactForm(VALID_BASE)).toEqual({});
  });

  it("rejects empty name, invalid email, and short message", () => {
    const errors = validateContactForm({
      ...VALID_BASE,
      name: "   ",
      email: "correo-invalido",
      message: "Hola",
    });

    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it("exposes the real Vórtica contact email and WhatsApp number", () => {
    expect(CONTACT_CONFIG.email).toBe("vorticaconsultora@gmail.com");
    expect(CONTACT_CONFIG.whatsappUrl).toContain("56927618423");
  });
});
