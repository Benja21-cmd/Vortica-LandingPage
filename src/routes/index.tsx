import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/vortica/Navbar";
import { HeroSection } from "@/components/vortica/HeroSection";
import { EcosystemSection } from "@/components/vortica/EcosystemSection";
import { AboutSection } from "@/components/vortica/AboutSection";
import { ServicesSection } from "@/components/vortica/ServicesSection";
import { MethodologySection } from "@/components/vortica/MethodologySection";
import { FaqAndContactSection } from "@/components/vortica/FaqAndContactSection";
import { Footer } from "@/components/vortica/Footer";
import { CONTACT_CONFIG, FAQS, SERVICES, SITE_URL, SOCIAL_LINKS } from "@/data/vortica";

const TITLE = "Vórtica Consultora Estratégica · Branding y Marketing en Chile";

const DESCRIPTION =
  "Consultora estratégica en Concepción y todo Chile: consultoría de negocios, branding, marketing digital y automatización CRM. Pide tu diagnóstico gratis.";

// Datos estructurados: le explican a Google qué es Vórtica, qué ofrece, dónde trabaja y
// cómo contactarla. Todo sale de los mismos datos que se muestran en la página.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Vórtica Consultora Estratégica",
      alternateName: ["Vórtica Consultora", "Vórtica", "Vortica Consultora"],
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/vortica-logo.png`,
        width: 900,
        height: 859,
      },
      image: `${SITE_URL}/og-image.jpg`,
      description: DESCRIPTION,
      email: CONTACT_CONFIG.email,
      telephone: "+56927618423",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Concepción",
        addressRegion: "Biobío",
        addressCountry: "CL",
      },
      areaServed: [
        { "@type": "City", name: "Concepción" },
        { "@type": "Country", name: "Chile" },
      ],
      availableLanguage: "es",
      sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin],
      knowsAbout: SERVICES.map((service) => service.title),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "ventas",
        telephone: "+56927618423",
        email: CONTACT_CONFIG.email,
        areaServed: "CL",
        availableLanguage: "es",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de Vórtica",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.summary,
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: "CL",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Vórtica Consultora Estratégica",
      alternateName: ["Vórtica Consultora", "Vórtica", "Vortica Consultora"],
      inLanguage: "es-CL",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "es-CL",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/og-image.jpg` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      {
        name: "description",
        content: DESCRIPTION,
      },
      { property: "og:title", content: TITLE },
      {
        property: "og:description",
        content:
          "Estrategia de negocio, identidad de marca y marketing de alta conversión en un solo equipo. Agenda tu diagnóstico gratuito.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_CL" },
      { property: "og:site_name", content: "Vórtica Consultora Estratégica" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Vórtica Consultora Estratégica: estrategia, marca y ventas",
      },
      {
        name: "twitter:image:alt",
        content: "Vórtica Consultora Estratégica: estrategia, marca y ventas",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "es-CL", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
    ],
    // Datos estructurados: ayudan a Google a entender qué es Vórtica (nombre, servicios, contacto).
    scripts: [{ type: "application/ld+json", children: JSON.stringify(STRUCTURED_DATA) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <EcosystemSection />
        <AboutSection />
        <ServicesSection />
        <MethodologySection />
        <FaqAndContactSection />
      </main>
      <Footer />
    </div>
  );
}
