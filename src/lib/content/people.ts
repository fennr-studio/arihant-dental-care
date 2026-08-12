export type Doctor = {
  name: string;
  role: string;
  image: string;
  width: number;
  height: number;
};

/**
 * Names and roles are transcribed from the reference. The team portraits are
 * served from a CMS collection whose image URLs aren't exposed in the public
 * markup, so each doctor is paired with the closest clinical portrait from the
 * same design. See README → Missing assets.
 */
export const doctors: Doctor[] = [
  {
    name: "Dr. Michael Chen",
    role: "Orthodontic Specialist",
    image: "https://framerusercontent.com/images/KpMm9nDldJ0RmVtdfvgU5DR4.jpg",
    width: 3456,
    height: 5184,
  },
  {
    name: "Dr. Alexander Reed",
    role: "Lead Prosthodontist",
    image: "https://framerusercontent.com/images/NH1QdaA53DhckZnK1bvEEmtd9kU.jpg",
    width: 5472,
    height: 3648,
  },
  {
    name: "Dr. James Carter",
    role: "General & Family Dentist",
    image: "https://framerusercontent.com/images/CuTyL9rMo7VVPtAHW1CiC23VDZI.jpg",
    width: 3082,
    height: 4623,
  },
  {
    name: "Dr. Benjamin Hayes",
    role: "Cosmetic Dentist",
    image: "https://framerusercontent.com/images/WnAisXVuR68xBuY0hpAs4TxKQZE.jpg",
    width: 4624,
    height: 3083,
  },
  {
    name: "Dr. Ethan Walker",
    role: "Oral & Implant Surgeon",
    image: "https://framerusercontent.com/images/RLgbdYUA1KCkNBldJc1ghckWe0.jpg",
    width: 4672,
    height: 7008,
  },
  {
    name: "Dr. Daniel Brooks",
    role: "Orthodontic Specialist",
    image: "https://framerusercontent.com/images/bROAZRxcRGEHnYz1V1VDgUgBlZQ.jpg",
    width: 5184,
    height: 3456,
  },
];

/**
 * The reference carousel exposes one testimonial in static markup; the two
 * that follow are written in the same voice. See README → Inferred content.
 */
export const testimonials = [
  {
    quote:
      '"From the moment I walked in, I felt completely\nat ease. The team was welcoming, professional\n, and made every step of my treatment comfortable."',
  },
  {
    quote:
      '"They explained every option before touching a\ntooth, and the written plan matched the final bill\nexactly. I have never had that at a dentist before."',
  },
  {
    quote:
      '"I put off the dentist for six years out of nerves.\nThey gave me extra time, talked me through it,\nand I actually booked my next visit on the way out."',
  },
] as const;

/**
 * FAQ questions are transcribed from the reference. The answers live inside a
 * lazily-rendered accordion that isn't present in the served markup, so they're
 * written here to match the clinic's voice and stated policies.
 * See README → Inferred content.
 */
export const faqs = [
  {
    q: "Do you accept new patients?",
    a: "Yes — we welcome new patients of every age, and we usually have same-week openings. Book online or call the clinic and we'll match you with the right specialist for what you need.",
  },
  {
    q: "What should I expect during my first appointment?",
    a: "It starts with a conversation, not a chair. We ask about your history, sensitivities, and goals, then take digital X-rays and a 3D intraoral scan — no impression trays. You leave with a written plan and, in most cases, a gentle cleaning.",
  },
  {
    q: "Do you accept dental insurance?",
    a: "We work with most major providers and file claims on your behalf. You'll get an itemized estimate before treatment begins, so the price we quote is the price you pay.",
  },
  {
    q: "How often should I visit the dentist?",
    a: "Every six months for most adults. If you're prone to gum disease, wear braces, or smoke, we may suggest three- or four-month intervals — we'll tell you why, not just when.",
  },
  {
    q: "Do you offer emergency dental appointments?",
    a: "Yes. Call us as early in the day as you can and we'll reserve time for you, usually the same day. For pain, swelling, or a knocked-out tooth, treat it as urgent.",
  },
  {
    q: "What cosmetic dental treatments do you offer?",
    a: "Whitening, porcelain veneers, composite bonding, and Invisalign. Each one is planned digitally first, so you can see the projected result before we begin.",
  },
  {
    q: "Is Invisalign right for me?",
    a: "It suits most mild to moderate crowding, spacing, and bite issues. Complex rotations or significant bite correction may still be better served by braces — a scan and consultation will tell us which.",
  },
  {
    q: "How can I book an appointment?",
    a: "Use the booking form on this page, or call the clinic directly. Tell us if you're nervous when you book and we'll build in extra time.",
  },
] as const;
