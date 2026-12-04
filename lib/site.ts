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
  profileImage: "/about-work.jpg",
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

// Gallery images live in /public/gallery. To add a real photo, drop it in that folder
// and add an item here with `image: "/gallery/your-photo.jpg"`.
export const gallery: {
  title: string;
  category: "Certificates" | "Wedding" | "Names" | "Logos" | "Scripts" | "Gifts";
  sample: string;
  image?: string;
}[] = [
  { title: "Certificates of appreciation", category: "Certificates", sample: "Award names", image: "/gallery/certificates-appreciation-awards.jpg" },
  { title: "Conference certificates (IRACON 2025)", category: "Certificates", sample: "Quiz master names", image: "/gallery/certificates-ira-quiz.jpg" },
  { title: "Lokmat National Conclave certificates", category: "Certificates", sample: "Participant names", image: "/gallery/certificates-lokmat-conclave.jpg" },
  { title: "Seminar invitation names", category: "Certificates", sample: "Guest names", image: "/gallery/certificates-seminar-invites.jpg" },
  { title: "Wedding invitation", category: "Wedding", sample: "Aarav & Meera", image: "/gallery/wedding-invitation.jpg" },
  { title: "Name frame", category: "Names", sample: "Ananya", image: "/gallery/name-frame.jpg" },
  { title: "Café wordmark", category: "Logos", sample: "Chai Story", image: "/gallery/cafe-wordmark.jpg" },
  { title: "Urdu verse", category: "Scripts", sample: "محبت", image: "/gallery/urdu-verse.jpg" },
  { title: "Anniversary gift", category: "Gifts", sample: "Forever Yours", image: "/gallery/anniversary-gift.jpg" },
  { title: "Envelope lettering", category: "Wedding", sample: "Mr. & Mrs. Kapoor", image: "/gallery/envelope-lettering.jpg" },
  { title: "Family name plate", category: "Names", sample: "The Sharmas", image: "/gallery/family-name-plate.jpg" },
  { title: "Hindi calligraphy", category: "Scripts", sample: "प्रेम", image: "/gallery/hindi-calligraphy.jpg" },
  { title: "Boutique logo", category: "Logos", sample: "Zara Atelier", image: "/gallery/boutique-logo.jpg" },
  { title: "Wedding place cards", category: "Wedding", sample: "Kabir · Isha", image: "/gallery/wedding-place-cards.jpg" },
  { title: "Arabic Bismillah", category: "Scripts", sample: "بسم الله", image: "/gallery/arabic-bismillah.jpg" },
  { title: "Framed quote", category: "Gifts", sample: "Do small things", image: "/gallery/quote-print.jpg" },
];

// Real public Google reviews (from the business's Google Maps listing).
export const testimonials = [
  {
    name: "Yash N",
    tag: "Calligraphy order",
    text: "Got beautiful calligraphy done by Mohsin ji. The strokes were neat and elegant, and he paid great attention to every detail. Very humble and friendly person, and the work was delivered on time.",
  },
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
