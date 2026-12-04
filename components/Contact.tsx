"use client";

import { useState } from "react";
import { services, site } from "@/lib/site";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [form, setForm] = useState({ name: "", service: services[0].title, date: "", message: "" });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello Mohsin ji, I'd like to enquire about a calligraphy order.`,
      ``,
      `Name: ${form.name}`,
      `Service: ${form.service}`,
      form.date && `Needed by: ${form.date}`,
      form.message && `Details: ${form.message}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  };

  const input =
    "w-full rounded-sm border border-ink/15 bg-white/70 px-4 py-3 text-ink outline-none transition placeholder:text-ink/35 focus:border-gold focus:ring-2 focus:ring-gold/20";

  return (
    <section id="contact" className="bg-paper-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Let's create together"
          title="Visit or enquire"
          subtitle="Tell us what you have in mind — we'll reply on WhatsApp with ideas and a quote."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <form onSubmit={onSubmit} className="rounded-sm bg-paper p-8 shadow-sm sm:p-10 lg:col-span-3">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Your name</span>
                <input required value={form.name} onChange={update("name")} className={input} placeholder="Full name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Service</span>
                <select value={form.service} onChange={update("service")} className={input}>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Something else</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium">Needed by (optional)</span>
                <input type="date" value={form.date} onChange={update("date")} className={input} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium">Details</span>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  className={input}
                  placeholder="Names / text to write, quantity, size, preferred style…"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-paper transition hover:bg-maroon sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
            </button>
          </form>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="ink-texture rounded-sm p-8 text-paper">
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <PinIcon className="mt-1 h-5 w-5 shrink-0 text-gold-light" />
                  <address className="not-italic leading-relaxed text-paper/80">
                    {site.address.line1},<br />
                    {site.address.line2},<br />
                    {site.address.city}, {site.address.state} {site.address.pin}
                  </address>
                </li>
                <li className="flex gap-4">
                  <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-gold-light" />
                  <a href={`tel:${site.phoneLink}`} className="text-paper/80 hover:text-gold-light">
                    {site.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-4">
                  <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-gold-light" />
                  <span className="text-paper/80">{site.hours}</span>
                </li>
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <a href={`tel:${site.phoneLink}`} className="rounded-full border border-gold/50 py-3 text-center text-sm text-gold-light hover:bg-gold hover:text-ink">
                  Call now
                </a>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gold py-3 text-center text-sm text-ink hover:bg-gold-light"
                >
                  Directions
                </a>
              </div>
            </div>
            <div className="min-h-[280px] flex-1 overflow-hidden rounded-sm border border-gold/30">
              <iframe
                title={`${site.name} location on Google Maps`}
                src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`}
                className="h-full min-h-[280px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
