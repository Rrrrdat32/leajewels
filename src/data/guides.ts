export interface GuideSection {
  heading: string;
  body: string[];
}

export interface Guide {
  slug: string;
  title: string;
  label: "Sizing" | "Gifting" | "Care" | "Materials";
  excerpt: string;
  readTime: string;
  sections: GuideSection[];
  relatedProducts: string[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-find-your-ring-size",
    title: "How to Find Your Ring Size at Home",
    label: "Sizing",
    excerpt: "Three reliable ways to measure, when to measure, and what to do if you fall between sizes.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Measure at the right moment",
        body: [
          "Fingers swell with heat and shrink in the cold. Measure at the end of the day, at room temperature, when your hands are at their usual size.",
          "Measure the exact finger you plan to wear the ring on. Fingers on your dominant hand often run slightly larger.",
        ],
      },
      {
        heading: "Three ways to measure at home",
        body: [
          "A reusable ring sizer is the most reliable at-home option. It slides on like a ring, so you feel the real fit over the knuckle.",
          "The paper or string method: wrap a thin strip around the base of the finger, mark where it overlaps, measure the length in millimetres and compare it with the brand's size chart. It is useful, but less precise than a sizer.",
          "Measure a ring you already own: lay it on a ruler, measure the inside diameter in millimetres and match it to the size chart.",
        ],
      },
      {
        heading: "Wide bands and in-between sizes",
        body: [
          "Bands wider than about 6 mm sit tighter, so many people go up half a size. If you are between sizes, choose the larger one.",
          "A good fit slides over the knuckle with slight resistance and does not spin freely once it is on.",
        ],
      },
      {
        heading: "Buying a ring as a gift",
        body: [
          "Borrow a ring they wear on the same finger, or choose an open or adjustable design. Check the listing for resizing or exchange options before you buy.",
        ],
      },
    ],
    relatedProducts: ["reusable-ring-sizer-tool", "fine-stackable-rings-set", "jewelers-loupe-10x"],
  },
  {
    slug: "jewelry-gifts-under-100",
    title: "The Thoughtful Jewelry Gift Guide: Under $100",
    label: "Gifting",
    excerpt: "How to choose a piece they will actually wear, without guessing and without overspending.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Start with what they already wear",
        body: [
          "Notice their metal: mostly gold, mostly silver, or a mix. Check whether their ears are pierced and which necklace lengths they reach for.",
          "A gift that matches their existing pieces will be worn far more than a statement piece that matches nothing.",
        ],
      },
      {
        heading: "Personal, not complicated",
        body: [
          "Initials, birthstones and a short engraving make a piece feel chosen for one person. Keep it small and clean so it works every day.",
        ],
      },
      {
        heading: "Safe choices when you are unsure",
        body: [
          "Pearl studs, a fine gold chain or a beautiful travel case suit almost everyone. Rings are the riskiest gift because of sizing, so read our ring size guide first.",
        ],
      },
      {
        heading: "Presentation matters",
        body: [
          "Add a polishing cloth and a handwritten note. A small care ritual turns a lovely piece into a lasting one.",
        ],
      },
    ],
    relatedProducts: [
      "dainty-initial-pendant-necklace",
      "freshwater-pearl-stud-earrings",
      "birthstone-solitaire-pendant",
      "compact-velvet-travel-jewelry-case",
    ],
  },
  {
    slug: "how-to-clean-and-store-jewelry",
    title: "How to Clean and Store Jewelry So It Lasts",
    label: "Care",
    excerpt: "A simple routine for everyday cleaning, the stones you should never soak, and how to store pieces apart.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Last on, first off",
        body: [
          "Put jewelry on after lotion, perfume and hairspray, and take it off before swimming, exercising or cleaning. Chemicals and chlorine are the fastest way to dull a finish.",
        ],
      },
      {
        heading: "Everyday cleaning",
        body: [
          "For most metals and hard stones: warm water, a drop of mild dish soap and a soft brush. Rinse, then pat completely dry.",
          "Between cleans, a few strokes with a polishing cloth restores the shine on gold and silver.",
        ],
      },
      {
        heading: "Know when not to soak",
        body: [
          "Pearls, opals, turquoise, emeralds and many treated stones are porous or fragile. Wipe them with a soft damp cloth only, and keep them out of ultrasonic cleaners.",
          "Plated pieces wear with scrubbing, so clean them gently and less often.",
        ],
      },
      {
        heading: "Store pieces apart",
        body: [
          "Give every piece its own space so harder stones do not scratch softer metals. Fasten chains before storing to stop tangles.",
          "Keep silver in a closed box or pouch with an anti-tarnish strip, away from bathroom humidity.",
        ],
      },
    ],
    relatedProducts: [
      "jewelry-polishing-cloth",
      "gentle-jewelry-cleaning-solution",
      "ultrasonic-jewelry-cleaner",
      "anti-tarnish-strips",
      "stackable-lined-jewelry-trays",
    ],
  },
  {
    slug: "gold-jewelry-labels-explained",
    title: "Solid, Vermeil, Filled or Plated? Gold Labels Explained",
    label: "Materials",
    excerpt: "What each label means, how long it lasts and which one suits the way you wear jewelry.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Solid gold",
        body: [
          "Karat tells you how much gold is in the alloy: 14k is about 58.3% gold, 18k is 75%. 24k is pure gold, but it is too soft for most everyday jewelry.",
        ],
      },
      {
        heading: "Gold vermeil",
        body: [
          "In the US, vermeil means sterling silver coated with gold of at least 10 karat, at a thickness of at least 2.5 microns. It is thicker than standard plating and a good middle ground for everyday pieces.",
        ],
      },
      {
        heading: "Gold-filled",
        body: [
          "A much thicker layer of gold bonded to a base metal, commonly marked as 1/20 or 5% of the total weight. With care it can last for years.",
        ],
      },
      {
        heading: "Gold-plated",
        body: [
          "A thin layer of gold over a base metal. It looks lovely but wears faster, so it suits occasional pieces or trend pieces more than daily ones.",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "For pieces worn every day, look at solid gold, gold-filled or vermeil. If your skin is sensitive, check the base metal and look for nickel-free, sterling silver or titanium options. A jeweler's loupe helps you read the stamp.",
        ],
      },
    ],
    relatedProducts: [
      "gold-vermeil-paperclip-chain-necklace",
      "hypoallergenic-gold-stud-huggie-earring-set",
      "slim-tennis-bracelet",
      "jewelers-loupe-10x",
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
