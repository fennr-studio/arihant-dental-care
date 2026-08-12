/**
 * Site-wide constants.
 *
 * Every string here is transcribed from the Framer reference
 * (dentoraclinic.framer.website). Image URLs point at the original design's
 * CDN so the real assets are used rather than stand-ins — see README for how
 * to vendor them into /public instead.
 */

export const site = {
  name: "Dentora",
  wordmark: "DENTORA",
  url: "https://dentoraclinic.example.com",
  tagline: "Same-week appointments · Most insurance accepted · Open Saturdays",
  description:
    "Dentora is a modern dental clinic offering preventive, cosmetic, orthodontic and restorative care — from routine cleanings to Invisalign, implants and veneers.",
  ogImage: "https://framerusercontent.com/assets/cwBTILGzBOWum8xPiUBOFRq2X5U.png",
} as const;

export const contact = {
  phoneDisplay: "+902123450000",
  phoneHref: "tel:+902123450000",
  addressLine1: "1250 Oakwood Avenue",
  addressLine2: "Austin, TX 78701",
  mapEmbed:
    "https://maps.google.com/maps?q=1250%20Oakwood%20Avenue%20Austin%2C%20TX%2078701&z=15&output=embed",
  mapLink:
    "https://maps.google.com/maps?q=1250%20Oakwood%20Avenue%20Austin%2C%20TX%2078701",
} as const;

export type NavItem = { label: string; href: string };

/** Primary navigation, in reference order. */
export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/services" },
  { label: "Insights", href: "/insights" },
  { label: "Team", href: "/team" },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Learn",
    items: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Why Choose Us", href: "/#why-choose-us" },
      { label: "Insights", href: "/insights" },
    ],
  },
  {
    heading: "Discover",
    items: [
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

/** Original asset URLs, grouped by where they appear in the design. */
export const media = {
  heroBackground:
    "https://framerusercontent.com/images/wQeJj7sBVacqMCxZk4PKpEQHcU.jpg",
  aboutHero:
    "https://framerusercontent.com/images/KSmWJkWOKPXZX200e4ms2gKook.jpg",
  bookingPortrait:
    "https://framerusercontent.com/images/CuTyL9rMo7VVPtAHW1CiC23VDZI.jpg",
  /** Full-bleed backdrop for the booking-process section. */
  processBackdrop:
    "https://framerusercontent.com/images/RLgbdYUA1KCkNBldJc1ghckWe0.jpg",
} as const;
