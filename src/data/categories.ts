export type CategorySlug =
  | "everyday-jewelry"
  | "gifts-under-100"
  | "organizers-travel"
  | "care-storage"
  | "editorial-guides";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  kicker: string;
  description: string;
  intro: string;
}

export const categories: Category[] = [
  {
    slug: "everyday-jewelry",
    name: "Everyday Jewelry",
    shortName: "Everyday",
    kicker: "Necklaces · Studs · Bracelets · Rings",
    description: "Refined pieces made to be worn daily, layered and lived in.",
    intro:
      "The pieces you reach for without thinking: fine chains, quiet studs, slim bracelets and stackable rings, chosen for proportion, finish and wearability.",
  },
  {
    slug: "gifts-under-100",
    name: "Gifts Under $100",
    shortName: "Gifts",
    kicker: "Occasion & budget picks",
    description: "Considered gifts that feel far more special than their price.",
    intro:
      "Birthdays, anniversaries, thank-yous and just-because moments. Each pick sat under $100 when we added it, and looks beautiful the moment it is unboxed.",
  },
  {
    slug: "organizers-travel",
    name: "Jewelry Organizers & Travel Cases",
    shortName: "Organizers",
    kicker: "Trays · Boxes · Travel cases",
    description: "Keep chains untangled and favourites within reach, at home or away.",
    intro:
      "Good storage protects what you own. Lined trays, compact travel cases and organizers that keep every piece visible, separated and safe.",
  },
  {
    slug: "care-storage",
    name: "Care, Polishing & Storage",
    shortName: "Care",
    kicker: "Cloths · Cleaners · Anti-tarnish",
    description: "The small rituals that keep metal bright and stones clear.",
    intro:
      "A soft cloth, the right cleaner and a little anti-tarnish protection add years to a piece. These are the care essentials we would keep on our own dresser.",
  },
  {
    slug: "editorial-guides",
    name: "Editorial Guides",
    shortName: "Guides",
    kicker: "Sizing · Gifting · Care",
    description: "Clear, practical guides on sizing, gifting and care.",
    intro:
      "Short, practical reads to help you choose well: how to measure a ring size, what jewelry labels really mean and how to keep pieces looking new, with the tools that make it easier.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
