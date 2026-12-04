import Image from "next/image";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";

const highlights = [
  { value: `${site.rating}★`, label: "Google rating" },
  { value: `${site.reviewCount}+`, label: "Happy reviews" },
  { value: "100%", label: "Handwritten" },
];

const scripts = ["English cursive", "Urdu Nastaliq", "Arabic Naskh", "Hindi Devanagari"];
const specialities = ["Certificate writing", "Logo design", "Wedding card writing", "Classes & workshops", "Live event calligraphy"];

export default function About() {
  return (
    <section id="about" className="paper-texture py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <figure className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-sm border border-gold/50" />
            <div className="relative h-full overflow-hidden rounded-sm shadow-xl">
              <Image
                src={site.profileImage}
                alt={`Hand-written names on Indian Rheumatology Association certificates by ${site.name}`}
                fill
                sizes="(min-width:1024px) 28rem, 90vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute -bottom-6 left-6 right-6 rounded-sm border border-gold/30 bg-ink px-6 py-4 text-center shadow-lg">
              <p className="font-script text-3xl text-gold-light">Mohsin</p>
              <p className="whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-paper/60 sm:text-xs sm:tracking-[0.3em]">Calligraphy artist · New Delhi</p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={150}>
          <p className="font-script text-4xl text-gold">Meet the artist</p>
          <h2 className="mt-1 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            The timeless art of beautiful handwriting
          </h2>
          <div className="ornament-line mt-6 w-40" />
          <p className="mt-8 text-lg leading-relaxed text-muted">
            At {site.name}, calligraphy is not just lettering. It is a way to keep the moments that
            matter. From the names on a wedding card to a verse on the wall of your home, every piece is
            written by hand with patience, precision and a personal touch.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Customers often describe Mohsin ji as humble, kind and generous, and his work as elegant,
            neat and full of character. Visit the studio in Savitri Nagar, Malviya Nagar, or send your
            idea on WhatsApp to get started.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-maroon">Scripts</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {scripts.map((s) => (
                  <li key={s} className="rounded-full border border-gold/40 px-3 py-1 text-sm text-ink/80">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-maroon">Speciality</p>
              <ul className="mt-3 space-y-1 text-sm text-ink/80">
                {specialities.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-gold/30 pt-8">
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-display text-4xl font-semibold text-maroon">{h.value}</dd>
                <dd className="mt-1 text-sm text-muted">{h.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                "Hello Mohsin ji, I saw your website and would like to discuss a calligraphy order."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition hover:bg-maroon"
            >
              <WhatsAppIcon className="h-5 w-5" /> Talk to Mohsin ji
            </a>
            <a
              href={`tel:${site.phoneLink}`}
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-3 text-ink transition hover:border-gold"
            >
              Call {site.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
