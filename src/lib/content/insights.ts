export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  dateDisplay: string;
  category: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  body: { type: "p" | "h2" | "h3"; text: string }[];
};

/**
 * Article copy is transcribed from the reference's search index. Cover images
 * are matched from the same design's asset library (the CMS originals aren't
 * exposed publicly) — see README → Missing assets.
 */
export const posts: Post[] = [
  {
    slug: "toothbrush-replacement",
    title: "How Often Should You Really Replace Your Toothbrush?",
    excerpt:
      "Three months is the rule of thumb — but frayed bristles, illness, and braces all change the math. Here's what our hygienists actually recommend.",
    date: "2026-06-28",
    dateDisplay: "Jun 28, 2026",
    category: "Oral Health",
    image: "https://framerusercontent.com/images/YpkUIWutghiZVzS6AegXt7Lg0.jpg",
    width: 6000,
    height: 4000,
    alt: "Toothbrush against a blue background",
    body: [
      {
        type: "p",
        text: "Most people keep their toothbrush far too long. The bristles that clean effectively on day one are visibly splayed by month three — and a splayed bristle cleans up to 40% less plaque along the gumline. If you can't remember when you bought your current brush, it's time.",
      },
      { type: "h2", text: "The three-month rule — and its exceptions" },
      {
        type: "p",
        text: "Three months is a solid baseline for most adults. But replace your brush sooner if you've been sick (bacteria linger in bristles), if you wear braces (brackets wear bristles faster), or if you're a naturally firm brusher. Electric brush heads follow the same rule: worn is worn, regardless of the motor behind it.",
      },
      { type: "h3", text: "Soft bristles win, every time" },
      {
        type: "p",
        text: "Medium and hard bristles don't clean better — they wear enamel and recede gums. Choose a soft brush, angle it 45 degrees toward the gumline, and let technique do the work. If your bristles fray within a month, you're pressing too hard, and your gums will thank you for easing up.",
      },
      {
        type: "p",
        text: "Still unsure? Bring your brush to your next cleaning. Our hygienists are happy to check your technique — no judgment, just better brushing.",
      },
    ],
  },
  {
    slug: "teeth-whitening-guide",
    title: "Teeth Whitening: What Works, What Doesn't, and What's Safe",
    excerpt:
      "From whitening strips to in-office treatments, we break down the options by cost, results, and enamel safety.",
    date: "2026-06-10",
    dateDisplay: "Jun 10, 2026",
    category: "Treatments",
    image: "https://framerusercontent.com/images/32nZmZfZIYWFJBeRBy14nhG9gWs.jpg",
    width: 2816,
    height: 2253,
    alt: "Close-up of a bright smile",
    body: [
      {
        type: "p",
        text: "Whitening is the most requested cosmetic treatment at Arihant — and the one with the most misinformation around it. Charcoal pastes, lemon juice, LED kits from social media: some are useless, some are actively harmful. Here's an honest breakdown.",
      },
      { type: "h2", text: "What actually whitens teeth" },
      {
        type: "p",
        text: "Only two ingredients reliably lighten tooth color: hydrogen peroxide and carbamide peroxide. Whitening strips use low concentrations and can lift a shade or two over weeks. Professional in-office whitening uses higher, gum-protected concentrations and typically achieves five to eight shades in a single visit.",
      },
      { type: "h3", text: "What to skip" },
      {
        type: "p",
        text: "Charcoal and baking-soda pastes work by abrasion — they scratch away stain and enamel together. Acidic \u201cnatural\u201d remedies like lemon juice soften enamel permanently. And unregulated LED kits mostly add light to a peroxide gel that would work the same in the dark.",
      },
      {
        type: "p",
        text: "Sensitivity is the most common side effect and is temporary with professional supervision. If you have crowns, veneers, or fillings on visible teeth, talk to us first — restorations don't whiten, and we'll plan around them.",
      },
    ],
  },
  {
    slug: "your-first-visit",
    title: "What to Expect at Your First Arihant Visit",
    excerpt:
      "A step-by-step walkthrough of your first appointment — from digital scans to your personalized care plan — so there are no surprises.",
    date: "2026-05-22",
    dateDisplay: "May 22, 2026",
    category: "Clinic News",
    image: "https://framerusercontent.com/images/WnAisXVuR68xBuY0hpAs4TxKQZE.jpg",
    width: 4624,
    height: 3083,
    alt: "Dentist reviewing a digital X-ray with a patient",
    body: [
      {
        type: "p",
        text: "A first dental visit shouldn't feel like a mystery. At Arihant, your first appointment is about understanding — your history, your goals, and the current state of your oral health — before anyone recommends anything.",
      },
      { type: "h2", text: "Step by step: your first hour with us" },
      {
        type: "p",
        text: "You'll start with a short conversation, not a chair. We ask about past experiences, sensitivities, and what you want from your smile. Then we take digital X-rays and a 3D intraoral scan — no goopy impressions — which takes about ten minutes and lets you see exactly what we see.",
      },
      { type: "h3", text: "Your personalized care plan" },
      {
        type: "p",
        text: "Before you leave, you'll have a written plan: what's urgent, what can wait, and what's optional — each with clear pricing. Nothing begins until you've had time to decide. Most first visits end with a gentle cleaning, so you leave with something done, not just discussed.",
      },
      {
        type: "p",
        text: "Nervous patients are our specialty. Tell us when you book, and we'll build in extra time, explain every step before it happens, and go entirely at your pace.",
      },
    ],
  },
  {
    slug: "early-signs-gum-disease",
    title: "Bleeding Gums Aren't Normal: 5 Early Signs of Gum Disease",
    excerpt:
      "Gum disease is the leading cause of adult tooth loss — and it's almost entirely preventable when caught early. Know the warning signs.",
    date: "2026-05-04",
    dateDisplay: "May 4, 2026",
    category: "Oral Health",
    image: "https://framerusercontent.com/images/KpMm9nDldJ0RmVtdfvgU5DR4.jpg",
    width: 3456,
    height: 5184,
    alt: "Dentist examining a patient in a modern clinic",
    body: [
      {
        type: "p",
        text: "If your gums bleed when you brush or floss, that's not \u201cjust how your gums are.\u201d Bleeding is inflammation, and inflammation is the first stage of gum disease — the leading cause of tooth loss in adults, and one of the most preventable conditions we treat.",
      },
      { type: "h2", text: "Five early warning signs" },
      {
        type: "p",
        text: "Watch for bleeding during brushing, persistent bad breath that returns quickly after brushing, gums that look red or puffy rather than pale pink, gums pulling away from teeth so teeth look longer, and new sensitivity near the gumline. Any one of these is worth a checkup; two or more means book soon.",
      },
      { type: "h3", text: "The good news: early gum disease is reversible" },
      {
        type: "p",
        text: "Gingivitis — the first stage — resolves completely with a professional cleaning and two weeks of consistent brushing and flossing. Once it progresses to periodontitis, the damage to bone is permanent and we can only stop it, not undo it. That difference is why early visits matter so much.",
      },
      {
        type: "p",
        text: "If it's been more than a year since your last cleaning, don't wait for pain. Gum disease is painless until its late stages — which is exactly what makes it dangerous.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
