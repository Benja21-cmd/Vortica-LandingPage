import { useState, type CSSProperties, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { CONTACT_CONFIG, IS_STATIC_DEMO, SERVICE_OPTIONS } from "@/data/vortica";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/contact-validation";

export { validateContactForm };
export type { ContactFormValues, ContactFormErrors };

const SUCCESS_STEPS = [
  { title: "Solicitud recibida", text: "Ya quedó registrada en nuestro sistema." },
  { title: "Revisión de tu caso", text: "Un estratega analiza tus antecedentes." },
  { title: "Te contactamos", text: "En menos de 24 horas hábiles, por correo o teléfono." },
] as const;

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  area: SERVICE_OPTIONS[0],
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  function updateField<K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validateContactForm(values);
    if (Object.keys(nextErrors).length > 0 || !consent) {
      setErrors(nextErrors);
      setConsentError(!consent);
      return;
    }

    if (IS_STATIC_DEMO) {
      toast.info(
        "Esta es una versión de muestra: el envío se activa al publicar el sitio definitivo. Por ahora escríbenos por WhatsApp o correo.",
      );
      return;
    }

    setSubmitting(true);
    const payload = {
      name: values.name.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      area: values.area,
      message: values.message.trim(),
      consent: true,
      website: honeypot,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "send_failed");
      }
      setSubmitted(true);
    } catch (error) {
      const detail =
        error instanceof Error &&
        error.message !== "send_failed" &&
        !/fetch|network/i.test(error.message)
          ? error.message
          : "No pudimos enviar la solicitud.";
      toast.error(`${detail} Escríbenos directo por WhatsApp o correo.`);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    const firstName = values.name.trim().split(/\s+/)[0] ?? "";
    return (
      <div
        role="status"
        aria-live="polite"
        className="vortica-success rounded-xl border border-glacial/35 bg-obsidian-surface p-7 sm:p-10"
      >
        <div className="relative h-16 w-16">
          <span aria-hidden="true" className="vortica-success__pulse" />
          <svg viewBox="0 0 64 64" className="relative h-16 w-16" fill="none" aria-hidden="true">
            <circle
              className="vortica-success__ring"
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              transform="rotate(-90 32 32)"
            />
            <path
              className="vortica-success__check"
              d="M20 33.5 L28.5 42 L44.5 24.5"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3
          className="vortica-display vortica-success__step mt-6 text-2xl font-bold text-obsidian-foreground sm:text-[1.75rem]"
          style={{ "--d": "850ms" } as CSSProperties}
        >
          {firstName ? `¡Gracias, ${firstName}!` : "¡Gracias!"} Recibimos tu solicitud
        </h3>
        <p
          className="vortica-success__step mt-3 text-base leading-relaxed text-obsidian-muted"
          style={{ "--d": "950ms" } as CSSProperties}
        >
          Un estratega consultor de Vórtica revisará tus antecedentes y te contactará en menos de 24
          horas hábiles para coordinar tu diagnóstico corporativo.
        </p>

        <ol className="mt-8 space-y-5">
          {SUCCESS_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="vortica-success__step flex items-start gap-4"
              style={{ "--d": `${1100 + index * 170}ms` } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                  index === 0
                    ? "border-glacial bg-glacial text-glacial-ink"
                    : "border-obsidian-border text-obsidian-muted"
                }`}
              >
                {index === 0 ? <Check className="h-4 w-4" strokeWidth={3} /> : index + 1}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold text-obsidian-foreground">{step.title}</span>
                <span className="text-sm text-obsidian-muted">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <div
          className="vortica-success__step mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
          style={{ "--d": "1700ms" } as CSSProperties}
        >
          <a
            href={CONTACT_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vortica-btn-glacial px-6 py-3 text-sm"
          >
            ¿Urgente? Escríbenos por WhatsApp
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              setValues(INITIAL_VALUES);
              setConsent(false);
              setSubmitted(false);
            }}
            className="self-start border-b border-glacial/60 pb-1 text-sm font-semibold text-glacial transition-colors hover:border-glacial sm:self-auto"
          >
            Enviar otra consulta
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-xl border border-obsidian-border bg-obsidian-surface p-7 sm:p-9"
    >
      {/* Campo trampa para bots: las personas no lo ven ni lo completan. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="vortica-website">Sitio web</label>
        <input
          id="vortica-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="vortica-name"
            className="mb-2 block text-xs font-medium text-obsidian-muted"
          >
            Nombre completo *
          </label>
          <input
            id="vortica-name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Tu nombre completo"
            className="vortica-input-dark"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="mt-1.5 text-xs text-glacial">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="vortica-company"
            className="mb-2 block text-xs font-medium text-obsidian-muted"
          >
            Empresa o negocio
          </label>
          <input
            id="vortica-company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => updateField("company", e.target.value)}
            placeholder="Nombre de tu organización"
            className="vortica-input-dark"
          />
        </div>

        <div>
          <label
            htmlFor="vortica-email"
            className="mb-2 block text-xs font-medium text-obsidian-muted"
          >
            Correo corporativo *
          </label>
          <input
            id="vortica-email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="nombre@empresa.cl"
            className="vortica-input-dark"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-xs text-glacial">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="vortica-phone"
            className="mb-2 block text-xs font-medium text-obsidian-muted"
          >
            Teléfono de contacto
          </label>
          <input
            id="vortica-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+56 9 XXXX XXXX"
            className="vortica-input-dark"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="vortica-area"
          className="mb-2 block text-xs font-medium text-obsidian-muted"
        >
          Área de soporte principal
        </label>
        <select
          id="vortica-area"
          value={values.area}
          onChange={(e) => updateField("area", e.target.value)}
          className="vortica-input-dark"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="vortica-message"
          className="mb-2 block text-xs font-medium text-obsidian-muted"
        >
          ¿Cuál es tu desafío o meta actual? *
        </label>
        <textarea
          id="vortica-message"
          rows={4}
          required
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Cuéntanos brevemente qué quieres lograr con tu marca, ventas o procesos..."
          className="vortica-input-dark min-h-[7rem] resize-y"
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-xs text-glacial">{errors.message}</p>}
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-obsidian-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (e.target.checked) setConsentError(false);
            }}
            aria-invalid={consentError}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--glacial)]"
          />
          <span>
            Acepto que Vórtica use mis datos para responder esta consulta, según su{" "}
            <Link
              to="/privacidad"
              target="_blank"
              className="font-medium text-glacial underline underline-offset-4"
            >
              política de privacidad
            </Link>
            . *
          </span>
        </label>
        {consentError && (
          <p className="mt-1.5 text-xs text-glacial">
            Debes aceptar para poder enviar tu solicitud.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="vortica-btn-glacial mt-7 w-full py-4 text-base"
      >
        {submitting ? "Procesando solicitud..." : "Solicitar sesión estratégica"}
        {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
      </button>
    </form>
  );
}
