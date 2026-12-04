import { ABOUT_CONTENT } from "@/data/vortica";
import { RevealOnScroll } from "@/components/vortica/RevealOnScroll";

export function AboutSection() {
  return (
    <section
      id="nosotros"
      className="border-y border-border bg-card py-14 text-foreground sm:py-16 lg:py-20"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="vortica-item lg:col-span-5">
            <p className="vortica-section-label text-primary">¿Quiénes somos?</p>
            <h2 className="vortica-display mt-3 text-[1.65rem] font-bold leading-[1.15] text-foreground sm:text-[2rem] lg:text-[2.35rem]">
              Estrategia, marca y ventas como un solo conjunto
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {ABOUT_CONTENT.intro}
            </p>
          </div>

          <div className="vortica-item flex flex-col justify-center lg:col-span-7">
            <blockquote className="border-l-2 border-primary pl-5 text-lg font-medium leading-relaxed text-foreground sm:pl-6 sm:text-xl">
              {ABOUT_CONTENT.promise}
            </blockquote>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ABOUT_CONTENT.details}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 border-y border-border md:grid-cols-3">
          {ABOUT_CONTENT.principles.map((principle, index) => (
            <article
              key={principle.title}
              className={`vortica-item py-6 md:px-6 md:py-7 ${index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""} ${index === 0 ? "md:pl-0" : ""} ${index === ABOUT_CONTENT.principles.length - 1 ? "md:pr-0" : ""}`}
            >
              <span className="font-sans text-xs font-semibold tracking-[0.14em] text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="vortica-display mt-3 text-xl font-bold text-foreground sm:text-2xl">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {principle.text}
              </p>
            </article>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
