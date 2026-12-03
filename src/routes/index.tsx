import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/vortica/Navbar";
import { HeroSection } from "@/components/vortica/HeroSection";
import { EcosystemSection } from "@/components/vortica/EcosystemSection";
import { AboutSection } from "@/components/vortica/AboutSection";
import { ServicesSection } from "@/components/vortica/ServicesSection";
import { MethodologyAndCasesSection } from "@/components/vortica/MethodologyAndCasesSection";
import { FaqAndContactSection } from "@/components/vortica/FaqAndContactSection";
import { Footer } from "@/components/vortica/Footer";
import { SITE_URL } from "@/data/vortica";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vórtica · Consultora Estratégica, Branding y Performance Marketing" },
      {
        name: "description",
        content:
          "Transformamos marcas en potencias comerciales. Consultoría estratégica, identidad de marca, performance marketing, CRO y automatización CRM en Chile.",
      },
      {
        property: "og:title",
        content: "Vórtica · Consultora Estratégica, Branding y Performance Marketing",
      },
      {
        property: "og:description",
        content:
          "Estrategia de negocio, identidad de marca y marketing de alta conversión en un solo equipo. +120 marcas asesoradas y +38% crecimiento promedio en ventas.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_CL" },
      { property: "og:site_name", content: "Vórtica Consultora Estratégica" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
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
        <MethodologyAndCasesSection />
        <FaqAndContactSection />
      </main>
      <Footer />
    </div>
  );
}
