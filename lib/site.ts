// All website content lives here — edit this file to update text, phone, services, etc.

export const site = {
  name: "Mohsin's Calligraphy",
  nameHindi: "मोहसिन'स कैलीग्राफी",
  tagline: "Handcrafted calligraphy for life's most beautiful moments",
  description:
    "Mohsin's Calligraphy is a calligraphy artist studio in Malviya Nagar, New Delhi, offering certificate writing, logo design, personal commissions, wedding card writing, calligraphy classes and workshops, and live event calligraphy.",
  url: "https://mohsincalligraphy.com",
  phoneDisplay: "+91 74289 78781",
  phoneLink: "+917428978781",
  whatsapp: "917428978781",
  email: "", // add an email address here if available
  address: {
    line1: "Third floor, H-188, near Shiv Mandir",
    line2: "Savitri Nagar, Malviya Nagar",
    city: "New Delhi",
    state: "Delhi",
    pin: "110017",
    country: "IN",
  },
  geo: { lat: 28.5388481, lng: 77.2168129 },
  mapsUrl: "https://maps.google.com/?cid=17383739507162592101",
  reviewUrl: "https://maps.google.com/?cid=17383739507162592101",
  hours: "Open till 10:00 PM · call to confirm timings",
  rating: 4.9,
  reviewCount: 271,
  logo: "/logo-gold.png",
  logoDark: "/logo-dark.png",
  profileImage: "/about-mohsin.jpg",
  ogImage: "/og-image.jpg",
  instagram: "", // e.g. "https://www.instagram.com/..."
};

export const services = [
  {
    title: "Certificate Writing",
    text: "Names and details hand-written on certificates, awards and diplomas for schools, colleges, companies and events.",
    icon: "certificate",
  },
  {
    title: "Logo Design",
    text: "Hand-lettered logos and wordmarks for cafés, boutiques, startups and personal brands, delivered ready to use.",
    icon: "star",
  },
  {
    title: "Personal Commissions",
    text: "Names, quotes, verses and keepsakes in English, Urdu, Arabic or Hindi, made to order as gifts or for your home.",
    icon: "pen",
  },
  {
    title: "Wedding Card Writing",
    text: "Guest names, envelopes and invitation suites written by hand, so your wedding cards feel truly personal.",
    icon: "rings",
  },
  {
    title: "Calligraphy Classes & Workshops",
    text: "Beginner and advanced classes, plus group workshops for schools, offices and private events.",
    icon: "class",
  },
  {
    title: "Live Event Calligraphy",
    text: "On-the-spot personalised writing at weddings, corporate events and brand activations.",
    icon: "spark",
  },
];

// Gallery photos (all real work) live in /public/gallery. To add one, drop the photo
// in that folder and add an item here.
export const gallery: {
  title: string;
  category: "Certificates" | "Logos" | "Personal" | "Wedding" | "Workshops" | "Live events" | "Rewards";
  image: string;
  featured?: boolean; // the 6 photos shown under "All"
}[] = [
  { title: "Certificates of appreciation", category: "Certificates", image: "/gallery/certificates-appreciation-awards.jpg", featured: true },
  { title: "Conference certificates (IRACON 2025)", category: "Certificates", image: "/gallery/certificates-ira-quiz.jpg" },
  { title: "Lokmat National Conclave certificates", category: "Certificates", image: "/gallery/certificates-lokmat-conclave.jpg" },
  { title: "Seminar invitation names", category: "Certificates", image: "/gallery/certificates-seminar-invites.jpg" },
  { title: "Einstellen.AI appreciation certificates", category: "Certificates", image: "/gallery/certificates-einstellen-ai.jpg" },
  { title: "Anu Ka Josh logo", category: "Logos", image: "/gallery/logo-anu-ka-josh.jpg" },
  { title: "Rooh Sukoon logo", category: "Logos", image: "/gallery/logo-rooh-sukoon.jpg", featured: true },
  { title: "Flor Studio logo", category: "Logos", image: "/gallery/logo-flor-studio.jpg" },
  { title: "Arabic calligraphy seal", category: "Logos", image: "/gallery/logo-arabic-seal.jpg" },
  { title: "Mehfil-e-Guftagu logo", category: "Logos", image: "/gallery/logo-mehfil-e-guftagu.jpg" },
  { title: "Welcome to India note", category: "Personal", image: "/gallery/letter-welcome-to-india.jpg" },
  { title: "70 years celebration tribute", category: "Personal", image: "/gallery/letter-70-years-celebration.jpg" },
  { title: "Personal letter", category: "Personal", image: "/gallery/letter-dear-ajay.jpg" },
  { title: "Welcome letter with envelope", category: "Personal", image: "/gallery/letter-dear-veronika.jpg" },
  { title: "Brand story for Panghat", category: "Personal", image: "/gallery/letter-panghat-story.jpg" },
  { title: "Framed piece with Urdu border", category: "Personal", image: "/gallery/framed-urdu-border.jpg" },
  { title: "Product story cards", category: "Personal", image: "/gallery/product-story-cards.jpg" },
  { title: "Letter in Hindi", category: "Personal", image: "/gallery/letter-hindi.jpg" },
  { title: "Scroll invitation", category: "Personal", image: "/gallery/scroll-invitation.jpg" },
  { title: "Hand-written personal note", category: "Personal", image: "/gallery/letter-personal-note.jpg" },
  { title: "Framed poem, 'If' by Rudyard Kipling", category: "Personal", image: "/gallery/framed-poem-if.jpg" },
  { title: "Wedding envelope names", category: "Wedding", image: "/gallery/wedding-envelopes-names.jpg" },
  { title: "Guest place cards", category: "Wedding", image: "/gallery/wedding-place-cards.jpg" },
  { title: "Family wedding envelopes", category: "Wedding", image: "/gallery/wedding-envelopes-family.jpg" },
  { title: "Names on printed wedding envelopes", category: "Wedding", image: "/gallery/wedding-printed-envelopes.jpg" },
  { title: "Names on a foil wedding card", category: "Wedding", image: "/gallery/wedding-foil-envelope.jpg", featured: true },
  { title: "Calligraphy workshop with Mohsin ji", category: "Workshops", image: "/gallery/workshop-whiteboard.jpg" },
  { title: "Hands-on calligraphy class", category: "Workshops", image: "/gallery/workshop-class.jpg", featured: true },
  { title: "Workshop session at a studio", category: "Workshops", image: "/gallery/workshop-studio-session.jpg" },
  { title: "Group class with students", category: "Workshops", image: "/gallery/workshop-group-class.jpg" },
  { title: "Live demo on the whiteboard", category: "Workshops", image: "/gallery/workshop-whiteboard-demo.jpg" },
  { title: "Lettering demo on the board", category: "Workshops", image: "/gallery/workshop-board-lettering.jpg" },
  { title: "Workshop talk on calligraphy", category: "Workshops", image: "/gallery/workshop-talk.jpg" },
  { title: "Writing names live at an event", category: "Live events", image: "/gallery/live-writing-at-event.jpg", featured: true },
  { title: "PNEUMOCON 2026, Delhi", category: "Live events", image: "/gallery/live-pneumocon-2026.jpg" },
  { title: "Name writing at the registration desk", category: "Live events", image: "/gallery/live-registration-desk.jpg" },
  { title: "IRACON 2025", category: "Live events", image: "/gallery/live-iracon-2025.jpg" },
  { title: "Calligraphy stall at an expo", category: "Live events", image: "/gallery/live-expo-stall.jpg" },
  { title: "Writing guests' names on the spot", category: "Live events", image: "/gallery/live-names-table.jpg" },
  { title: "Brand activation stall", category: "Live events", image: "/gallery/live-brand-activation.jpg" },
  { title: "Names on bottles at a corporate event", category: "Live events", image: "/gallery/live-bottle-names.jpg" },
  { title: "Personalised gifts for guests", category: "Live events", image: "/gallery/live-guest-gifts.jpg" },
  { title: "Corporate event", category: "Live events", image: "/gallery/live-corporate-event.jpg" },
  { title: "Certificate presented at an event", category: "Live events", image: "/gallery/live-certificate-handover.jpg" },
  { title: "Certificate of appreciation at an event", category: "Live events", image: "/gallery/live-certificate-award.jpg" },
  { title: "At an international event", category: "Live events", image: "/gallery/live-international-event.jpg" },
  { title: "Honoured at the Mohsin Calligraphy stall", category: "Rewards", image: "/gallery/rewards-stall-honour.jpg" },
  { title: "Recognition at Jashn-e-Urdu", category: "Rewards", image: "/gallery/rewards-jashn-e-urdu.jpg" },
  { title: "Award on stage", category: "Rewards", image: "/gallery/rewards-stage-award.jpg" },
  { title: "Felicitation", category: "Rewards", image: "/gallery/rewards-felicitation.jpg" },
  { title: "Certificate of recognition", category: "Rewards", image: "/gallery/rewards-certificate.jpg" },
  { title: "Appreciation letter from the CBI", category: "Rewards", image: "/gallery/rewards-cbi-letter.jpg", featured: true },
  { title: "Thank-you letter from the High Commission of Singapore", category: "Rewards", image: "/gallery/rewards-singapore-high-commission.jpg" },
  { title: "Appreciation certificate, New Delhi Bar Association", category: "Rewards", image: "/gallery/rewards-delhi-bar-association.jpg" },
];

// Real public Google reviews (from the business's Google Maps listing).
export const testimonials = [
  {
    name: "Diwakar Kumar",
    tag: "Custom piece",
    text: "The craftsmanship, attention to detail, and artistic flair are simply outstanding. Every stroke is precise and elegant, showing true mastery of the art form.",
  },
  {
    name: "Mahendranath Gunti",
    tag: "Daughter's birthday",
    text: "From custom invitations to decorative signage, the calligraphy added a unique and sophisticated touch to the occasion. Guests were mesmerized by the beauty of the calligraphy.",
  },
  {
    name: "Sakshi Singh",
    tag: "Calligraphy order",
    text: "Absolutely loved the work! The calligraphy was elegant, neat, and full of character. You can really see the passion and effort behind every stroke.",
  },
  {
    name: "Rohit Adlakha",
    tag: "Wedding gift",
    text: "I have experienced many personalized services, but the professionalism, work ethic, and skills Mohsin's demonstrates are unparalleled.",
  },
  {
    name: "Anushka Saxena",
    tag: "Event calligraphy",
    text: "Their work was the talk of the evening, and I received countless compliments. Thank you for making our special day even more memorable!",
  },
  {
    name: "Amit Kumar Bhontle",
    tag: "Calligraphy order",
    text: "The work is beautiful, clean, and very professionally done. The attention to detail and finishing is truly impressive.",
  },
];

export const process = [
  { step: "01", title: "Share your idea", text: "Call or WhatsApp with the names, text, occasion and the style you like." },
  { step: "02", title: "Choose the style", text: "Pick a script, ink and paper. We suggest what suits your occasion best." },
  { step: "03", title: "Handcrafted with care", text: "Every letter is written by hand with attention to the smallest detail." },
  { step: "04", title: "Ready to cherish", text: "Collect from the studio or get it delivered, ready to frame or gift." },
];

export const faqs = [
  {
    q: "How do I place an order?",
    a: "Send a WhatsApp message or call with your text, occasion and quantity. You can also visit the studio in Savitri Nagar, Malviya Nagar.",
  },
  {
    q: "How long does an order take?",
    a: "It depends on the size of the order. Single pieces are usually quick, while bulk wedding cards need more time — please share your date when you enquire.",
  },
  {
    q: "Do you do bulk wedding card names?",
    a: "Yes. Wedding card and envelope calligraphy is one of the most popular services. Share the guest list and card size to get a quote.",
  },
  {
    q: "Which languages and scripts do you write?",
    a: "English scripts as well as Hindi, Urdu and Arabic calligraphy. Ask on WhatsApp if you have a specific style in mind.",
  },
];
