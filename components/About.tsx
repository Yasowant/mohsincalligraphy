import { site } from "@/lib/site";
import Reveal from "./Reveal";

const highlights = [
  { value: `${site.rating}★`, label: "Google rating" },
  { value: `${site.reviewCount}`, label: "Google reviews" },
  { value: "100%", label: "Handwritten" },
];

export default function About() {
  return (
    <section id="about" className="paper-texture py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] max-w-md">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-sm border border-gold/50" />
            {/* Replace with a real studio/artist photo: <Image src="/about.jpg" ... /> */}
            <div className="ink-texture relative flex h-full flex-col items-center justify-center rounded-sm p-10 text-center shadow-xl">
              <p className="font-urdu text-5xl leading-loose text-gold-light" lang="ur">
                خوشخطی
              </p>
              <p className="mt-4 font-script text-5xl text-paper">Calligraphy</p>
              <p className="mt-2 font-display text-3xl text-paper/80">कैलीग्राफी</p>
              <div className="ornament-line my-8 w-40" />
              <p className="font-display text-sm uppercase tracking-[0.35em] text-paper/50">One art · Many scripts</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="font-script text-4xl text-gold">Our story</p>
          <h2 className="mt-1 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            The timeless art of beautiful handwriting
          </h2>
          <div className="ornament-line mt-6 w-40" />
          <p className="mt-8 text-lg leading-relaxed text-muted">
            At {site.name}, calligraphy is not just lettering — it is a way to preserve the moments that
            matter. From the names on a wedding card to a verse on the wall of your home, every piece is
            written by hand with patience, precision and a personal touch.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Customers often describe Mohsin ji as humble, kind and generous — and his work as elegant,
            neat and full of character. Visit the studio in Savitri Nagar, Malviya Nagar, or send your
            idea on WhatsApp to get started.
          </p>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-gold/30 pt-8">
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-display text-4xl font-semibold text-maroon">{h.value}</dd>
                <dd className="mt-1 text-sm text-muted">{h.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
