import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CategoryArt } from "@/components/CategoryArt";
import { Disclosure } from "@/components/Disclosure";
import { ArrowRight } from "@/components/Icons";

const curate = [
  {
    title: "Edited, not endless",
    text: "A short list in every category, so choosing feels calm rather than overwhelming.",
  },
  {
    title: "Materials first",
    text: "We look closely at metal, plating and stone details in each listing before a piece makes the edit.",
  },
  {
    title: "Honest price tiers",
    text: "We show a price tier, never a fixed price. Amazon sets the current price at the moment you buy.",
  },
  {
    title: "Transparent links",
    text: "Every pick links to Amazon as an affiliate link. It never changes what you pay.",
  },
];

const shopEdits = [
  {
    title: "Gifts for Women Under $100",
    text: "Considered gifts that feel far more special than their price.",
    href: "https://link.amazon/B0dNGEPmP",
    image: "/images/shop/dd48ebd443c29911ae80af6c4c75d812.png",
  },
  {
    title: "Baby Jewelry Under $100",
    text: "Tiny, gentle keepsakes for first birthdays, christenings and new arrivals.",
    href: "https://link.amazon/B0fReEPp3",
    image: "/images/shop/164f7b3c7baf562aa390603400255f32.png",
  },
  {
    title: "Girls' Jewelry Under $100",
    text: "Sweet, wearable pieces for little girls and teens, sized just right.",
    href: "https://link.amazon/B00Ebux3x",
    image: "/images/shop/3765202f81ee011e8b06978aa0342379.png",
  },
  {
    title: "Christmas Jewelry Under $100",
    text: "Festive picks to wrap and place under the tree this season.",
    href: "https://link.amazon/B05gycujz",
    image: "/images/shop/369b9c425fe756a92febffbecd605554.png",
  },
  {
    title: "Wedding Jewelry",
    text: "Bridal sparkle for the big day, the bridal party and the vows that follow.",
    href: "https://link.amazon/B082C9rJP",
    image: "/images/shop/28fcff9647a1ff8197866ebcc391331d.png",
  },
] as const;

export default function HomePage() {
  const featured = products.find((p) => p.featured);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-site items-center gap-14 px-5 pb-20 pt-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-28 lg:pt-8">
          <Reveal>
            <p className="text-[10px] uppercase tracking-luxe text-gold-dark">The LEA Edit · Jewelry & Gifts</p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
              Fine-feeling jewelry,
              <br />
              <em className="font-normal text-gold-dark">quietly curated.</em>
            </h1>
            <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-ink/65">
              Everyday chains, pearls and hoops, gifts under $100, beautiful organizers and the care rituals that keep it
              all bright. Chosen with an editor's eye, bought directly on Amazon.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#edit"
                className="inline-flex items-center gap-2 bg-ink px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-cream transition-colors hover:bg-gold-dark"
              >
                Shop the edit <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-xs uppercase tracking-[0.25em] text-ink transition-colors hover:text-gold-dark"
              >
                Read the guides
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-ink">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(216,195,154,0.35)_0%,rgba(20,20,22,0)_60%)]" />
              <div className="absolute inset-5 rounded-t-full border border-gold/25" />
              <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full text-gold" aria-hidden="true">
                <path d="M40 40c10 70 40 110 60 110s50-40 60-110" fill="none" stroke="currentColor" strokeWidth=".8" />
                <path d="M52 40c9 58 32 92 48 92s39-34 48-92" fill="none" stroke="currentColor" strokeWidth=".5" opacity=".5" />
                <circle cx="100" cy="168" r="14" fill="none" stroke="currentColor" strokeWidth=".9" />
                <path d="M100 154v-4" stroke="currentColor" strokeWidth=".9" />
                <circle cx="100" cy="168" r="5" fill="currentColor" opacity=".35" />
              </svg>
              <p className="absolute inset-x-0 bottom-10 text-center font-serif text-6xl tracking-[0.4em] pl-[0.4em] text-gold/80">LEA</p>
            </div>
            {featured && (
              <Link
                href={`/products/${featured.slug}`}
                className="absolute -bottom-6 -left-4 bg-white px-5 py-4 shadow-[0_20px_40px_-25px_rgba(20,20,22,0.5)] ring-1 ring-ink/5 transition hover:ring-gold/40 sm:-left-10"
              >
                <span className="block text-[10px] uppercase tracking-[0.25em] text-gold-dark">{featured.badge ?? "Featured"}</span>
                <span className="mt-1 block font-serif text-lg text-ink">{featured.title}</span>
              </Link>
            )}
          </Reveal>
        </div>
      </section>

      {/* Featured categories */}
      <section className="border-y border-ink/5 bg-white">
        <div className="mx-auto max-w-site px-5 py-20 lg:px-8">
          <Reveal>
            <SectionHeading kicker="Shop by category" title="Five edits, one point of view" />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {shopEdits.map((c, i) => (
              <Reveal key={c.href} delay={i * 0.06}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="group relative flex aspect-[3/4] h-full flex-col justify-end overflow-hidden bg-ink p-6 text-cream shadow-[0_24px_50px_-30px_rgba(20,20,22,0.6)] ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(20,20,22,0.7)]"
                >
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/0" />
                  <div className="absolute inset-3 border border-cream/20 transition-colors duration-500 group-hover:border-gold-light/60" />
                  <span className="absolute left-6 top-6 text-[10px] tracking-[0.3em] text-cream/80">0{i + 1}</span>
                  <div className="relative">
                    <h3 className="font-serif text-2xl leading-tight text-cream">{c.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/75">{c.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold-light">
                      Shop on Amazon <ArrowRight className="h-3 w-3 transition-transform duration-500 motion-safe:group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curated grid */}
      <section id="edit" className="scroll-mt-28">
        <div className="mx-auto max-w-site px-5 py-24 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="The edit"
              title="Curated pieces, ready to view"
              text="Filter by category, search by name or sort by price tier. Every piece opens on Amazon in a new tab."
            />
          </Reveal>
          <div className="mt-12">
            <ProductGrid
              products={products}
              tabs={categories.map((c) => ({ slug: c.slug, label: c.shortName }))}
            />
          </div>
          <Disclosure className="mt-10" />
        </div>
      </section>

      {/* How we curate */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-site px-5 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="text-[10px] uppercase tracking-luxe text-gold">How we curate</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Fewer pieces, chosen with care.</h2>
            </Reveal>
            <div className="grid gap-10 sm:grid-cols-2">
              {curate.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <span className="font-serif text-2xl text-gold">0{i + 1}</span>
                  <h3 className="mt-3 text-sm uppercase tracking-[0.2em] text-cream">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guides preview */}
      <section className="mx-auto max-w-site px-5 py-24 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading kicker="Editorial guides" title="Choose well, keep it beautiful" />
          </Reveal>
          <Link href="/guides" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold-dark hover:text-ink">
            All guides <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {guides.slice(0, 3).map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.08}>
              <Link
                href={`/guides/${g.slug}`}
                className="group flex h-full flex-col border border-ink/10 bg-white p-8 transition duration-500 hover:border-gold/40 motion-safe:hover:-translate-y-1"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-dark">
                  {g.label} · {g.readTime}
                </span>
                <h3 className="mt-5 font-serif text-2xl leading-snug text-ink">{g.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/60">{g.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-ink/70 group-hover:text-gold-dark">
                  Read the guide <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
