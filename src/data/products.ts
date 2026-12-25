import type { CategorySlug } from "./categories";
import { isValidAffiliateUrl } from "@/lib/affiliate";

export type PriceTier = "Under $25" | "Under $50" | "Under $100" | "$100+";
export type Badge = "Editor's Pick" | "Gift Idea" | "Everyday Essential" | "Travel Pick";

export interface Product {
  slug: string;
  title: string;
  category: CategorySlug;
  /** Extra categories the product also appears in (filters and category pages). */
  secondaryCategories?: CategorySlug[];
  /** Approximate tier only. Never show a fixed Amazon price on the site. */
  priceTier: PriceTier;
  badge?: Badge;
  /** Shown under the "Travel Jewels" tab: secure, waterproof or sleep-in pieces. */
  travel?: boolean;
  /** One or two sentence editorial note shown on cards. */
  note: string;
  stylingNotes: string;
  whoFor: string;
  careTip: string;
  /**
   * Paste the SiteStripe link here (https://www.amazon.com/..., https://amzn.to/... or https://link.amazon/...).
   * The starter links below are Amazon searches: replace each with the exact product link.
   */
  amazonUrl: string;
  /** Optional image (for example a SiteStripe image URL or a file in /public/images/products). */
  image?: { src: string; alt: string };
  featured?: boolean;
  /** ISO date, used by the "Newest" sort. */
  addedAt: string;
}

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q).replace(/%20/g, "+")}`;

const allProducts: Product[] = [
  {
    slug: "gold-vermeil-paperclip-chain-necklace",
    title: "OAK & LUNA Gold Vermeil Paperclip Chain Necklace with Lab-Grown Diamond",
    category: "everyday-jewelry",
    priceTier: "$100+",
    badge: "Editor's Pick",
    note: "A dainty paperclip link chain in 18K gold vermeil over sterling silver, finished with a single 0.1 ct lab-grown diamond (D-F colour, VS-SI clarity) in a three-prong setting.",
    stylingNotes:
      "The single diamond drop is quiet enough for every day and polished enough for evenings. Choose 16 inches to sit at the collarbone, or 18 and 20 inches for layering beneath a finer chain. Each length has a 2 inch extender, so it moves easily between open and crew necklines.",
    whoFor:
      "Someone who wants a real diamond and solid sterling silver in an everyday necklace, and a meaningful birthday or anniversary gift. It also comes in plain sterling silver.",
    careTip:
      "Vermeil is a thick gold layer over sterling silver: take it off before swimming, showering or applying perfume, store it flat in a pouch and polish the chain and stone with a soft cloth.",
    amazonUrl: "https://link.amazon/B0afNDPJA",
    image: {
      src: "/images/products/gold-vermeil-paperclip-chain-necklace/image.png",
      alt: "OAK & LUNA gold vermeil paperclip link chain necklace with a single lab-grown diamond pendant",
    },
    featured: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "layered-gold-necklace-set",
    title: "Layered 14K Gold Plated Necklace Set with Crystal Pendant, 3 Pieces",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Gift Idea",
    note: "A finished layered look: Cuban choker, fine dot chain and a long chain with a single sparkling crystal, plated in 14K gold.",
    stylingNotes:
      "The three lengths are made to sit apart: the 15 inch Cuban choker high on the neck, the 16.5 inch dot chain below it and the 18.5 inch pendant at the collarbone. Each has a 2 inch extender, and the pendant alone is a quiet everyday piece.",
    whoFor:
      "Anyone who loves the layered-necklace look but not untangling three separate chains. Also comes in silver, rose gold and birthstone versions for a personal gift.",
    careTip:
      "Fasten the chains one at a time and lay the set flat after wear so the layers do not knot; a soft cloth keeps the crystal bright.",
    amazonUrl: "https://link.amazon/A0eUpub8L",
    image: {
      src: "/images/products/layered-gold-necklace-set/image.png",
      alt: "Three layered gold necklaces worn together: Cuban choker, dot chain and crystal pendant",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "hypoallergenic-gold-stud-huggie-earring-set",
    title: "Hypoallergenic 14K Gold Plated Stud & Huggie Hoop Earring Set",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Everyday Essential",
    note: "Huggie hoops and flat-back studs in 14K gold-plated 316L surgical steel, nickel- and lead-free for sensitive ears.",
    stylingNotes:
      "Start with a plain huggie in the first hole and a small ball or heart stud above it, then bring in the crystal hoops and flower studs for evenings. The flat, screw-on backs make the studs a natural fit for cartilage and second piercings.",
    whoFor:
      "Anyone with sensitive ears who wants a full everyday ear stack in one box, or an easy gift for someone building a curated ear.",
    careTip:
      "Plating lasts longest kept dry: take them off before swimming or the gym, wipe with a soft cloth, and store each pair apart so the crystals do not scratch the gold.",
    amazonUrl: "https://link.amazon/B04RJ6yac",
    image: {
      src: "/images/products/gold-stud-huggie-earring-set/image.png",
      alt: "Set of gold-plated huggie hoop earrings and flat-back stud earrings",
    },
    featured: true,
    travel: true,
    addedAt: "2026-12-25",
  },

  {
    slug: "flat-back-stud-earrings-cz-stack-set",
    title: "Hypoallergenic Flat Back CZ Stud Earring Set, 7 Pairs (2-6mm)",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Everyday Essential",
    note: "Seven pairs of 4-prong cubic zirconia studs from 2mm to 6mm on 20G flat screw backs, in nickel-free 316L surgical steel, with spare flower-shaped backs.",
    stylingNotes:
      "The graduated sizes are made for a curated ear: the largest stone in the first lobe, stepping down to the tiniest in the helix or tragus. The flat backs sit flush, so they are comfortable to sleep in and will not catch on hair or knitwear.",
    whoFor:
      "Anyone with multiple piercings or sensitive ears who wants one set that covers lobe, cartilage, helix and tragus. Comes in silver, gold, black and rose gold.",
    careTip:
      "Screw the backs on firmly and check them now and then. Rinse with mild soap and water, dry well and store each pair together so the sizes stay matched.",
    amazonUrl: "https://link.amazon/B0aU5CB28",
    image: {
      src: "/images/products/flat-back-stud-earrings-cz-stack-set/image.png",
      alt: "Seven pairs of silver flat back cubic zirconia stud earrings from small to large, shown stacked along an ear",
    },
    travel: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "lolias-flat-back-earring-stack-set",
    title: "LOLIAS 14K Gold Plated Flat Back Earring Stack Set, Studs, Hoops and Climbers",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Gift Idea",
    note: "A complete ear stack in hypoallergenic 316L surgical steel with 14K gold plating: five pairs of flat back studs, two chain helix pairs, two leaf climbers, two small hoops and an ear jacket.",
    stylingNotes:
      "Start with the pavé huggie or plain hoop in the lobe, add a leaf climber or the five-stone crawler above it, and finish with a tiny heart or star drop in the helix. The flat screw backs sit flush, so the whole stack is comfortable enough to sleep in.",
    whoFor:
      "Anyone building a curated ear with several piercings who has sensitive ears, and an easy, generous gift for a teen or a friend who loves to mix and match. Also comes in silver tone.",
    careTip:
      "Screw the flat backs on firmly, wipe the pieces with a soft cloth after wear and keep each pair together in a small compartment box so the styles stay matched.",
    amazonUrl: "https://link.amazon/B0fS5liab",
    image: {
      src: "/images/products/lolias-flat-back-earring-stack-set/image.png",
      alt: "LOLIAS gold-tone earring set with flat back cubic zirconia studs, pavé and plain huggie hoops, leaf climbers and star drop earrings",
    },
    travel: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "gold-flat-back-stud-hoop-earring-set-14-pairs",
    title: "14 Pair Gold Plated Flat Back Stud and Hoop Earring Set",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Everyday Essential",
    note: "Ten pairs of flat back studs (round and square CZ, hearts, butterflies, flowers, stars, trios) and four pairs of pavé and plain huggie hoops in 14K gold vacuum-plated, nickel-free brass.",
    stylingNotes:
      "Anchor the lobe with an 8mm or 10mm hoop, then climb the ear with graduated 2, 3 and 4mm CZ studs. Save the heart, butterfly and flower studs for the cartilage and helix, where a single motif reads as a deliberate accent.",
    whoFor:
      "Anyone with several piercings and sensitive ears who wants comfortable studs to sleep, shower and train in, and a ready-made gift in its own box for a teen, a sister or a friend. Also comes in silver.",
    careTip:
      "Screw the flat backs on until snug, rinse and pat dry after swimming, and store each pair separately so the plating and the stones are not scratched.",
    amazonUrl: "https://link.amazon/A026ic7tR",
    image: {
      src: "/images/products/gold-flat-back-stud-hoop-earring-set-14-pairs/image.png",
      alt: "Gold-tone earring set with flat back CZ, heart, butterfly, flower and star studs and four pairs of huggie hoops, shown stacked on an ear",
    },
    travel: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "cde-14k-gold-infinity-birthstone-bracelet",
    title: "CDE 14K Gold Plated Infinity Birthstone Bracelet, Double Layer",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "A double chain bracelet in 14K gold vacuum-plated 316L stainless steel, with a pavé infinity charm and two 5mm round birthstone CZ stones in a choice of all twelve months. Adjustable with a lobster clasp and extender.",
    stylingNotes:
      "Wear it alone with a slim watch on the other wrist so the infinity charm and the two birthstones stay the focus, or layer it with a plain gold bangle for a warmer stack. The double chain gives it more presence than a single strand without feeling heavy.",
    whoFor:
      "A sentimental gift for a wife, mother, sister or best friend: choose her birth month for an anniversary, birthday, Mother's Day or Christmas. Nickel-free and light enough for sensitive skin and everyday wear.",
    careTip:
      "Although it is made to resist water and tarnish, take it off before lotions and perfume, wipe it with a soft dry cloth and keep it in its gift box so the chains do not tangle.",
    amazonUrl: "https://link.amazon/B0dJDoU23",
    image: {
      src: "/images/products/cde-14k-gold-infinity-birthstone-bracelet/image.png",
      alt: "Gold double chain bracelet with a pavé infinity charm and two round aquamarine blue birthstone stones",
    },
    travel: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "fintie-travel-jewelry-roll-organizer",
    title: "FINTIE Velvet Travel Jewelry Roll Organizer, 16 Zipper Pockets",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Travel Pick",
    travel: true,
    note: "A quilted velvet jewelry roll with 16 clear zipper pockets, four long necklace pockets with double snap straps, a satin-look lining and a rose flower closure. Rolls up compact for a suitcase, carry-on or handbag.",
    stylingNotes:
      "Pack it by outfit: necklaces in the long pockets with their clasps snapped, a pair of studs and a ring per small pocket, and the watch and bangle at the bottom. Because every pocket is clear, you can see the whole edit at a glance when you unroll it at the hotel, and at home it hangs flat in a drawer or wardrobe.",
    whoFor:
      "Frequent travellers, anyone heading to a wedding or a weekend away, and a practical, pretty gift for a bridesmaid, a new jewelry lover or a friend who always packs her favourites loose. Available in several colours.",
    careTip:
      "Make sure pieces are clean and dry before they go in, keep plated and silver pieces in separate pockets so they do not rub, and brush the velvet lightly with a soft dry cloth to lift dust.",
    amazonUrl: "https://link.amazon/B0eCwgfv2",
    image: {
      src: "/images/products/fintie-travel-jewelry-roll-organizer/image.png",
      alt: "Navy velvet jewelry roll organizer open to show clear zipper pockets holding necklaces, pearls, earrings, rings and watches, beside the rolled-up case",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "zprow-velvet-travel-jewelry-case-mirror",
    title: "ZPROW Plush Velvet Mini Travel Jewelry Case with Mirror",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Travel Pick",
    travel: true,
    note: "A palm-sized zip case, about 10 x 10 x 5 cm, in plush velvet with a soft lining: earring slots and a mirror in the lid, ring rolls and removable dividers below. Shown here in emerald green; several colours are available.",
    stylingNotes:
      "Pack the week's edit in it: studs and drops along the lid, rings in the rolls, a fine chain and a bracelet in the compartments. Take the dividers out when you want room for statement earrings or a watch. Small enough for a handbag or a gym bag, and pretty enough to leave out on a dresser.",
    whoFor:
      "Anyone who travels with a few favourite pieces, from weekend trips and cruises to flights abroad, and an easy, inexpensive gift for a daughter, girlfriend, sister or mum.",
    careTip:
      "Put pieces in clean and dry, give each its own slot so they do not scratch one another, and brush the velvet lightly with a soft dry cloth to keep it fresh.",
    amazonUrl: "https://link.amazon/B0enJ2CBX",
    image: {
      src: "/images/products/zprow-velvet-travel-jewelry-case-mirror/image.png",
      alt: "Emerald green velvet mini jewelry case open to show a mirror, earring slots, ring rolls and compartments filled with jewelry, beside the closed case",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "linglingo-travel-jewelry-binder-organizer",
    title: "LingLingo Travel Jewelry Binder Organizer with 24 Clear Zip Pouches",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Travel Pick",
    travel: true,
    note: "A zip-around case, about 9 x 7.25 x 3 inches, in water-resistant nylon with a carry handle, holding six removable velvet-backed binder pages: 24 clear zip pouches in all, roomy enough for hoops, chains, bracelets and a watch.",
    stylingNotes:
      "Give each page a job: one for earrings, one for rings, one for necklaces laid flat so they cannot tangle, and one for the week's outfits, packed by day. Because the pages are loose-leaf you can reorder them, lift one out for an overnight bag, or add more as the collection grows.",
    whoFor:
      "Anyone who travels with more than a few pieces, for a week away, a wedding or a business trip, and a thoughtful gift for someone whose collection has outgrown a small case. Also comes in black and pink.",
    careTip:
      "Make sure every piece is clean and dry before it goes in, put one piece or one pair per pouch so nothing rubs, and wipe the clear pockets with a soft dry cloth.",
    amazonUrl: "https://link.amazon/B09aLqhNu",
    image: {
      src: "/images/products/linglingo-travel-jewelry-binder-organizer/image.png",
      alt: "Beige zip jewelry case open to show binder pages of clear zip pouches holding necklaces, bracelets, pearls and a watch, with the closed case and spare pages",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "stud-huggie-hoop-earring-stack-set",
    title: "Hypoallergenic Stud & Huggie Hoop Earring Stack Set, 10 Pairs",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Gift Idea",
    note: "Ten pairs in one gift box: six graduated crystal studs, two plain huggies and two pavé hoops in stainless steel, made for sensitive ears.",
    stylingNotes:
      "Build the stack by size: the largest stud or a pavé hoop in the lobe, then smaller studs climbing the ear toward the helix. The 8 to 12 mm hoops open and close easily, so you can swap the look day to day. Available in gold or silver tone.",
    whoFor:
      "Someone with several piercings who wants a matching stack, or a ready-boxed gift for graduations, birthdays and the holidays.",
    careTip:
      "Wipe the crystals with a dry, soft cloth to keep their sparkle, keep the set away from perfume and water, and return each pair to its slot in the box after wear.",
    amazonUrl: "https://link.amazon/A069xKTJy",
    image: {
      src: "/images/products/stud-huggie-stack-set-10-pairs/image.png",
      alt: "Ten pairs of gold-tone earrings: plain and pavé huggie hoops with graduated crystal studs",
    },
    travel: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "gold-stackable-bracelet-set",
    title: "Non-Tarnish 14K Gold Plated Stackable Bracelet Set",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Editor's Pick",
    note: "A ready-made wrist stack: rope chain, knot bangle, beaded bracelet, polished cuff and paperclip chain in gold-plated, nickel-free steel.",
    stylingNotes:
      "Wear all five for a full stack, or split them: the cuff and knot bangle alone look clean with a watch, while the rope, beaded and paperclip chains add texture at the weekend. The chains fit 6.5 to 8.5 inch wrists with their 2 inch extender.",
    whoFor:
      "Anyone who wants a finished bracelet stack without buying piece by piece, and an easy birthday, Mother's Day or holiday gift.",
    careTip:
      "The plating is made for daily wear, but it lasts longest if you take the stack off before swimming and wipe it dry with a soft cloth.",
    amazonUrl: "https://link.amazon/A022CvLkh",
    image: {
      src: "/images/products/gold-stackable-bracelet-set/image.png",
      alt: "Five gold bracelets: rope chain, knot bangle, beaded bracelet, cuff and paperclip chain",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "dainty-gold-chain-bracelet-stack",
    title: "Dainty 14K Gold Plated Chain Bracelet Stack, 6 Pieces",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Everyday Essential",
    note: "Six fine chains in one box: satellite, box, rope, figaro, herringbone and paperclip, plated in 14K gold and nickel-free.",
    stylingNotes:
      "Fine chains layer best in threes: pair the smooth herringbone with a textured rope and an open paperclip so each line stays visible. Each bracelet is 6.5 inches with a 2.5 inch extender, so the stack can sit close or loose.",
    whoFor:
      "Someone who prefers delicate, minimalist jewelry and likes to change their stack day to day. It arrives in a gift box, ready to give.",
    careTip:
      "Herringbone chains kink if folded, so store it flat or hanging, keep all six away from perfume and water, and wipe them with a soft cloth after wear.",
    amazonUrl: "https://link.amazon/A0igw5XqV",
    image: {
      src: "/images/products/dainty-gold-chain-bracelet-stack/image.png",
      alt: "Six fine gold chain bracelets: satellite, box, rope, figaro, herringbone and paperclip",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "freshwater-pearl-stud-earrings",
    title: "Freshwater Pearl Stud Earrings",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "The quiet classic. A soft lustre that flatters every skin tone and every age.",
    stylingNotes:
      "Small pearls of 6 to 7 mm feel modern and work daily; larger sizes lean formal. Pair with a fine gold chain or a crisp white shirt.",
    whoFor: "A first piece of real-feeling jewelry, a graduation or a bridesmaid gift.",
    careTip:
      "Pearls are soft and porous: put them on last, after perfume and lotion, and wipe with a damp cloth. Never use an ultrasonic cleaner.",
    amazonUrl: search("freshwater pearl stud earrings"),
    featured: true,
    addedAt: "2026-12-18",
  },
  {
    slug: "slim-tennis-bracelet",
    title: "Slim Tennis Bracelet",
    category: "everyday-jewelry",
    priceTier: "Under $100",
    badge: "Editor's Pick",
    note: "A fine line of light at the wrist that works with a watch, a cuff or nothing at all.",
    stylingNotes:
      "Choose a slim setting for daily wear and stack it beside a watch. Measure your wrist and add about half an inch for a comfortable fit.",
    whoFor: "Someone who loves a little sparkle but prefers it understated.",
    careTip: "Check the clasp now and then, and store it flat so the links do not kink.",
    amazonUrl: search("slim tennis bracelet"),
    addedAt: "2026-12-16",
  },
  {
    slug: "fine-stackable-rings-set",
    title: "Fine Stackable Rings Set",
    category: "everyday-jewelry",
    priceTier: "Under $25",
    note: "Thin bands to wear together or apart, an easy way to try a stack before investing.",
    stylingNotes:
      "Mix textures (plain, twisted, beaded) on one finger, or spread single bands across two. Leave one finger bare so the stack breathes.",
    whoFor: "Someone exploring ring stacking or wanting a playful everyday option.",
    careTip: "Remove rings before washing up or using hand sanitizer to keep the finish bright.",
    amazonUrl: search("dainty stackable rings set"),
    addedAt: "2026-12-14",
  },
  {
    slug: "anne-klein-crystal-bangle-watch-set",
    title: "Anne Klein Crystal Accented Bangle Watch and Bracelet Set",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "A gold-tone bangle watch with a mother-of-pearl dial and crystal bezel, paired with two matching crystal bracelets: a complete gift in one box.",
    stylingNotes:
      "Wear the watch with both bracelets for evenings, or let the slim bangle with its pavé charm sit alone beside the watch for the office. The 24mm case is small and refined, so it stacks easily with fine gold chains.",
    whoFor:
      "Someone who wears a watch as jewelry, and a dependable birthday, anniversary or Mother's Day gift from a well-known brand.",
    careTip:
      "The watch is splash-resistant only, so take it off before washing hands or swimming, and polish the crystals and gold tone with a dry, soft cloth.",
    amazonUrl: "https://link.amazon/B04NEe7E9",
    image: {
      src: "/images/products/anne-klein-crystal-bangle-watch-set/image.png",
      alt: "Anne Klein gold-tone bangle watch with mother-of-pearl dial beside two crystal bracelets",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "anne-klein-black-diamond-bangle-watch-set",
    title: "Anne Klein Lab-Grown Diamond Bangle Watch and Bracelet Set",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $50",
    badge: "Editor's Pick",
    note: "A glossy black dial with lab-grown diamond markers on a slim gold-tone bangle, boxed with three matching bracelets in gold and black.",
    stylingNotes:
      "Black and gold is the most graphic way to wear a watch: stack the enamel bangle and curb chain on the same wrist for a bold evening look, or wear the watch with just the slim disc bangle by day. The domed crystal and slim case keep it light.",
    whoFor:
      "Someone whose style leans modern and monochrome, and a thoughtful gift for anyone who likes the idea of conflict-free lab-grown diamonds.",
    careTip:
      "Keep the watch away from water, store the enamel bangle apart from the chain to avoid chips, and wipe the black dial with a microfiber cloth to clear fingerprints.",
    amazonUrl: "https://link.amazon/A09GE1ste",
    image: {
      src: "/images/products/anne-klein-black-diamond-bangle-watch-set/image.png",
      alt: "Anne Klein gold-tone bangle watch with black diamond-marker dial and three gold and black bracelets",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "anne-klein-black-enamel-crystal-watch-bangle-set",
    title: "Anne Klein Premium Crystal Accented Watch and Bangle Set",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "A glossy black dial with premium crystal markers on a gold-tone and black enamel bangle, boxed with a crystal-ringed bangle and a sculptural X-shaped cuff.",
    stylingNotes:
      "Wear all three for a polished evening stack: the watch, the crystal-halo bangle in the middle and the crossover cuff to finish. By day, the watch on its own reads clean and graphic. The 26mm case stays delicate on a smaller wrist.",
    whoFor:
      "Someone who loves a coordinated gold and black look, and an easy gift for birthdays or anniversaries, since it arrives as a complete set.",
    careTip:
      "Keep the set away from water and perfume, store the bangles apart so the enamel and crystals do not scratch, and wipe the dial with a soft microfiber cloth.",
    amazonUrl: "https://link.amazon/A04T68PnG",
    image: {
      src: "/images/products/anne-klein-black-enamel-crystal-watch-bangle-set/image.png",
      alt: "Anne Klein gold-tone and black enamel bangle watch with crystal markers, a crystal halo bangle and an X-shaped gold cuff",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "time100-rectangle-bracelet-watch-set",
    title: "TIME100 Rectangle Bracelet Watch Set with Crystal Bangles",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $50",
    badge: "Editor's Pick",
    note: "A vintage-inspired rectangle watch with a deep green glossy dial and Roman numerals on a gold-tone link bracelet, boxed with three matching bangles.",
    stylingNotes:
      "The rectangle case is the quiet-luxury shape of the moment. Pair it with the polished bangle for a clean stack, or add the crystal bar and evil-eye bracelets when you want a little sparkle. Green and gold look rich with cream knits, denim or black.",
    whoFor:
      "Someone who prefers a vintage, heirloom-looking watch over a sporty one, and a ready-made gift set for birthdays, holidays or Mother's Day.",
    careTip:
      "It is water resistant to 30 m, so splashes are fine but take it off for swimming and showers. Store the bracelets apart so the crystals do not scratch the polished bangle.",
    amazonUrl: "https://link.amazon/A08ux1c87",
    image: {
      src: "/images/products/time100-rectangle-bracelet-watch-set/image.png",
      alt: "TIME100 gold-tone rectangle watch with green Roman numeral dial beside a gold bangle, a crystal bar bracelet and an evil-eye bracelet",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "swarovski-una-angelic-bracelet",
    title: "Swarovski Una Angelic Bracelet with Cushion Cut Crystal",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $100",
    badge: "Editor's Pick",
    note: "A clear round Swarovski crystal framed in sparkling pavé on a fine rhodium-plated chain, with an adjustable bolo closure and its own Swarovski box.",
    stylingNotes:
      "On its own it is pure, quiet sparkle for evenings and special occasions. By day, stack it with a slim silver bangle or a delicate tennis bracelet. The bolo closure adjusts from very small to roomy, so it sits exactly where you like.",
    whoFor:
      "Anyone who wants a recognisable name in a delicate, everyday-wearable piece, and a safe, beautifully boxed gift for birthdays, graduations or anniversaries.",
    careTip:
      "Take it off before washing hands, applying lotion or perfume, and store it in its box. Polish the crystal gently with a soft, dry cloth to keep it brilliant.",
    amazonUrl: "https://link.amazon/B01VAvcIx",
    image: {
      src: "/images/products/swarovski-una-angelic-bracelet/image-4.png",
      alt: "Swarovski Una Angelic bracelet with a clear round crystal in a pavé halo on a fine silver-tone slider chain",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "swarovski-remix-gold-crystal-strand-bracelet",
    title: "Swarovski Remix Collection Gold-Tone Crystal Strand Bracelet",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "Large gold-tone plated links with shimmering round white crystals set at even intervals: simple, polished and easy to wear every day.",
    stylingNotes:
      "The chunky link reads modern and confident. Wear it alone with a gold watch, or stack it with a slim bangle for a fuller look. It pairs beautifully with crisp white shirts and soft knits.",
    whoFor:
      "Someone who prefers gold tones and clean, timeless shapes, and a refined gift that will not date.",
    careTip:
      "Keep it away from water, lotions and perfume, store it flat in a pouch so the links do not tangle, and wipe it with a soft cloth after wearing.",
    amazonUrl: "https://link.amazon/B05jYjYB8",
    image: {
      src: "/images/products/swarovski-remix-gold-crystal-strand-bracelet/image-3.png",
      alt: "Swarovski Remix gold-tone chain bracelet with round white crystals set at intervals",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "dainty-cz-station-choker-necklace",
    title: "Dainty Gold Flower CZ Station Choker Necklace",
    category: "everyday-jewelry",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Everyday Essential",
    note: "Tiny four-petal cubic zirconia flowers spaced along a fine gold chain, adjustable from 16 to 18 inches and made with hypoallergenic, nickel-free materials.",
    stylingNotes:
      "Worn at the base of the neck, the scattered sparkle is barely there and always pretty. Layer it above a longer pendant or paperclip chain, or wear it alone with an open collar or a strapless neckline.",
    whoFor:
      "Anyone with sensitive skin who wants a dainty, wear-every-day necklace, and a sweet gift that arrives boxed for birthdays, Christmas or Valentine's Day.",
    careTip:
      "Take it off before showering or swimming, store it fastened in its box to avoid tangles, and wipe the stones with a soft cloth to bring back their sparkle.",
    amazonUrl: "https://link.amazon/B06sc0lYY",
    image: {
      src: "/images/products/dainty-cz-station-choker-necklace/image.png",
      alt: "Dainty gold chain choker with small four-petal cubic zirconia flower stations worn at the neck",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "swarovski-emily-tennis-bracelet",
    title: "Swarovski Emily Rose Gold-Tone Crystal Tennis Bracelet",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "Graduated clear round-cut Swarovski crystals in a rose gold-tone finish, on a fine chain with an adjustable slider closure.",
    stylingNotes:
      "The softly graduated crystals give it a tennis-bracelet sparkle without the stiffness. Wear it alone for a romantic touch, or stack it with a rose gold watch and a slim bangle for evenings out.",
    whoFor:
      "Anyone who loves rose gold and a little everyday sparkle, and a timeless gift for a friend, a partner or a bridesmaid.",
    careTip:
      "Remove it before contact with water, lotions or perfume, store it in its box, and polish the crystals with a lint-free cloth to keep their brilliance.",
    amazonUrl: "https://link.amazon/B04qEdWC4",
    image: {
      src: "/images/products/swarovski-emily-tennis-bracelet/image.png",
      alt: "Swarovski Emily rose gold-tone bracelet with graduated clear round crystals and an adjustable slider chain",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "dainty-initial-pendant-necklace",
    title: "Dainty Initial Pendant Necklace",
    category: "gifts-under-100",
    secondaryCategories: ["everyday-jewelry"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "Personal without being loud. A single letter on a fine chain is a gift that gets worn.",
    stylingNotes:
      "Pick a small, clean letterform that sits close to the neck. It layers beautifully over a longer paperclip or rope chain.",
    whoFor: "Birthdays, new mothers (with a child's initial) and best friends.",
    careTip: "Fasten the clasp before storing so the fine chain does not tangle.",
    amazonUrl: search("dainty gold initial necklace"),
    featured: true,
    addedAt: "2026-12-21",
  },
  {
    slug: "birthstone-solitaire-pendant",
    title: "Birthstone Solitaire Pendant",
    category: "gifts-under-100",
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "A single colour stone, chosen for their birth month, feels thoughtful from the first glance.",
    stylingNotes: "Small solitaires look most refined on a fine chain at 16 inches, worn alone.",
    whoFor: "Birthdays and milestones when you want something personal but timeless.",
    careTip: "Wipe stones with a soft damp cloth; check the listing for any treated or delicate stones.",
    amazonUrl: search("birthstone solitaire pendant necklace"),
    addedAt: "2026-12-17",
  },
  {
    slug: "engravable-bar-necklace",
    title: "Engravable Bar Necklace",
    category: "gifts-under-100",
    priceTier: "Under $50",
    note: "A slim bar with room for a name, a date or coordinates that mean something.",
    stylingNotes: "Keep the engraving short for the cleanest look; horizontal bars suit most necklines.",
    whoFor: "Anniversaries, weddings and anyone who treasures a meaningful date.",
    careTip: "Polish gently with a cloth and avoid abrasive pastes that can soften the engraving.",
    amazonUrl: search("engravable bar necklace"),
    addedAt: "2026-12-12",
  },
  {
    slug: "sterling-silver-charm-bracelet",
    title: "Sterling Silver Charm Bracelet",
    category: "gifts-under-100",
    priceTier: "Under $100",
    note: "A bracelet that grows with every occasion, the start of a story worth adding to.",
    stylingNotes: "Begin with one or two charms and add more over the years; keep it as the only bracelet on that wrist.",
    whoFor: "Milestone birthdays, graduations and long-distance friends.",
    careTip: "Sterling silver tarnishes in air: store it in a closed pouch with an anti-tarnish strip.",
    amazonUrl: search("sterling silver charm bracelet"),
    addedAt: "2026-12-10",
  },
  {
    slug: "compact-velvet-travel-jewelry-case",
    title: "Compact Velvet Travel Jewelry Case",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Travel Pick",
    note: "Rings, studs and two chains in a case the size of your palm. Nothing tangles in transit.",
    stylingNotes: "Look for ring rolls, a stud panel and hooks for necklaces; a zip closure is safer than a snap.",
    whoFor: "Frequent travellers and anyone who packs jewelry in a sock (please stop).",
    careTip: "Air the case after trips and keep it dry so silver pieces do not tarnish inside.",
    amazonUrl: search("small velvet travel jewelry case"),
    featured: true,
    addedAt: "2026-12-15",
  },
  {
    slug: "stackable-lined-jewelry-trays",
    title: "Stackable Lined Jewelry Trays",
    category: "organizers-travel",
    priceTier: "Under $50",
    badge: "Editor's Pick",
    note: "Soft-lined trays that turn a drawer into a calm, edited jewelry wardrobe.",
    stylingNotes: "Measure your drawer first; mix ring, earring and open trays so every piece has its place.",
    whoFor: "A growing collection that has outgrown a single box.",
    careTip: "Lift the lining out and brush away dust every few months.",
    amazonUrl: search("stackable velvet jewelry trays drawer"),
    addedAt: "2026-12-13",
  },
  {
    slug: "hanging-jewelry-organizer",
    title: "Hanging Jewelry Organizer",
    category: "organizers-travel",
    priceTier: "Under $25",
    note: "Clear pockets and hooks that keep everything visible on the back of a door or in a wardrobe.",
    stylingNotes: "Hang necklaces on the hooks at full length and use pockets for pairs of earrings.",
    whoFor: "Small spaces and anyone who forgets what they own when it is out of sight.",
    careTip: "Keep it away from steamy bathrooms; humidity speeds up tarnish.",
    amazonUrl: search("hanging jewelry organizer"),
    addedAt: "2026-12-08",
  },
  {
    slug: "mirrored-jewelry-cabinet",
    title: "Mirrored Jewelry Cabinet",
    category: "organizers-travel",
    priceTier: "$100+",
    note: "A full-length mirror that opens to reveal a lined, lockable jewelry wardrobe.",
    stylingNotes: "Wall-mounted versions save floor space; check the depth and the number of necklace hooks.",
    whoFor: "Serious collections and dressing rooms.",
    careTip: "Add anti-tarnish strips to the drawers if you store silver inside.",
    amazonUrl: search("mirrored jewelry cabinet armoire"),
    addedAt: "2026-12-05",
  },
  {
    slug: "jewelry-polishing-cloth",
    title: "Jewelry Polishing Cloth",
    category: "care-storage",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Everyday Essential",
    note: "The simplest care ritual there is: a few strokes and gold and silver look new again.",
    stylingNotes: "Keep one in your travel case and one by the dresser; tuck one into any jewelry gift.",
    whoFor: "Everyone who owns jewelry.",
    careTip: "Do not wash treated polishing cloths; use them until they turn dark, then replace.",
    amazonUrl: search("jewelry polishing cloth"),
    featured: true,
    addedAt: "2026-12-19",
  },
  {
    slug: "ultrasonic-jewelry-cleaner",
    title: "Ultrasonic Jewelry Cleaner",
    category: "care-storage",
    priceTier: "Under $100",
    badge: "Editor's Pick",
    note: "Lifts the grime from settings and chains that a cloth cannot reach.",
    stylingNotes: "Best for solid gold, platinum and hard stones like diamonds and sapphires.",
    whoFor: "Anyone with rings and chains worn every day.",
    careTip:
      "Never use it for pearls, opals, emeralds, turquoise, glued or plated pieces, or treated stones.",
    amazonUrl: search("ultrasonic jewelry cleaner"),
    addedAt: "2026-12-11",
  },
  {
    slug: "anti-tarnish-strips",
    title: "Anti-Tarnish Strips",
    category: "care-storage",
    priceTier: "Under $25",
    note: "Small strips that absorb the sulphur in the air that turns silver dark.",
    stylingNotes: "Drop one into each box, pouch or travel case that holds silver.",
    whoFor: "Sterling silver lovers and anyone storing pieces for a season.",
    careTip: "Replace them as the packet directs, usually every few months.",
    amazonUrl: search("anti tarnish strips jewelry"),
    addedAt: "2026-12-09",
  },
  {
    slug: "gentle-jewelry-cleaning-solution",
    title: "Gentle Jewelry Cleaning Solution",
    category: "care-storage",
    priceTier: "Under $25",
    note: "A ready-made cleaner with a soft brush for a deeper clean at home.",
    stylingNotes: "Use it every few weeks for rings and bracelets that see daily wear.",
    whoFor: "Anyone who prefers a ready-to-use kit to a bowl of soapy water.",
    careTip: "Check the label for which metals and stones it suits, and rinse well afterwards.",
    amazonUrl: search("gentle jewelry cleaner solution"),
    addedAt: "2026-12-07",
  },
  {
    slug: "reusable-ring-sizer-tool",
    title: "Reusable Ring Sizer Tool",
    category: "editorial-guides",
    priceTier: "Under $25",
    badge: "Editor's Pick",
    note: "The most reliable way to find a ring size at home, before you buy.",
    stylingNotes: "Slide it on like a ring and make sure it passes the knuckle with slight resistance.",
    whoFor: "Anyone buying a ring online, for themselves or as a gift.",
    careTip: "Measure at the end of the day, at room temperature, for the truest size.",
    amazonUrl: search("reusable ring sizer tool"),
    featured: true,
    addedAt: "2026-12-18",
  },
  {
    slug: "jewelers-loupe-10x",
    title: "10x Jeweler's Loupe",
    category: "editorial-guides",
    priceTier: "Under $25",
    note: "See hallmarks, settings and stone details the way a jeweler does.",
    stylingNotes: "Hold it close to your eye and bring the piece towards it until it is in focus.",
    whoFor: "Curious collectors and anyone checking a stamp such as 925 or 14K.",
    careTip: "Keep the lens in its case and clean it with a lens cloth only.",
    amazonUrl: search("10x jewelers loupe"),
    addedAt: "2026-12-06",
  },
];

// Only pieces with a real product photo are shown on the site.
export const products: Product[] = allProducts.filter((p) => Boolean(p.image));

// Build-time guard: every product must use an allowed Amazon link.
const invalid = products.filter((p) => !isValidAffiliateUrl(p.amazonUrl));
if (invalid.length) {
  throw new Error(
    `Invalid Amazon affiliate URL for: ${invalid.map((p) => p.slug).join(", ")}. Use https://www.amazon.com/... or https://amzn.to/... links.`,
  );
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsInCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug || p.secondaryCategories?.includes(slug));
}
