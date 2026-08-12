/**
 * Site-wide constants.
 *
 * Layout and imagery come from the original Framer design; the copy has been
 * rewritten for Arihant Dental Care, Kothrud, Pune.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * UNVERIFIED: every value in `contact` below was sourced from third-party
 * directory listings (Google Maps, Eka Care), not from the clinic. Confirm
 * the phone number, suite number and hours with the client before launch —
 * aggregator listings for Indian clinics are frequently stale or carry
 * call-tracking proxy numbers.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Arihant Dental Care",
  wordmark: "ARIHANT",
  url: "https://arihantdentalcare.example.com",
  tagline: "Mon–Sat · 10:30 AM–2 PM & 6:30–9 PM · Kothrud Depot, Paud Road",
  description:
    "Arihant Dental Care is a dental clinic in Kothrud, Pune offering preventive, cosmetic, orthodontic and restorative treatment — from cleanings and root canals to aligners, crowns and implants.",
  ogImage: "https://framerusercontent.com/assets/cwBTILGzBOWum8xPiUBOFRq2X5U.png",
} as const;

export const contact = {
  phoneDisplay: "+91 92233 97999",
  phoneHref: "tel:+919223397999",
  addressLine1: "Shivdatta Plaza, Office No. 10, 2nd Floor",
  addressLine2: "Paud Road, Near Kothrud Depot, Pune 411038",
  /** Consulting hours, used by the contact page and booking section. */
  hoursWeekday: "Mon–Sat · 10:30 AM–2:00 PM & 6:30 PM–9:00 PM",
  hoursSunday: "Sunday · Closed",
  mapEmbed:
    "https://maps.google.com/maps?q=Arihant%20Dental%20Care%2C%20Paud%20Road%2C%20Kothrud%2C%20Pune%20411038&z=16&output=embed",
  mapLink: "https://maps.app.goo.gl/CWQPAfbADMMrGfQo9",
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
