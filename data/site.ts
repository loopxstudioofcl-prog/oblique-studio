export const agency = {
  name: "OBLIQUE",
  suffix: "®",
  tagline: "Brand & Digital Design Studio",
  email: "hello@oblique.studio",
  whatsapp: "447700900142",
  location: "London, UK — Working Worldwide",
  founded: "2018",
  availability: "Booking Q1 2027 projects",
  socials: [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Behance", href: "https://behance.net" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Dribbble", href: "https://dribbble.com" },
  ],
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 85, suffix: "+", label: "Brands shaped", detail: "From startups to heritage houses" },
  { value: 12, suffix: "", label: "Industry awards", detail: "D&AD, Awwwards, Type Directors" },
  { value: 8, suffix: "", label: "Years in practice", detail: "Independent since 2018" },
  { value: 96, suffix: "%", label: "Client retention", detail: "Long-term creative partnerships" },
];

export const clients = ["AURA", "NORDVIK", "SOLIS", "KOVA", "MAISON NOIR", "VERDE"];

export type Service = {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: "spark" | "globe" | "layers" | "instagram" | "package" | "target";
};

export const services: Service[] = [
  {
    number: "01",
    title: "Brand Identity & Logo Design",
    summary:
      "Distinctive visual systems built on strategy, typography and restraint — made to hold their ground in any room.",
    deliverables: ["positioning", "wordmarks", "design systems"],
    icon: "spark",
  },
  {
    number: "02",
    title: "Website Design & Development",
    summary:
      "Editorial, high-performance websites where every interaction earns its place and every pixel loads with intent.",
    deliverables: ["art direction", "webflow / next.js", "motion"],
    icon: "globe",
  },
  {
    number: "03",
    title: "UI/UX Design",
    summary:
      "Digital products that feel effortless. Clear information architecture paired with a considered, tactile interface.",
    deliverables: ["research", "prototyping", "design systems"],
    icon: "layers",
  },
  {
    number: "04",
    title: "Social Media Creatives",
    summary:
      "Campaigns and content systems designed to stop the scroll without shouting — cohesive across every channel.",
    deliverables: ["campaigns", "motion assets", "templates"],
    icon: "instagram",
  },
  {
    number: "05",
    title: "Packaging Design",
    summary:
      "Physical brand experiences with shelf presence, material intelligence and an unboxing moment worth keeping.",
    deliverables: ["structural design", "print production", "artwork"],
    icon: "package",
  },
  {
    number: "06",
    title: "Digital Marketing & Creative Strategy",
    summary:
      "Sharp positioning and creative direction that turns attention into demand, with measurable commercial intent.",
    deliverables: ["brand strategy", "campaign planning", "growth"],
    icon: "target",
  },
];

export type ProjectCategory = "Identity" | "Digital" | "Packaging" | "Campaign";

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  industry: string;
  description: string;
  challenge: string;
  approach: string;
  outcome: string;
  services: string[];
  metrics: { value: string; label: string }[];
  artwork: "solis" | "nordvik" | "verde" | "kova" | "maison" | "atlas";
  size: "wide" | "standard";
};

export const projects: Project[] = [
  {
    slug: "solis",
    number: "01",
    title: "Solis",
    category: "Identity",
    year: "2025",
    client: "Solis Botanicals",
    industry: "Luxury Skincare",
    description: "A sun-drenched identity for a botanical skincare house redefining daily ritual.",
    challenge:
      "Solis had a remarkable formula but a visual identity that disappeared among a sea of beige wellness brands. They needed to feel unmistakably premium without adopting the category's tired minimalism.",
    approach:
      "We built the system around a single geometric sun mark and an editorial typographic pairing — confident grotesk headings against a refined italic serif. Warm terracotta ink, uncoated stock and precise foil detailing gave the brand a physical warmth that translates seamlessly to screen.",
    outcome:
      "The rebrand launched across 14 SKUs, packaging, retail and digital. Within six months Solis secured placement in three flagship concept stores and saw a 214% lift in direct-to-consumer conversion.",
    services: ["Brand Strategy", "Visual Identity", "Packaging", "Art Direction"],
    metrics: [
      { value: "+214%", label: "DTC conversion" },
      { value: "14", label: "SKUs launched" },
      { value: "3", label: "Flagship stockists" },
    ],
    artwork: "solis",
    size: "wide",
  },
  {
    slug: "nordvik",
    number: "02",
    title: "Nordvik Arkitekter",
    category: "Digital",
    year: "2025",
    client: "Nordvik Arkitekter",
    industry: "Architecture",
    description: "A quiet, architectural digital home for a Copenhagen practice of 22 architects.",
    challenge:
      "Nordvik's portfolio was extraordinary, but their website treated it like a gallery wall — no narrative, no rhythm, no sense of how the studio actually thinks. Prospective clients couldn't grasp their point of view.",
    approach:
      "We designed a content-first editorial platform structured like a printed monograph. Generous margins, a strict modular grid, intentional typographic scale and scroll-linked motion let the buildings breathe while guiding visitors through each project's story.",
    outcome:
      "Average session duration tripled and inbound project enquiries from international developers rose 78% in the first quarter after launch.",
    services: ["Digital Strategy", "Web Design", "Development", "Motion Direction"],
    metrics: [
      { value: "3.1×", label: "Session duration" },
      { value: "+78%", label: "Inbound enquiries" },
      { value: "0.9s", label: "Largest paint" },
    ],
    artwork: "nordvik",
    size: "standard",
  },
  {
    slug: "verde",
    number: "03",
    title: "Verde Soda",
    category: "Packaging",
    year: "2024",
    client: "Verde Beverage Co.",
    industry: "Better-for-you Beverages",
    description: "Bold, shelf-commanding packaging for a botanical sparkling drink with nothing to hide.",
    challenge:
      "Entering a crowded beverage aisle dominated by nostalgia and neon, Verde needed a visual language that communicated natural ingredients and adult sophistication in under two seconds.",
    approach:
      "We stripped the can back to a confident colour block, oversized condensed typography and a single vertical ingredient index. Matte aluminium with a raised varnish detail makes the product feel tactile before it's even opened.",
    outcome:
      "Verde sold out its first 40,000-can run in eleven weeks and was picked up by 60+ independent grocers across the UK.",
    services: ["Packaging Design", "Brand Identity", "Print Production", "Launch Assets"],
    metrics: [
      { value: "40k", label: "Cans sold out" },
      { value: "60+", label: "Retail stockists" },
      { value: "11 wks", label: "To sell-through" },
    ],
    artwork: "verde",
    size: "standard",
  },
  {
    slug: "kova",
    number: "04",
    title: "Kova Capital",
    category: "Identity",
    year: "2024",
    client: "Kova Capital",
    industry: "Financial Technology",
    description: "A sharp, confident identity and product system for a modern private markets platform.",
    challenge:
      "Kova was building serious financial infrastructure but looked like every other startup dashboard. Institutional clients needed to trust them on sight, while founders needed to find the product intuitive.",
    approach:
      "We created a modular monogram derived from interlocking ledger lines, paired with a disciplined black, bone and signal-orange palette. The identity scales from a 16px favicon to a trading floor screen without losing its edge.",
    outcome:
      "Kova closed a $28M Series B four months after the identity and product system rolled out, citing brand maturity in investor feedback.",
    services: ["Brand Identity", "UI/UX System", "Design System", "Web Design"],
    metrics: [
      { value: "$28M", label: "Series B closed" },
      { value: "120+", label: "UI components" },
      { value: "2 wks", label: "Design to handoff" },
    ],
    artwork: "kova",
    size: "standard",
  },
  {
    slug: "maison-noir",
    number: "05",
    title: "Maison Noir",
    category: "Campaign",
    year: "2024",
    client: "Maison Noir",
    industry: "Contemporary Fashion",
    description: "An editorial campaign and art direction system built around form, shadow and negative space.",
    challenge:
      "For its tenth anniversary, Maison Noir wanted a campaign that felt like a cultural statement rather than a seasonal lookbook — with a fraction of a traditional production budget.",
    approach:
      "We built a typographic-led campaign where garment silhouettes are cropped, abstracted and set against monumental letterforms. A restrained palette of ink, bone and one flash of vermilion made every asset instantly recognisable across print, OOH and social.",
    outcome:
      "The campaign earned features in three design publications, drove a 46% increase in launch-week traffic and became the house's permanent visual framework.",
    services: ["Creative Direction", "Campaign Design", "Typography", "Social Creatives"],
    metrics: [
      { value: "+46%", label: "Launch traffic" },
      { value: "3", label: "Editorial features" },
      { value: "18", label: "Campaign assets" },
    ],
    artwork: "maison",
    size: "standard",
  },
  {
    slug: "atlas",
    number: "06",
    title: "Atlas Mobility",
    category: "Digital",
    year: "2023",
    client: "Atlas Mobility",
    industry: "Urban Mobility",
    description: "A design language and digital platform for the next generation of urban transit.",
    challenge:
      "Atlas was launching an electric fleet across five European cities and needed one coherent identity that worked on vehicle livery, wayfinding, an app and public-facing communications.",
    approach:
      "We took inspiration from transit maps and industrial signage: a directional grid, high-contrast numerics and a single signal colour for action points. The app interface follows the same logic so the brand feels unified from street to screen.",
    outcome:
      "Atlas onboarded 120,000 riders in its first six months and was shortlisted for a D&AD designation award.",
    services: ["Brand System", "UI/UX Design", "Wayfinding", "Website"],
    metrics: [
      { value: "120k", label: "Riders in 6 months" },
      { value: "5", label: "Cities launched" },
      { value: "4.8★", label: "App store rating" },
    ],
    artwork: "atlas",
    size: "wide",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We immerse ourselves in your business, audience and competitive landscape. The right question is worth more than a quick answer.",
    outputs: ["Stakeholder interviews", "Audience research", "Competitive audit"],
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We find the sharpest position and build the creative argument behind it — a clear foundation before a single pixel is placed.",
    outputs: ["Brand positioning", "Creative territory", "Roadmap"],
  },
  {
    number: "03",
    title: "Design",
    description:
      "We craft, test and refine every detail: typography, motion, colour, materials and interaction. Nothing is left to chance.",
    outputs: ["Visual exploration", "Design systems", "Prototypes"],
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We ship production-ready assets, documentation and ongoing support so your brand shows up impeccably everywhere.",
    outputs: ["Final files", "Developer handoff", "Brand guidelines"],
  },
];

export const differentiators = [
  {
    number: "01",
    title: "Creative thinking",
    description:
      "We don't recycle trends. Every project begins with a fresh point of view built from your specific strengths.",
  },
  {
    number: "02",
    title: "Unique brand experiences",
    description:
      "Cohesive worlds rather than disconnected assets — from the first impression to the smallest touchpoint.",
  },
  {
    number: "03",
    title: "Attention to detail",
    description:
      "Kerning, easing curves, paper weight. The details people can't quite name are the ones they remember.",
  },
  {
    number: "04",
    title: "Client-focused approach",
    description:
      "Senior people, direct access, honest dialogue. You're part of the studio throughout, not a ticket in a queue.",
  },
  {
    number: "05",
    title: "Quality-driven execution",
    description:
      "We take on fewer projects so each one gets the rigour, time and craft it deserves. No shortcuts, no hand-offs to juniors.",
  },
];

export const testimonials = [
  {
    quote:
      "Oblique didn't just give us a new look — they gave us a point of view we could actually build a company around. The clarity of their thinking is rare.",
    name: "Elena Vos",
    role: "Founder & CEO",
    company: "Solis Botanicals",
    initials: "EV",
  },
  {
    quote:
      "Working with them felt like adding a world-class creative director to our team. Every decision was considered, every deadline was met, and the result exceeded what we thought was possible.",
    name: "Marcus Lind",
    role: "Managing Partner",
    company: "Nordvik Arkitekter",
    initials: "ML",
  },
  {
    quote:
      "They have an almost unnerving ability to find the one idea that makes everything else fall into place. Our packaging has never looked or performed this well.",
    name: "Priya Raman",
    role: "Brand Director",
    company: "Verde Beverage Co.",
    initials: "PR",
  },
  {
    quote:
      "Fast, precise and genuinely original. Oblique understood our institutional ambitions before we could fully articulate them ourselves.",
    name: "Daniel Okafor",
    role: "Co-Founder",
    company: "Kova Capital",
    initials: "DO",
  },
];

export const projectTypes = [
  "Brand Identity & Logo Design",
  "Website Design & Development",
  "UI/UX Design",
  "Social Media Creatives",
  "Packaging Design",
  "Digital Marketing & Creative Strategy",
  "Something else entirely",
];
