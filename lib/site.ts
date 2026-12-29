// Single source of truth for company facts. Everything here comes from amsa.com.ng
// (About, Clients and Contact pages, read 2026-12-21). See docs/content-sources.md.

export const SITE = {
  name: "AMS Africa",
  legalName: "All Manufacturing Solution Africa Ltd",
  url: "https://amsa.com.ng",
  // Flip to true on launch day (see docs/launch-checklist.md).
  indexable: false,
  tagline: "Innovating Manufacturing, Empowering Industries.",
  description:
    "AMS Africa represents Syntegon and twenty global OEMs in West and Central Africa: processing and packaging lines for pharmaceutical and food manufacturers, installed, commissioned and serviced by local engineers.",
  founded: 2019,
  teamSince: 2014,
  mission: "To provide quality and affordable, tailor-made solutions for manufacturing industries.",
  vision: "To be a globally dependable partner for manufacturing industries.",
  values: ["Excellence", "Innovation", "Integrity", "Quality", "Mutual respect"],
  address: {
    street: "Plot 4, Oyetubo Street",
    area: "Ikeja",
    city: "Lagos",
    postcode: "101233",
    country: "Nigeria",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=4+Oyetubo+Street+Ikeja+Lagos",
    geo: "6.6018° N, 3.3515° E",
  },
  phones: [
    { label: "+234 809 049 0918", href: "tel:+2348090490918" },
    { label: "+234 703 415 9406", href: "tel:+2347034159406" },
    { label: "+234 811 390 0567", href: "tel:+2348113900567" },
  ],
  // WhatsApp line for the chat assistant's hand-off (digits only, country code first).
  // Placeholder: the first office number. Confirm which number has WhatsApp before launch.
  whatsapp: "2348090490918",
  // The old site lists both addresses. Confirm which inbox is monitored before launch.
  email: "info@amsafrica.com.ng",
  emailAlt: "info.amsafrica@gmail.com",
  hours: [
    { d: "Mon – Fri", h: "09:00 – 18:00" },
    { d: "Saturday", h: "09:00 – 16:00" },
    { d: "Sunday", h: "Closed" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/amsafrica/" },
    { label: "Instagram", href: "https://www.instagram.com/amsafricang/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61558781805688" },
    { label: "X", href: "https://x.com/ALLMANUFAC61494" },
  ],
  stats: [
    { n: 20, suffix: "+", label: "Global OEM partners", note: "Germany, Switzerland, Italy, Japan and beyond" },
    { n: 50, suffix: "+", label: "Enterprise clients", note: "Pharma, food, beverage and FMCG" },
    { n: 15, suffix: "+", label: "African markets", note: "West and Central Africa" },
    { n: 99.5, suffix: "%", label: "Operational reliability", note: "Turnkey installation and aftersales SLA", decimals: 1 },
  ],
};

export const NAV = [
  { href: "/solutions/", label: "Solutions" },
  { href: "/services/", label: "Services" },
  { href: "/how-we-work/", label: "How we work" },
  { href: "/partners/", label: "Partners" },
  { href: "/about/", label: "About" },
  { href: "/team/", label: "Team" },
  { href: "/contact/", label: "Contact" },
];
