# Mohsin's Calligraphy — Website

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4. Fully static, SEO-ready one-page site.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Edit content
Everything (phone, address, hours, services, gallery, reviews, FAQ) is in **`lib/site.ts`**.

## Add real photos
1. Put images in `public/gallery/` (e.g. `wedding-1.jpg`).
2. In `lib/site.ts`, add `image: "/gallery/wedding-1.jpg"` to a gallery item.
Items without an image show a hand-lettered placeholder. The Certificates photos are real work; the other gallery images are sample designs to swap for real photos when available.

The About section placeholder (`components/About.tsx`) can be swapped for a real studio photo too.

## Features
- Hero, About, Services, Filterable Gallery with lightbox, Process, Google reviews, FAQ, Contact
- Enquiry form sends a pre-filled WhatsApp message (no backend needed)
- Floating WhatsApp button, click-to-call, Google Map + directions
- SEO: metadata, Open Graph, LocalBusiness + FAQ JSON-LD schema, sitemap.xml, robots.txt
- Responsive, accessible, respects reduced-motion

## Deploy (free)
Push to GitHub → import on https://vercel.com → Deploy. Then point the domain (mohsincalligraphy.com) to Vercel.
Update `url` in `lib/site.ts` if the domain is different.
