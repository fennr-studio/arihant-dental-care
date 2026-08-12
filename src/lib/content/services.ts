export type Treatment = {
  slug: string;
  title: string;
  description: string;
  image: string;
  /** Intrinsic source dimensions, used to keep Next/Image aspect ratios honest. */
  width: number;
  height: number;
  alt: string;
};

/** The six treatment cards, in reference order. */
export const treatments: Treatment[] = [
  {
    slug: "invisalign-braces",
    title: "Aligners & Braces",
    description:
      "Straighten your teeth discreetly\nwith modern orthodontic solutions.",
    image: "https://framerusercontent.com/images/0YefLnUkjvjvkhfOYIJW5Su5dI.jpg",
    width: 2500,
    height: 3749,
    alt: "Young patient smiling with braces",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    description:
      "Replace missing teeth with strong,\nnatural-looking permanent solutions.",
    image: "https://framerusercontent.com/images/bROAZRxcRGEHnYz1V1VDgUgBlZQ.jpg",
    width: 5184,
    height: 3456,
    alt: "Close-up of dental implant abutments",
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    description:
      "Safe and effective whitening treatments\nfor a brighter, more confident smile.",
    image: "https://framerusercontent.com/images/32nZmZfZIYWFJBeRBy14nhG9gWs.jpg",
    width: 2816,
    height: 2253,
    alt: "Bright smile after a whitening treatment",
  },
  {
    slug: "teeth-cleaning",
    title: "Teeth Cleaning",
    description:
      "Remove plaque and maintain long-\nterm oral health with professional cleaning.",
    image: "https://framerusercontent.com/images/YpkUIWutghiZVzS6AegXt7Lg0.jpg",
    width: 6000,
    height: 4000,
    alt: "Hygienist applying a professional cleaning treatment",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    description: "Pain-free treatment to save infected\nor damaged teeth.",
    image: "https://framerusercontent.com/images/66O55ed6sirpYhylQMzZ05Twgf0.jpg",
    width: 3456,
    height: 5184,
    alt: "Dentist performing a root canal procedure",
  },
  {
    slug: "veneers",
    title: "Veneers",
    description: "Transform your smile with custom-made\nporcelain veneers.",
    image: "https://framerusercontent.com/images/SOFhnP5Xv1gCHvgRBxZZCfaQic.jpg",
    width: 3840,
    height: 5760,
    alt: "Porcelain veneers being fitted",
  },
];

/** The four icon rows pinned to the bottom-right of the hero. */
export const heroServices = [
  {
    label: "Teeth Cleaning",
    icon: "https://framerusercontent.com/images/4BOyKXUAJoXAxagdqLgZ79HWCIc.png",
  },
  {
    label: "Dental Implants",
    icon: "https://framerusercontent.com/images/Bd59VxutDuDubR9Q5W2dF8EzKyo.png",
  },
  {
    label: "Veneers",
    icon: "https://framerusercontent.com/images/jv9FqUKatOJOb12DuJS9mJZHp94.png",
  },
  {
    label: "Orthodontics",
    icon: "https://framerusercontent.com/images/3iEI2QeCwTMOlBwCQptJ2ONyLs.png",
  },
] as const;

export type Reason = {
  label: string;
  image: string;
  width: number;
  height: number;
  alt: string;
};

/**
 * "Why Thousands of Patients Continue to Choose Our Clinic".
 *
 * The reference exposes four images but only surfaces the first tab label
 * ("Experienced Dentists") in static markup — the remaining three labels are
 * inferred from the imagery. See README → Inferred content.
 */
export const reasons: Reason[] = [
  {
    label: "Experienced Dentists",
    image: "https://framerusercontent.com/images/NH1QdaA53DhckZnK1bvEEmtd9kU.jpg",
    width: 5472,
    height: 3648,
    alt: "Dentist standing in a bright modern treatment room",
  },
  {
    label: "Advanced Imaging",
    image: "https://framerusercontent.com/images/WnAisXVuR68xBuY0hpAs4TxKQZE.jpg",
    width: 4624,
    height: 3083,
    alt: "Clinician reviewing a digital dental X-ray on screen",
  },
  {
    label: "Comfort-First Care",
    image: "https://framerusercontent.com/images/KpMm9nDldJ0RmVtdfvgU5DR4.jpg",
    width: 3456,
    height: 5184,
    alt: "Dentist treating a patient in the chair",
  },
  {
    label: "Modern Facilities",
    image: "https://framerusercontent.com/images/RLgbdYUA1KCkNBldJc1ghckWe0.jpg",
    width: 4672,
    height: 7008,
    alt: "Fully equipped dental operatory",
  },
];

/**
 * The pinned "Your experience made easy" sequence. The reference shows step 1
 * only in static markup; steps 2 and 3 are inferred from the booking flow.
 */
export const processSteps = [
  { n: 1, text: "Choose a convenient time\nonline or by phone." },
  { n: 2, text: "Meet your specialist and\nreview a plan built for you." },
  { n: 3, text: "Start treatment, and leave\nwith a healthier smile." },
] as const;

/** Service page — "Every stage of care, under one roof". */
export const careCategories = [
  {
    title: "Preventive care",
    body: "Cleanings, exams, digital X-rays, and sealants that keep small issues from ever becoming big ones. Most visits take under an hour.",
  },
  {
    title: "Cosmetic dentistry",
    body: "Whitening, veneers, bonding, and clear aligners — subtle, natural-looking improvements planned digitally before we ever touch a tooth.",
  },
  {
    title: "Restorative treatment",
    body: "Implants, crowns, and bridges built with same-day milling technology, restoring full function with fewer appointments.",
  },
] as const;
