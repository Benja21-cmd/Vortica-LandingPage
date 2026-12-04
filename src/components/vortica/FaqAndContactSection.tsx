import { EmailLink } from "@/components/vortica/EmailLink";
import { Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/vortica/WhatsAppIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT_CONFIG, FAQS } from "@/data/vortica";
import { ContactForm } from "@/components/vortica/ContactForm";
import { RevealOnScroll } from "@/components/vortica/RevealOnScroll";

export function FaqAndContactSection() {
  return (
    <>
      <section
        id="faq"
        className="border-t border-border bg-card py-14 text-foreground sm:py-16 lg:py-20"
      >
        <RevealOnScroll className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="vortica-item lg:col-span-4">
              <p className="vortica-section-label text-primary">Preguntas frecuentes</p>
              <h2 className="vortica-display mt-3 text-[1.65rem] font-bold leading-[1.15] text-foreground sm:text-[2rem]">
                Resolvemos tus dudas antes de empezar
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
                Lo que las gerencias y fundadores nos consultan antes de iniciar su diagnóstico con
                Vórtica.
              </p>
            </div>

            <div className="vortica-item lg:col-span-8">
              <Accordion
                type="single"
                collapsible
                defaultValue="faq-0"
                className="border-t border-border"
              >
                {FAQS.map((item, idx) => (
                  <AccordionItem key={item.question} value={`faq-${idx}`} className="border-border">
                    <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-foreground hover:text-primary hover:no-underline sm:text-lg">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 pr-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <section
        id="contacto"
        className="border-t border-obsidian-border bg-obsidian py-14 text-obsidian-foreground sm:py-16 lg:py-20"
      >
        <RevealOnScroll className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="vortica-item flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="vortica-section-label text-glacial">Contacto ejecutivo</p>
                <h2 className="vortica-display mt-3 text-[1.8rem] font-bold leading-[1.12] text-obsidian-foreground sm:text-[2.25rem] lg:text-[2.6rem]">
                  Cuéntanos tu desafío y armamos el plan
                </h2>
                <p className="mt-4 text-base leading-relaxed text-obsidian-muted">
                  Completa tus antecedentes y un estratega consultor te responderá en menos de 24
                  horas hábiles para coordinar tu primera sesión de diagnóstico sin costo.
                </p>
              </div>

              <div className="mt-8 space-y-3.5 border-t border-obsidian-border pt-6">
                <EmailLink className="flex items-center gap-3.5 text-sm font-medium text-obsidian-foreground transition-colors hover:text-glacial sm:text-base">
                  <Mail className="h-4 w-4 shrink-0 text-glacial" aria-hidden="true" />
                  <span>{CONTACT_CONFIG.email}</span>
                </EmailLink>
                <a
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-sm font-medium text-obsidian-foreground transition-colors hover:text-glacial sm:text-base"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-glacial" />
                  <span>WhatsApp directo · {CONTACT_CONFIG.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="vortica-item lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
