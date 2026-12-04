import { site } from "@/lib/site";
import { StarIcon, WhatsAppIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="ink-texture relative flex min-h-[100svh] items-center overflow-hidden pt-20">
      {/* decorative flourish */}
      <svg
        className="stroke-draw pointer-events-none absolute -right-20 top-1/2 hidden h-[520px] w-[720px] -translate-y-1/2 opacity-40 md:block"
        viewBox="0 0 720 520"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M40 380c80-160 200-260 300-220s60 180-40 200-120-120 20-200 300-60 340 60-60 220-200 180"
          stroke="url(#g)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M120 460c120-40 260-30 420 10"
          stroke="url(#g)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="720" y2="520">
            <stop stopColor="#9c6f28" />
            <stop offset=".5" stopColor="#e2c27c" />
            <stop offset="1" stopColor="#a8792f" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <a
            href={site.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-paper/5 px-4 py-2 text-sm text-paper/80 transition hover:border-gold/60"
          >
            <span className="flex text-gold-light">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </span>
            <span>
              <strong className="text-paper">{site.rating}</strong> · {site.reviewCount} Google reviews
            </span>
          </a>

          <h1 className="mt-8 font-display text-5xl font-semibold leading-[1.05] text-paper sm:text-6xl lg:text-7xl">
            Every letter,
            <br />
            <span className="font-script text-6xl font-normal text-gold-light sm:text-7xl lg:text-8xl">
              written with love
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/70">
            Hand-lettered wedding cards, name art, logos and keepsakes from a calligraphy studio in
            Malviya Nagar, New Delhi. Each piece is written by hand, with care in every stroke.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                "Hello Mohsin ji, I'd like to enquire about a calligraphy order."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-medium text-ink shadow-lg shadow-gold/20 transition hover:bg-gold-light"
            >
              <WhatsAppIcon className="h-5 w-5" /> Get a quote on WhatsApp
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center rounded-full border border-paper/25 px-8 py-4 text-paper transition hover:border-gold-light hover:text-gold-light"
            >
              View our work
            </a>
          </div>
        </div>

        <div className="hidden items-center justify-center lg:col-span-5 lg:flex">
          <div className="relative">
            <div className="absolute -inset-6 rotate-3 rounded-sm border border-gold/30" />
            <div className="paper-texture relative flex h-[440px] w-[340px] -rotate-2 flex-col items-center justify-center rounded-sm p-10 text-center shadow-2xl">
              <p className="font-display text-xs uppercase tracking-[0.4em] text-muted">Together with their families</p>
              <p className="mt-6 font-script text-6xl leading-tight text-ink">Aarav</p>
              <p className="font-script text-3xl text-gold">&amp;</p>
              <p className="font-script text-6xl leading-tight text-ink">Meera</p>
              <div className="ornament-line my-6 w-32" />
              <p className="font-display text-sm italic text-muted">request the pleasure of your company</p>
              <p className="mt-6 font-display text-xs uppercase tracking-[0.4em] text-maroon">Save the date</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-paper/40 sm:flex"
      >
        Scroll
        <span className="h-10 w-px animate-pulse bg-gold/60" />
      </a>
    </section>
  );
}
