import type { CategorySlug } from "@/data/categories";

export function CategoryArt({ slug, className = "h-16 w-16" }: { slug: CategorySlug; className?: string }) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (slug) {
    case "everyday-jewelry":
      return (
        <svg {...common}>
          <path d="M12 14c3 16 13 26 20 26s17-10 20-26" />
          <path d="M15 14c3 13 11 22 17 22s14-9 17-22" opacity=".5" />
          <circle cx="32" cy="46" r="5" />
          <path d="M32 41v-1" />
        </svg>
      );
    case "gifts-under-100":
      return (
        <svg {...common}>
          <rect x="14" y="28" width="36" height="24" rx="1.5" />
          <rect x="11" y="21" width="42" height="7" rx="1.5" />
          <path d="M32 21v31" />
          <path d="M32 21c-4-7-13-8-12-2 1 3 8 3 12 2zM32 21c4-7 13-8 12-2-1 3-8 3-12 2z" />
        </svg>
      );
    case "organizers-travel":
      return (
        <svg {...common}>
          <path d="M14 24l6-8h24l6 8" />
          <rect x="12" y="24" width="40" height="24" rx="2" />
          <path d="M12 34h40M25 34v14M39 34v14" />
        </svg>
      );
    case "care-storage":
      return (
        <svg {...common}>
          <path d="M30 12l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" />
          <path d="M48 42l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" />
        </svg>
      );
    case "editorial-guides":
    default:
      return (
        <svg {...common}>
          <circle cx="32" cy="40" r="13" />
          <path d="M26 21l6-8 6 8-6 6z" />
        </svg>
      );
  }
}
