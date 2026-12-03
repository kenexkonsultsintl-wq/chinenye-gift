// Central site config. Later this moves into Sanity ("Profile" content type).
export const site = {
  // Change this one line when the personal domain (chinenyegift.com) goes live
  url: "https://chinenyegift.kenexkonsultsintl.com",
  // Replace with a clean portrait-based 1200x630 image once Chinenye sends watermark-free photos
  ogImage: {
    url: "/images/og-card.jpg",
    width: 1200,
    height: 630,
    alt: "Chinenye Gift Ekene, Business & Workforce Strategist",
  },
  jobTitle: "Business & Workforce Strategist",
  name: "Chinenye Gift Ekene",
  fullName: "Chinenye Gift Ekene Chukwuocha",
  tagline: "Building People. Strengthening Businesses. Creating Opportunities.",
  shortBio:
    "Business and workforce strategist, recruitment consultant and founder of Kenex Konsults International.",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Expertise", href: "/expertise" },
    { label: "Work & Impact", href: "/work" },
    { label: "Resources", href: "/resources" },
    { label: "Insights", href: "/insights" },
  ],
  links: {
    kenex: "https://www.kenexkonsultsintl.com",
    phCareerConnect: "https://phcareerconnectandjobfair.com",
    kenexSalesAcademy: "https://kenexkonsultsintl.com/sales-academy/",
    kenexHrAcademy: "https://kenexkonsultsintl.com/hr-academy/",
    kentech: "https://jobs.kenexkonsultsintl.com/",
    kenexLinkedIn: "https://www.linkedin.com/company/kenex-konsults-international/",
    kenexLinktree: "https://linktr.ee/kenexkonsultsinternational",
    workplaceReality: "https://www.youtube.com/@Workplace-Realities",
  },
  // Shown on the Contact page and in the footer
  email: "chinenyegift@kenexkonsultsintl.com" as string | null,
  phone: {
    display: "+234 906 835 6851",
    tel: "+2349068356851",
    whatsapp: "https://wa.me/2349068356851",
  },
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/chinenye-gift-anyanso-6b9a43191",
    },
    { label: "Instagram", href: "https://www.instagram.com/hrextrordinary/" },
    {
      label: "Facebook",
      href: "https://www.facebook.com/chinenyegift.anyanso",
    },
    { label: "YouTube", href: "https://www.youtube.com/@chinenyegift" },
  ] as { label: string; href: string }[],
  flags: {
    guideReady: false,
    legalReady: false,
    newsletterReady: false,
  },
};