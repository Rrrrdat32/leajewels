import Image from "next/image";
import { site } from "@/lib/site";

type Variant = "light" | "dark" | "mark";

/**
 * LEA brand logo.
 * - light: gold on cream, for the header and light surfaces
 * - dark:  gold on charcoal, for the footer and dark surfaces
 * - mark:  monogram icon
 * Drop final files into /public/images (logo-light.png, logo-dark.png, logo-mark.png)
 * and set NEXT_PUBLIC_USE_IMAGE_LOGO=true to switch from the typographic logo to the images.
 */
export function BrandLogo({ variant = "light", className = "" }: { variant?: Variant; className?: string }) {
  if (site.logos.useImages) {
    const src = site.logos[variant];
    const isMark = variant === "mark";
    return (
      <Image
        src={src}
        alt="LEA Jewels"
        width={isMark ? 44 : 148}
        height={44}
        className={`h-11 w-auto ${className}`}
        priority
      />
    );
  }

  if (variant === "mark") {
    return (
      <span
        aria-label="LEA"
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 font-serif text-xl text-gold ${className}`}
      >
        L
      </span>
    );
  }

  const isDark = variant === "dark";
  return (
    <span aria-label="LEA Jewels" className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="pl-[0.5em] font-serif text-[1.7rem] font-medium tracking-[0.5em] text-gold">LEA</span>
      <span
        className={`mt-1.5 pl-[0.6em] text-[9px] uppercase tracking-[0.6em] ${isDark ? "text-cream/55" : "text-ink/45"}`}
      >
        Jewels
      </span>
    </span>
  );
}
