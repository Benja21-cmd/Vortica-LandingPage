import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/vortica/Navbar";
import { HeroSection } from "@/components/vortica/HeroSection";
import { EcosystemSection } from "@/components/vortica/EcosystemSection";
import { AboutSection } from "@/components/vortica/AboutSection";
import { ServicesSection } from "@/components/vortica/ServicesSection";
import { MethodologySection } from "@/components/vortica/MethodologySection";
import { FaqAndContactSection } from "@/components/vortica/FaqAndContactSection";
import { Footer } from "@/components/vortica/Footer";
import { CONTACT_CONFIG, SERVICES, SITE_URL, SOCIAL_LINKS } from "@/data/vortica";

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Vórtica Consultora Estratégica",
  alternateName: ["Vórtica", "Vórtica Consultora"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/vortica-logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  description:
    "Consultora estratégica en Chile: consultoría de negocios, identidad de marca, performance marketing y automatización CRM. Pide tu diagnóstico gratuito.",
  email: CONTACT_CONFIG.email,
  telephone: "+56927618423",
  areaServed: { "@type": "Country", name: "Chile" },
  address: { "@type": "PostalAddress", addressLocality: "Concepción", addressCountry: "CL" },
  availableLanguage: "es",
  sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin],
  knowsAbout: SERVICES.map((service) => service.title),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vórtica Consultora Estratégica · Branding y Marketing en Chile" },
      {
        name: "description",
        content:
          "Consultora estratégica en Chile: consultoría de negocios, identidad de marca, performance marketing y automatización CRM. Pide tu diagnóstico gratuito.",
      },
      {
        property: "og:title",
        content: "Vórtica Consultora Estratégica · Branding y Marketing en Chile",
      },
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
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Vórtica Consultora Estratégica · Branding y Marketing en Chile",
      },
      {
        name: "twitter:description",
        content:
          "Consultora estratégica en Chile: consultoría de negocios, identidad de marca, performance marketing y automatización CRM. Pide tu diagnóstico gratuito.",
      },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    // Datos estructurados: ayudan a Google a entender qué es Vórtica (nombre, servicios, contacto).
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ORGANIZATION_JSON_LD) }],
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
