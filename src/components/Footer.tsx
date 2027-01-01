import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { CurrentYear } from "./CurrentYear";
import { Disclosure } from "./Disclosure";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-site px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">{site.tagline} A curated editorial guide, not a shop: every pick links to Amazon, where you buy directly.</p>
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-gold">Shop</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="transition-colors hover:text-gold-light">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-gold">Guides</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="transition-colors hover:text-gold-light">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-gold">LEA</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li><Link href="/disclosure" className="hover:text-gold-light">Affiliate disclosure</Link></li>
              <li><Link href="/privacy" className="hover:text-gold-light">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-gold-light">Terms</Link></li>
              <li><Link href="/contact" className="hover:text-gold-light">Contact & acquisitions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-8">
          <Disclosure tone="dark" />
          <div className="mt-6 flex flex-col gap-3 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <CurrentYear /> {site.domain}. Part of the{" "}
              <a href={site.group.url} target="_blank" rel="noopener noreferrer" className="text-cream/70 underline decoration-gold/40 underline-offset-4 hover:text-gold-light">
                {site.group.domain}
              </a>{" "}
              portfolio.{" "}
              <a href="mailto:deals@ofaba.com" className="text-cream/70 underline decoration-gold/40 underline-offset-4 hover:text-gold-light">
                deals@ofaba.com
              </a>
            </p>
            <p>Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
