import { AFFILIATE_REL, buildAffiliateUrl } from "@/lib/affiliate";
import { ArrowUpRight } from "./Icons";

export function AmazonButton({
  url,
  label = "View on Amazon",
  variant = "solid",
  className = "",
}: {
  url: string;
  label?: string;
  variant?: "solid" | "outline" | "link";
  className?: string;
}) {
  const href = buildAffiliateUrl(url);
  if (!href) return null;

  const styles = {
    solid:
      "inline-flex items-center justify-center gap-2 bg-ink px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-cream transition-colors duration-300 hover:bg-gold-dark",
    outline:
      "inline-flex items-center justify-center gap-2 border border-ink/80 px-6 py-3 text-xs font-medium uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:bg-ink hover:text-cream",
    link: "inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-dark transition-colors hover:text-ink",
  }[variant];

  return (
    <a href={href} target="_blank" rel={AFFILIATE_REL} className={`${styles} ${className}`}>
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" />
      <span className="sr-only">(opens Amazon in a new tab)</span>
    </a>
  );
}
