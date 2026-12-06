import { createFileRoute, Link } from "@tanstack/react-router";
import { CONTACT_CONFIG, LOGO_SRC, SITE_URL } from "@/data/vortica";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad · Vórtica Consultora Estratégica" },
      {
        name: "description",
        content:
          "Cómo Vórtica trata los datos personales que recibe a través del formulario de contacto: qué datos, para qué, con quién y cómo ejercer tus derechos.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Política de privacidad · Vórtica Consultora Estratégica" },
      {
        property: "og:description",
        content:
          "Cómo Vórtica trata los datos personales que recibe a través del formulario de contacto.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_CL" },
      { property: "og:url", content: `${SITE_URL}/privacidad` },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacidad` }],
  }),
  component: PrivacyPage,
});

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Quién es el responsable",
    body: [
      "Vórtica Consultoría Estratégica (en adelante, «Vórtica»), con base en Concepción, Chile, es responsable del tratamiento de los datos personales que se reciben a través de este sitio web.",
      `Puedes escribirnos para cualquier consulta sobre tus datos a ${CONTACT_CONFIG.email}.`,
    ],
  },
  {
    title: "2. Qué datos recopilamos",
    body: [
      "Solo los que tú nos entregas al completar el formulario de contacto: nombre, empresa (opcional), correo electrónico, teléfono (opcional), el área de interés y el mensaje que escribas.",
      "No recopilamos datos sensibles ni te pedimos que los incluyas en el mensaje.",
    ],
  },
  {
    title: "3. Para qué los usamos",
    body: [
      "Para responder tu consulta, coordinar un diagnóstico o reunión y, si corresponde, enviarte una propuesta comercial. No usamos tus datos para elaborar perfiles ni para decisiones automatizadas.",
      "No enviaremos publicidad no solicitada ni venderemos ni cederemos tus datos a terceros con fines comerciales.",
    ],
  },
  {
    title: "4. Base de tratamiento",
    body: [
      "Tu consentimiento, que otorgas marcando la casilla de aceptación antes de enviar el formulario. Puedes retirarlo en cualquier momento escribiéndonos.",
    ],
  },
  {
    title: "5. Con quién los compartimos",
    body: [
      "Usamos proveedores que tratan datos por encargo nuestro: Google (Google Sheets y Apps Script, donde se registran las consultas recibidas y los correos de la organización) y Netlify (alojamiento del sitio web). Estos proveedores pueden procesar datos en servidores fuera de Chile, bajo sus propias medidas de seguridad.",
      "Si nos escribes por WhatsApp o correo, la conversación se rige además por las condiciones de esos servicios.",
    ],
  },
  {
    title: "6. Cuánto tiempo los conservamos",
    body: [
      "El tiempo necesario para atender tu consulta y mantener la relación comercial que surja de ella. Si no se concreta un servicio, los eliminamos cuando dejan de ser necesarios o antes, si nos lo pides.",
    ],
  },
  {
    title: "7. Tus derechos",
    body: [
      "Puedes solicitar acceso a tus datos, su rectificación, supresión, oposición a su tratamiento, bloqueo y portabilidad, conforme a la Ley N° 19.628 y sus modificaciones. Escríbenos a " +
        CONTACT_CONFIG.email +
        " indicando tu nombre y el correo con el que nos contactaste, y responderemos dentro de los plazos legales.",
      "Si consideras que tus derechos no fueron atendidos, puedes recurrir a la autoridad de protección de datos personales competente.",
    ],
  },
  {
    title: "8. Cookies y tecnologías similares",
    body: [
      "Este sitio no usa cookies de seguimiento, publicidad ni analítica. Las tipografías se cargan desde nuestro propio sitio, sin enviar tu información a terceros.",
      "Solo guarda en tu navegador, durante la sesión, una marca técnica para mostrar la animación de entrada una vez. No se almacena ningún dato personal ni se comparte con nadie.",
      "Si en el futuro incorporamos herramientas de medición o publicidad, actualizaremos esta política y te pediremos tu consentimiento antes de activarlas.",
    ],
  },
  {
    title: "9. Seguridad",
    body: [
      "Aplicamos medidas técnicas razonables: conexión cifrada (HTTPS), validación del formulario en el servidor, protección contra envíos automatizados y acceso restringido a la hoja donde se registran las consultas.",
    ],
  },
  {
    title: "10. Cambios en esta política",
    body: [
      "Podemos actualizar este texto. La fecha de la última revisión aparece al pie. Los cambios importantes se publicarán en esta misma página.",
    ],
  },
];

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label="Vórtica, volver al inicio">
            <img src={LOGO_SRC} alt="" width={36} height={34} className="h-8 w-auto" />
            <span className="vortica-display text-sm font-bold tracking-[0.18em]">VÓRTICA</span>
          </Link>
          <Link
            to="/"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            ← Volver al inicio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="vortica-section-label">Legal</p>
        <h1 className="vortica-display mt-3 text-3xl font-bold sm:text-4xl">
          Política de privacidad
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Queremos que sepas, de forma simple, qué hacemos con la información que nos entregas al
          contactarnos.
        </p>

        <div className="mt-10 space-y-9">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="vortica-display text-lg font-semibold">{section.title}</h2>
              <div className="mt-3 space-y-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 border-t border-border pt-5 text-xs text-muted-foreground">
          Última actualización: 3 de diciembre de 2026.
        </p>
      </main>
    </div>
  );
}
