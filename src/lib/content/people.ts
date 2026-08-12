export type Doctor = {
  name: string;
  role: string;
  image: string;
  width: number;
  height: number;
};

/**
 * ─────────────────────────────────────────────────────────────────────────
 * BLOCKED — NEEDS REAL DATA FROM THE CLINIC BEFORE LAUNCH.
 *
 * The six names that shipped here previously ("Dr. Michael Chen" et al.)
 * were invented by the Framer template. They have been removed rather than
 * translated, because inventing a roster of clinicians for a real practice
 * misrepresents who actually treats patients.
 *
 * Only one dentist is attested for this clinic in public listings —
 * Dr. Veena Surana — and even that comes from a directory aggregator, not
 * from the practice. The `image` below is stock photography from the
 * original design, NOT a photograph of her: shipping it as her portrait
 * would misrepresent a real, named person.
 *
 * Before launch, replace with the clinic's actual roster and actual
 * photographs. Each entry needs: name, role, image URL, and the image's
 * intrinsic width/height.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const doctors: Doctor[] = [
  {
    name: "Dr. Veena Surana",
    role: "Dentist — placeholder portrait, awaiting real photograph",
    image: "https://framerusercontent.com/images/CuTyL9rMo7VVPtAHW1CiC23VDZI.jpg",
    width: 3082,
    height: 4623,
  },
];

/**
 * PLACEHOLDER — these are template copy, not real patient feedback. Presenting
 * invented quotes as testimonials for a real practice is fabricated review
 * content; replace with genuine, consented patient quotes (or delete the
 * section) before launch.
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
    q: "How does payment work?",
    a: "You'll get an itemised estimate before treatment begins, so the price we quote is the price you pay. Longer courses of treatment can be staged across visits — ask us at your consultation.",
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
    a: "Whitening, porcelain veneers, composite bonding, and clear aligners. Each one is planned digitally first, so you can see the projected result before we begin.",
  },
  {
    q: "Are clear aligners right for me?",
    a: "They suit most mild to moderate crowding, spacing, and bite issues. Complex rotations or significant bite correction may still be better served by braces — a scan and consultation will tell us which.",
  },
  {
    q: "How can I book an appointment?",
    a: "Use the booking form on this page, or call the clinic directly. Tell us if you're nervous when you book and we'll build in extra time.",
  },
] as const;
