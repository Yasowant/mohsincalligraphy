import Image from "next/image";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink py-14 text-paper/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <a href="#top" aria-label={`${site.name} home`}>
          <Image src={site.logo} alt={site.name} width={1147} height={438} className="h-24 w-auto sm:h-28" />
        </a>
        <p className="font-display text-lg">{site.nameHindi}</p>
        <div className="ornament-line w-48" />
        <p className="max-w-md text-sm leading-relaxed">
          {site.address.line1}, {site.address.line2}, {site.address.city} {site.address.pin} ·{" "}
          <a href={`tel:${site.phoneLink}`} className="hover:text-gold-light">
            {site.phoneDisplay}
          </a>
        </p>
        {site.instagram && (
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-gold-light">
            Instagram
          </a>
        )}
        <p className="text-xs text-paper/40">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
