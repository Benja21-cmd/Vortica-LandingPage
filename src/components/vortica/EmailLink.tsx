import type { MouseEvent, ReactNode } from "react";
import { CONTACT_CONFIG } from "@/data/vortica";

const SUBJECT = "Consulta desde el sitio web de Vórtica";
const BODY = "Hola Vórtica, quisiera información sobre sus servicios.\n\n";

/** Enlace de redacción de Gmail (web) con destinatario, asunto y mensaje ya escritos. */
export function gmailComposeUrl(to: string = CONTACT_CONFIG.email) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to, su: SUBJECT, body: BODY });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function mailtoUrl(to: string) {
  return `mailto:${to}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
}

/**
 * Enlace de correo. En computador abre la redacción de Gmail en una pestaña nueva; en celular
 * (pantalla táctil) usa mailto: para que abra la app de correo del teléfono (normalmente
 * Gmail). Sin JavaScript también funciona, como mailto:.
 */
export function EmailLink({ className, children }: { className?: string; children: ReactNode }) {
  const to = CONTACT_CONFIG.email;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    event.preventDefault();
    window.open(gmailComposeUrl(to), "_blank", "noopener,noreferrer");
  }

  return (
    <a href={mailtoUrl(to)} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
