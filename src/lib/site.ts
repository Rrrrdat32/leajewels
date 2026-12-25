const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || "";

export const site = {
  name: "LEA",
  domain: "LeaJewels.com",
  tagline: "Quietly luxurious jewelry & gifts, edited.",
  description:
    "LEA is a curated editorial guide to everyday fine-feeling jewelry, thoughtful gifts under $100, elegant organizers and the care essentials that keep it all beautiful.",
  // Production always uses the custom domain; previews use their own Vercel URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_ENV === "production"
      ? "https://www.leajewels.com"
      : vercelHost
        ? `https://${vercelHost}`
        : "http://localhost:3000"),
  group: { name: "Ofaba", domain: "Ofaba.com", url: "https://ofaba.com" },
  logos: {
    useImages: process.env.NEXT_PUBLIC_USE_IMAGE_LOGO === "true",
    light: "/images/logo-light.png",
    dark: "/images/logo-dark.png",
    mark: "/images/logo-mark.png",
  },
};

export const AMAZON_DISCLOSURE =
  "As an Amazon Associate I earn from qualifying purchases.";

export const mainNav = [
  { href: "/category/everyday-jewelry", label: "Jewelry" },
  { href: "/category/gifts-under-100", label: "Gifts" },
  { href: "/guides", label: "Guides" },
];
