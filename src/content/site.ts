/**
 * ─────────────────────────────────────────────────────────────────────────
 *  BASS CARPENTRY — ALL EDITABLE BUSINESS CONTENT LIVES IN THIS FILE.
 *  Anything marked [PLACEHOLDER] is sample text. Replace it with the real thing.
 * ─────────────────────────────────────────────────────────────────────────
 */

const unsplash = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const site = {
  name: "Bass Carpentry",
  tagline: "Handcrafted woodwork, built to outlast trends.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.basscarpentry.com", // [PLACEHOLDER] domain
  description:
    "Bass Carpentry builds custom cabinetry, built-ins, decks, pergolas, furniture and millwork in Austin, TX and Central Texas. Handcrafted, measured twice, cut once.",
  location: "Austin, TX",
  // [PLACEHOLDER] contact details
  phone: "(512) 555-0100",
  phoneHref: "+15125550100",
  email: "hello@basscarpentry.com",
  address: {
    street: "123 Workshop Lane",
    city: "Austin",
    region: "TX",
    postalCode: "78701",
    country: "US",
  },
  hours: [
    { days: "Mon – Fri", time: "7:30 am – 5:00 pm" },
    { days: "Saturday", time: "By appointment" },
    { days: "Sunday", time: "Closed" },
  ],
  instagram: { handle: "@basscarpentry", url: "https://instagram.com/basscarpentry" },
  geo: { lat: 30.2672, lng: -97.7431 },
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Custom carpentry · Austin, TX",
  headline: "Handcrafted woodwork, built to outlast trends.",
  subline:
    "Cabinetry, built-ins, decks and furniture, designed and built by hand for homes in Austin, Texas and across Central Texas.",
  primaryCta: { label: "Start a Project", href: "#contact" },
  secondaryCta: { label: "See Our Work", href: "#work" },
};

export const marqueeItems = [
  "Custom Cabinetry",
  "Built-ins",
  "Decks & Pergolas",
  "Furniture",
  "Trim & Millwork",
  "Repairs",
];

export type ServiceIcon = "cabinetry" | "builtins" | "deck" | "furniture" | "millwork" | "repairs";

export const services: { id: ServiceIcon; title: string; description: string; spec: string }[] = [
  {
    id: "cabinetry",
    title: "Custom Cabinetry",
    description:
      "Kitchens, vanities and mudrooms built to your exact walls, with dovetailed drawers and doors that close like they mean it.",
    spec: "DOVETAIL · SOFT-CLOSE",
  },
  {
    id: "builtins",
    title: "Built-ins",
    description:
      "Bookcases, window seats, media walls and pantry systems that look like they grew with the house.",
    spec: "SCRIBED · FLUSH-FIT",
  },
  {
    id: "deck",
    title: "Decks & Pergolas",
    description:
      "Outdoor structures framed for the Texas sun and weather, with clean joinery and hardware that lasts.",
    spec: "CEDAR · MORTISE & TENON",
  },
  {
    id: "furniture",
    title: "Furniture",
    description:
      "Dining tables, benches, desks and one-of-a-kind pieces, made from solid hardwood and finished by hand.",
    spec: "SOLID HARDWOOD",
  },
  {
    id: "millwork",
    title: "Trim & Millwork",
    description:
      "Crown, wainscoting, casing and custom profiles that give a room its finishing detail.",
    spec: "CROWN · CASING · PANEL",
  },
  {
    id: "repairs",
    title: "Repairs",
    description:
      "Wobbly chairs, water-damaged trim, stuck doors. Honest repairs by someone who cares about the original work.",
    spec: "RESTORE · REFIT",
  },
];

// [PLACEHOLDER] projects. Swap titles, labels and photos for real jobs.
export const projects: {
  id: string;
  title: string;
  category: string;
  materials: string;
  location: string;
  description: string;
  cover: string;
  images: string[];
}[] = [
  {
    id: "hill-country-kitchen",
    title: "Hill Country Kitchen",
    category: "Custom Cabinetry",
    materials: "White oak · Brass pulls",
    location: "Westlake, Austin",
    description:
      "[Project description goes here] Full-height shaker cabinetry with a hand-finished oak island and inset doors.",
    cover: unsplash("1541123437800-1bb1317badc2", 1200),
    images: [
      unsplash("1541123437800-1bb1317badc2"),
      unsplash("1565538810643-b5bdb714032a"),
      unsplash("1556911220-bff31c812dba"),
    ],
  },
  {
    id: "library-wall",
    title: "The Library Wall",
    category: "Built-ins",
    materials: "Walnut · Maple ply",
    location: "Tarrytown, Austin",
    description:
      "[Project description goes here] Floor-to-ceiling shelving with integrated lighting and a rolling ladder.",
    cover: unsplash("1513694203232-719a280e022f", 1200),
    images: [
      unsplash("1513694203232-719a280e022f"),
      unsplash("1600210492486-724fe5c67fb0"),
      unsplash("1586023492125-27b2c045efd7"),
    ],
  },
  {
    id: "backyard-pergola",
    title: "Backyard Pergola",
    category: "Decks & Pergolas",
    materials: "Western cedar · Stainless",
    location: "Lakeway",
    description:
      "[Project description goes here] A cedar pergola with exposed mortise-and-tenon joinery over a hardwood deck.",
    cover: unsplash("1600585154340-be6161a56a0c", 1200),
    images: [
      unsplash("1600585154340-be6161a56a0c"),
      unsplash("1600607687939-ce8a6c25118c"),
      unsplash("1600210492486-724fe5c67fb0"),
    ],
  },
  {
    id: "walnut-dining-table",
    title: "Walnut Dining Table",
    category: "Furniture",
    materials: "Black walnut · Hardwax oil",
    location: "Round Rock",
    description:
      "[Project description goes here] A ten-foot live-edge table with butterfly keys and a hand-rubbed finish.",
    cover: unsplash("1617806118233-18e1de247200", 1200),
    images: [
      unsplash("1617806118233-18e1de247200"),
      unsplash("1597072689227-8882273e8f6a"),
      unsplash("1540518614846-7eded433c457"),
    ],
  },
  {
    id: "mantel-and-millwork",
    title: "Mantel & Millwork",
    category: "Trim & Millwork",
    materials: "Poplar · Painted MDF",
    location: "Cedar Park",
    description:
      "[Project description goes here] Board-and-batten, wainscot and a statement mantel for a 1960s ranch.",
    cover: unsplash("1600607687939-ce8a6c25118c", 1200),
    images: [
      unsplash("1600607687939-ce8a6c25118c"),
      unsplash("1586023492125-27b2c045efd7"),
      unsplash("1513694203232-719a280e022f"),
    ],
  },
  {
    id: "floating-desk",
    title: "Floating Desk & Shelf",
    category: "Furniture",
    materials: "White oak · Natural oil",
    location: "East Austin",
    description:
      "[Project description goes here] A wall-hung desk and shelf that disappear into the room when not in use.",
    cover: unsplash("1597072689227-8882273e8f6a", 1200),
    images: [
      unsplash("1597072689227-8882273e8f6a"),
      unsplash("1617806118233-18e1de247200"),
      unsplash("1540518614846-7eded433c457"),
    ],
  },
  {
    id: "modern-pantry",
    title: "Pantry & Butler's Nook",
    category: "Custom Cabinetry",
    materials: "Rift oak · Black hardware",
    location: "Georgetown",
    description:
      "[Project description goes here] Glass-front cabinetry and a stone-topped bar between kitchen and dining room.",
    cover: unsplash("1622372738946-62e02505feb3", 1200),
    images: [
      unsplash("1622372738946-62e02505feb3"),
      unsplash("1565538810643-b5bdb714032a"),
      unsplash("1541123437800-1bb1317badc2"),
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Consult",
    dims: "STEP 01 · 60 MIN",
    description:
      "We walk the space, talk through how you live, and set a realistic budget and timeline. Free, no pressure.",
    joint: "tenon",
  },
  {
    step: "02",
    title: "Design",
    dims: "STEP 02 · 1–2 WKS",
    description:
      "Measured drawings, material samples and a fixed quote. You approve every detail before a board is cut.",
    joint: "dovetail",
  },
  {
    step: "03",
    title: "Build",
    dims: "STEP 03 · 2–8 WKS",
    description:
      "Built by hand in the shop from kiln-dried hardwoods, with progress photos along the way.",
    joint: "mortise",
  },
  {
    step: "04",
    title: "Install",
    dims: "STEP 04 · 1–5 DAYS",
    description:
      "Careful delivery, scribed to your walls, finished, and cleaned up. We leave it better than we found it.",
    joint: "finger",
  },
] as const;

export const about = {
  eyebrow: "The craftsman",
  title: "Built by hand, one measured cut at a time.",
  // [PLACEHOLDER] story copy
  paragraphs: [
    "[About copy goes here] Bass Carpentry started in a one-car garage with a bench, a handful of hand planes and a belief that a well-made thing should outlast the person who made it.",
    "[About copy goes here] Today the work ranges from kitchens to pergolas to dining tables, but the approach hasn't changed: listen closely, measure twice, and never ship something we wouldn't put in our own home.",
  ],
  signature: "[Owner name]",
  /** Put a photo in /public (e.g. "/portrait.jpg") and set this to show it instead of the placeholder. */
  portraitSrc: "",
  portraitCaption: "[Portrait: replace with a photo of the owner at the bench]",
};

// [PLACEHOLDER] stats
export const stats = [
  { value: 12, suffix: "+", label: "Years in business" },
  { value: 240, suffix: "+", label: "Projects completed" },
  { value: 35, suffix: "", label: "Hardwood species in the rack" },
  { value: 100, suffix: "%", label: "Handmade in Austin" },
];

// Placeholders only. Do NOT invent reviews. Replace with real client quotes.
export const testimonials = [
  { quote: "[Client review goes here]", name: "[Client name]", detail: "[Project type · City]" },
  { quote: "[Client review goes here]", name: "[Client name]", detail: "[Project type · City]" },
  { quote: "[Client review goes here]", name: "[Client name]", detail: "[Project type · City]" },
];

export const serviceArea = {
  title: "Proudly serving Austin & Central Texas",
  intro:
    "Our shop is in Austin and we travel across the region. Not on the list? Ask. We often make exceptions for the right project.",
  // lat/lng used to place pins on the stylized map
  cities: [
    { name: "Austin", lat: 30.2672, lng: -97.7431, hub: true },
    { name: "Round Rock", lat: 30.5083, lng: -97.6789 },
    { name: "Cedar Park", lat: 30.5052, lng: -97.8203 },
    { name: "Georgetown", lat: 30.6333, lng: -97.6772 },
    { name: "Leander", lat: 30.5788, lng: -97.8531 },
    { name: "Pflugerville", lat: 30.4394, lng: -97.62 },
    { name: "Manor", lat: 30.3405, lng: -97.5567 },
    { name: "Lakeway", lat: 30.3632, lng: -97.9795 },
    { name: "Bee Cave", lat: 30.3085, lng: -97.9417 },
    { name: "Dripping Springs", lat: 30.1902, lng: -98.0867 },
    { name: "Buda", lat: 30.0852, lng: -97.8403 },
    { name: "Kyle", lat: 29.9891, lng: -97.8772 },
    { name: "San Marcos", lat: 29.8833, lng: -97.9414 },
  ] as { name: string; lat: number; lng: number; hub?: boolean }[],
};

export const instagramCta = {
  title: "Follow the build on Instagram",
  body: "Shavings, sketches and finished pieces. See what's on the bench this week.",
};

export const contact = {
  title: "Let's measure up your project.",
  intro:
    "Tell us a little about what you're dreaming up. We reply to every inquiry within 1–2 business days.",
  projectTypes: ["Cabinetry", "Built-ins", "Deck/Pergola", "Furniture", "Trim/Millwork", "Repair", "Other"],
  budgets: [
    "Under $2,500",
    "$2,500 – $7,500",
    "$7,500 – $15,000",
    "$15,000 – $30,000",
    "$30,000+",
    "Not sure yet",
  ],
  success: "Thanks! We'll be in touch within 1–2 business days.",
};

export const footer = {
  blurb: "Custom carpentry & woodworking in Austin, Texas.",
};
