import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/vortica/Navbar";
import { HeroSection } from "@/components/vortica/HeroSection";
import { EcosystemSection } from "@/components/vortica/EcosystemSection";
import { AboutSection } from "@/components/vortica/AboutSection";
import { ServicesSection } from "@/components/vortica/ServicesSection";
import { MethodologyAndCasesSection } from "@/components/vortica/MethodologyAndCasesSection";
import { FaqAndContactSection } from "@/components/vortica/FaqAndContactSection";
import { Footer } from "@/components/vortica/Footer";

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
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
