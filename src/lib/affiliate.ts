/**
 * Amazon affiliate link helpers.
 * Links are pasted manually from Amazon Associates SiteStripe. Nothing here
 * scrapes Amazon or calls PA-API / Creators API.
 */

const ALLOWED_HOSTS = new Set([
  "amazon.com",
  "www.amazon.com",
  "smile.amazon.com",
  "amzn.to",
  "link.amazon",
]);

export const AFFILIATE_REL = "nofollow sponsored noopener noreferrer";

export function isValidAffiliateUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && ALLOWED_HOSTS.has(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/** Returns the final outbound URL with the Associates tag, or null if the URL is not allowed. */
export function buildAffiliateUrl(url: string): string | null {
  if (!isValidAffiliateUrl(url)) return null;
  const u = new URL(url);
  const tag = (process.env.NEXT_PUBLIC_AMAZON_TAG || "").trim();
  if (tag && !["amzn.to", "link.amazon"].includes(u.hostname.toLowerCase()) && !u.searchParams.has("tag")) {
    u.searchParams.set("tag", tag);
  }
  return u.toString();
}
