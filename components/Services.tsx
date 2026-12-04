import { services, site } from "@/lib/site";
import { ServiceIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="ink-texture py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="What we create"
          title="Calligraphy for every occasion"
          subtitle="From weddings to brands, every piece is designed around you and written entirely by hand."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <article className="group h-full rounded-sm border border-paper/10 bg-paper/[0.03] p-8 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-paper/[0.06]">
                <ServiceIcon name={s.icon} className="h-12 w-12 text-gold-light transition group-hover:scale-110" />
                <h3 className="mt-6 font-display text-2xl font-semibold text-paper">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-paper/65">{s.text}</p>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    `Hello Mohsin ji, I'm interested in ${s.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-sm tracking-wide text-gold-light underline-offset-4 hover:underline"
                >
                  Enquire →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
