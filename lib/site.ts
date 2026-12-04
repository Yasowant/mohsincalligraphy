// All website content lives here — edit this file to update text, phone, services, etc.

export const site = {
  name: "Mohsin's Calligraphy",
  nameHindi: "मोहसिन'स कैलीग्राफी",
  tagline: "Handcrafted calligraphy for life's most beautiful moments",
  description:
    "Mohsin's Calligraphy is a calligraphy artist studio in Malviya Nagar, New Delhi, creating handwritten wedding cards, name art, logos, invitations and personalised gifts.",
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
  mapsUrl:
    "https://www.google.com/maps/place/Mohsin's+Calligraphy/@28.5388481,77.2168129,17z",
  reviewUrl:
    "https://www.google.com/maps/place/Mohsin's+Calligraphy/@28.5388481,77.2168129,17z",
  hours: "Open till 10:00 PM · call to confirm timings",
  rating: 4.9,
  reviewCount: 269,
  logo: "/logo-gold.png",
  logoDark: "/logo-dark.png",
  profileImage: "/artist-profile.jpg",
  ogImage: "/og-image.jpg",
  instagram: "", // e.g. "https://www.instagram.com/..."
};

export const services = [
  {
    title: "Wedding Card Calligraphy",
    text: "Hand-lettered names, envelopes and invitation suites that make your wedding stationery feel truly personal.",
    icon: "rings",
  },
  {
    title: "Name & Monogram Art",
    text: "Your name, a loved one's name or initials turned into a framed piece of art for the home or office.",
    icon: "pen",
  },
  {
    title: "Logo & Brand Lettering",
    text: "Authentic hand-drawn logos and wordmarks for cafés, boutiques, startups and personal brands.",
    icon: "star",
  },
  {
    title: "Arabic, Urdu & Hindi Scripts",
    text: "Traditional scripts and verses written with care — perfect for gifts, décor and special occasions.",
    icon: "script",
  },
  {
    title: "Personalised Gifts",
    text: "Custom quotes, anniversary pieces, certificates and keepsakes that people treasure for years.",
    icon: "gift",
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
  category: "Wedding" | "Names" | "Logos" | "Scripts" | "Gifts";
  sample: string;
  image?: string;
}[] = [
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
    name: "Sakshi Singh",
    text: "Absolutely loved the work! The calligraphy was elegant, neat, and full of character. You can really see the passion and effort behind every stroke. Would definitely recommend to anyone looking for quality calligraphy.",
  },
  {
    name: "Shahid Rasool",
    text: "The calligrapher showcased exceptional skill and creativity. Their attention to detail and personalized approach made the entire experience truly memorable.",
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
