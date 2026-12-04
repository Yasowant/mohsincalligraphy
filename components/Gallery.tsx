"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { gallery, site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const categories = ["All", "Certificates", "Wedding", "Names", "Logos", "Scripts", "Gifts"] as const;

function Artwork({ item, large = false }: { item: (typeof gallery)[number]; large?: boolean }) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={`${item.title}: ${item.category.toLowerCase()} calligraphy by ${site.name}`}
        fill
        sizes={large ? "90vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
        className={large ? "object-contain" : "object-cover"}
      />
    );
  }
  const isUrdu = /[؀-ۿ]/.test(item.sample);
  const isHindi = /[ऀ-ॿ]/.test(item.sample);
  const font = isUrdu ? "font-urdu leading-[2]" : isHindi ? "font-display font-semibold" : "font-script";
  return (
    <div className="paper-texture flex h-full w-full items-center justify-center p-8">
      <span
        className={`${font} text-center text-ink ${large ? "text-6xl sm:text-8xl" : "text-5xl"}`}
        lang={isUrdu ? "ur" : isHindi ? "hi" : "en"}
      >
        {item.sample}
      </span>
    </div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const items = active === "All" ? gallery : gallery.filter((g) => g.category === active);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, items.length]);

  return (
    <section id="gallery" className="paper-texture py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="A glimpse of our work"
          subtitle="Certificates, wedding cards, names, logos and scripts. Each one unique, each one handwritten."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter gallery">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => {
                setActive(c);
                setLightbox(null);
              }}
              className={`rounded-full px-5 py-2 text-sm transition ${
                active === c ? "bg-ink text-paper" : "border border-ink/15 text-ink/70 hover:border-gold hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <button
              key={item.title}
              onClick={() => setLightbox(i)}
              className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-gold/25 text-left shadow-sm transition hover:shadow-xl"
              aria-label={`Open ${item.title}`}
            >
              <div className="absolute inset-0 transition duration-500 group-hover:scale-105">
                <Artwork item={item} />
              </div>
              <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/85 to-transparent p-5 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs uppercase tracking-[0.3em] text-gold-light">{item.category}</p>
                <p className="mt-1 font-display text-xl text-paper">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
        <p className="mt-12 text-center text-muted">
          Want more designs, or something made just for you?{" "}
          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Mohsin ji, please share more samples of your calligraphy work.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-maroon underline decoration-gold underline-offset-4 hover:text-ink"
          >
            Ask for samples on WhatsApp
          </a>
        </p>
      </div>

      {lightbox !== null && items[lightbox] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={items[lightbox].title}
          onClick={() => setLightbox(null)}
        >
          <div className="relative h-[80vh] w-full max-w-4xl overflow-hidden rounded-sm" onClick={(e) => e.stopPropagation()}>
            <Artwork item={items[lightbox]} large />
          </div>
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 h-12 w-12 rounded-full border border-paper/30 text-2xl text-paper hover:border-gold-light"
            aria-label="Close"
          >
            ×
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + items.length) % items.length);
            }}
            className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-paper/30 text-2xl text-paper hover:border-gold-light sm:left-8"
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % items.length);
            }}
            className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-paper/30 text-2xl text-paper hover:border-gold-light sm:right-8"
            aria-label="Next"
          >
            ›
          </button>
          <p className="absolute bottom-6 left-0 right-0 text-center font-display text-xl text-paper">
            {items[lightbox].title}
          </p>
        </div>
      )}
    </section>
  );
}
