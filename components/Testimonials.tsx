import { site, testimonials } from "@/lib/site";
import { StarIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section id="reviews" className="ink-texture py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Kind words"
          title="Loved by our customers"
          subtitle={`Rated ${site.rating} out of 5 across ${site.reviewCount} Google reviews, with 263 of them five stars.`}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 120}>
              <figure className="flex h-full flex-col rounded-sm border border-paper/10 bg-paper/[0.04] p-8">
                <span className="font-display text-6xl leading-none text-gold/50" aria-hidden="true">
                  &ldquo;
                </span>
                <div className="flex text-gold-light" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <StarIcon key={k} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-paper/90">
                  {t.text}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 font-display text-lg text-gold-light">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-paper">{t.name}</span>
                    <span className="block text-xs text-paper/50">Google review · {t.tag}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href={site.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-gold/50 px-7 py-3 text-gold-light transition hover:bg-gold hover:text-ink"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
