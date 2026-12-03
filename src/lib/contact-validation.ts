export interface ContactFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  area: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Límites que se aplican también en el servidor. */
export const CONTACT_LIMITS = {
  name: 120,
  company: 160,
  email: 160,
  phone: 40,
  area: 120,
  message: 3000,
} as const;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Ingresa tu nombre completo.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Ingresa tu correo corporativo.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Ingresa un correo electrónico válido.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Cuéntanos brevemente tu objetivo o desafío (al menos 10 caracteres).";
  }

  return errors;
}
